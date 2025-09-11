import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import { Messages } from "@/model/User.Model";

export async function POST(request:Request){
    await dbConnect();
    const {username,content}=await request.json();
    try {
        //in this a user find like whom to send message 
        const user=await UserModel.findOne({username});
        if(!user){
            return Response.json({
                success:false,
                message:"User not found"
            },{status:404})
        }
        //now we verify that weather user accepting the message or not
        if(!user.isAcceptingMessages){
            return Response.json({
                success:false,
                message:"User is not accepting messages "
            },{status:403}) 
        }
        //now we push the message into the user whom we send the message
        const newMessage= {content,createdAt:new Date()};
        //here forcefully tell that the newMessage has type Messages
        user.messages.push(newMessage as Messages);
        await user.save();

        return Response.json({
                success:true,
                message:"Message sent successfully",
                user
        },{status:200})

    } catch (err) {
        console.error("Unexpexted Error occured in sending messages",err);
        return Response.json({
                success:false,
                message:"Unable to send Messages "
            },{status:404})
    }
}