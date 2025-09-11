import UserModel from "@/model/User.Model";
import {z} from "zod";
import {usernameValidation} from "@/schemas/signUpSchema";
import dbConnect from "@/lib/dbConnect";

//here we check that the usernaem should follow this usernameValidation
const UsernameQuerySchema=z.object({
    username:usernameValidation
})

export async function GET(request:Request){
    //first we connect with database
    await dbConnect();
    
    try {
        //first we collect the username from the request
        const {searchParams}=new URL(request.url);
        //heere we collect our query params
        //https://localhost:3000/api/check-username-unique?username=yash?phone=android
        const queryParameter={
            username:searchParams.get('username')
        }
        //now we validate it using zod
        const result=UsernameQuerySchema.safeParse(queryParameter);
        //just check what is present in the result
        console.log(result);

        if(!result.success){
            //this means the zod validation doesn't follow
            const usernameErrors=result.error.format().username?._errors || [];
            return Response.json({
                success:false,
                message:usernameErrors?.length>0?usernameErrors.join(', '):"Invalid query parameter"
            },{status:400})
        }

        const {username}=result.data;
        //now after the confirmation from zod that we get the valid username we check in database
        
        const existingVerifiedUser= await UserModel.findOne({username,isVerified:true});
        //check if the user already exists
        if(existingVerifiedUser){
            return Response.json({
                success:false,
                message:"username is already taken",
            },{status:400})
        }
        
        return Response.json({
            success:true,
            message:"Username is available"
        },{status:200})

    } catch (err) {
        console.error("Error checking Username",err);
        return Response.json({
            success:false,
            message:"Error in checking username",
        },{status:500})
    }
}