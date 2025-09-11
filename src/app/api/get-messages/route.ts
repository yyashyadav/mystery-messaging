import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import mongoose from "mongoose";


export async function GET(request:Request){
    await dbConnect();
    const session=await getServerSession(authOptions);
    const user:User= session?.user as User;
    if(!session||!session.user){
        return Response.json({
            success:false,
            message:" Not authenticated"
        },{status:401})
    }
    //now we gonna know that this user id is string and 
    // it create problem when we use aggregation pipelines for MongoDB
    //so we convert it moongoose object id
    const userId=new mongoose.Types.ObjectId(user._id);

    try {
        //for extracting th emessages we use aggregate pipelines
        const user=await UserModel.aggregate([
            //first we extract the current user 
            {$match:{_id:userId}},
            //noww we start extracting messages
            //we unwind the messages; preserve empty arrays so users with 0 messages still return a document
            { $unwind: { path: '$messages', preserveNullAndEmptyArrays: true } },
            //now we start sort the messages
            {$sort:{'messages.createdAt':-1}},
            //now after gettting all the element we start grouping them
            {$group:{_id:'$_id',messages:{$push:'$messages'}}}

        ])
        if(!user||user.length===0){
            // no user doc found or aggregation returned nothing; respond with empty messages
            return Response.json({
                success:true,
                messages:[]
            },{status:200})
        }
        //now we get the user; filter out possible nulls introduced by preserveNullAndEmptyArrays
        const messages = (user[0].messages || []).filter(Boolean);
        return Response.json({
            success:true,
            messages
        },{status:200});
    } catch (err) {
        return Response.json({
                success:false,
                message:"unable to fetch the messages"
            },{status:500})
    }

}