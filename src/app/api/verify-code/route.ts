import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import {z} from "zod";
import { verifySchema } from "@/schemas/verifySchema";

export async function POST(request:Request){
    // first we connect with database
    await dbConnect();
    try {
        // first we validate using zod
        const {username,code}=await request.json();
        //it is optional that when we take something fro url than we first decode that it have that value
        //OPTIONAL
        const decodedUsername=decodeURIComponent(username);

        const user=await UserModel.findOne({username:decodedUsername});

        if(!user){
            return Response.json({
                success:false,
                message:"User not Found"
            },{status:500})
        }
        //here we verify the code
        const isCodeValid=user.verifyCode===code;
        //here we verify the expiry date
        const isCodeNotExpired= new Date(user.verifyCodeExpiry)> new Date();
        //now update the databse 
        if(isCodeValid&&isCodeNotExpired){
            user.isVerified=true
            await user.save();
            return Response.json({
                success:true,
                message:"Account Verified Succesfully"
            },{status:200})
        }
        else if(!isCodeNotExpired){
            return Response.json({
                success:false,
                message:" Verification code has been expired Please signup again"
            },{status:400})
        }
        else{
            return Response.json({
                success:false,
                message:"Incorrect Verification Code"
            },{status:400})
        }

    } catch (err) {
        console.error("Error is verifying User",err);
        return Response.json({
            success:false,
            message:"Error in verifying User"
        },{status:500})
    }
}