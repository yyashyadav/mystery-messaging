import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

export async function POST(request:Request) {
    //first we connect with the database 
    await dbConnect();
    try {
        
        //so  from the frontend i am getting the username email and password as there are input field over there
        const {username,email,password}=await request.json();

        //now we first we check weather the user is present or not
        const existingUserVerifiedByUsername=await UserModel.findOne({
            username,
            isVerified:true,
        })
        if(existingUserVerifiedByUsername){
            return Response.json(
            {
                success:false,
                message:"username is already taken"
            },
            {
                status:400,
            })
        }

       const existingUserByEmail= await UserModel.findOne({email});
       //her ewe generathe the verify code
       const verifyCode=Math.floor(100000+Math.random()*900000).toString();

       if(existingUserByEmail){
            //here we check weather this user is verified or not if yes then we send user already exists
            if(existingUserByEmail.isVerified){
                return Response.json({
                    success:false,
                    message:"User already registered witht his email"
                },{status:500})
            }else{
                //in this means user exists with this name but doesn't verified  now we verify  and it stills requesting means changes in password by user so we update it
                const hasedPassword=await bcrypt.hash(password,10);
                existingUserByEmail.password=hasedPassword;
                existingUserByEmail.verifyCode=verifyCode;
                existingUserByEmail.verifyCodeExpiry=new Date(Date.now()+3600000);
                await existingUserByEmail.save();
                //now from here it goes to send verification code email part
            }
       }else{
            //first encrypt the password 
           const hasedPassword= await bcrypt.hash(password,10);
           const expiryDate=new Date;
           expiryDate.setHours(expiryDate.getHours()+1);
           const newUser=new UserModel({
                username,
                email,
                password:hasedPassword,
                verifyCode,
                verifyCodeExpiry:expiryDate,
                isAcceptingMessages:true,
                isVerified:false,
                messages:[],
           });
           await newUser.save();
           
       }
       //send verification mail
        const emailResponse=await sendVerificationEmail(email,username,verifyCode);
        //if we don't get response
        if(!emailResponse.success){
            return Response.json({
                success:false,
                message:emailResponse.message,
            },{status:500});
        }
           //if we get the response 
        return Response.json({
            success:true,
            message:"User registered successfully .Please verify your email"
        },{status:201});

    } catch (error) {
        //this error is shown in the browser
        console.error("Error in registering User",error);
        // this error is send to the frontend 
        return Response.json(
        {
            success:false,
            message:"Error in registering the user"
        },
        {
            status:500
        })
    }
}