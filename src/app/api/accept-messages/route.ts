import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import { User } from "next-auth";

//getServerSession is used to get the ession present in the app 

export async function POST(request:Request){
    await dbConnect();
    const session=await getServerSession(authOptions);
    // this is easy just another way to give type as User
    const user:User=session?.user as User;

    if(!session ||!session.user){
        return Response.json({
            success:false,
            message:"Not Authenticated"
        },{
            status:401
        })
    }
    const userId=user?._id;
    const {acceptMessages}=await request.json();

    try {
        //here we update the user to accept the messages
       const updatedUser= await UserModel.findByIdAndUpdate(userId,{isAcceptingMessages:acceptMessages},{new:true});

       if(!updatedUser){
        return Response.json({
                success:false,
                message:"User accepting Messages cannot be updated",
        },{status:401})
       }

       return Response.json({
            success:true,
            message:"Updation to accept messages done successfully",
            updatedUser
        },{
            status:200
        })

        
    } catch (err) {
       console.error("Failed to update user status to accept the messages",err) ;
        return Response.json({
            success:false,
            message:"Failed to update user status to accept the messages"
        },{
            status:500
        })
    }

}

export async function GET(request:Request){
    await dbConnect();
    const session=await getServerSession(authOptions);
    // this is easy just another way to give type as User
    const user:User=session?.user as User;

    if(!session ||!session.user){
        return Response.json({
            success:false,
            message:"Not Authenticated"
        },{
            status:401
        })
    }
    const userId=user?._id;
    try {
        const foundUser=await UserModel.findById(userId);
        if(!foundUser){
            return Response.json({
                    success:false,
                    message:"User not found to check status acceptMessaging",
                    
            },{status:401})
        }
        return Response.json({
            success:true,
            isAcceptingMessages:foundUser.isAcceptingMessages,
        },{status:201}
    )
    } catch (err) {
        console.error("Failed to access the status of user to accept the message");
        return Response.json({
            success:false,
            message:"Unable to check the status of user to accepting meessages",
        },{status:500})
    }
}
