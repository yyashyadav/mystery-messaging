// we use credentail provider for this auth
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.Model";
import bcrypt from "bcryptjs";

export const authOptions:NextAuthOptions={
    providers:[
        CredentialsProvider({
            id:'credentials',
            // The name to display on the sign in form (e.g. 'Sign in with...')
            name:'Credentials',
                // The credentials is used to generate a suitable form on the sign in page.
                // You can specify whatever fields you are expecting to be submitted.
                // e.g. domain, username, password, 2FA token, etc.
                // You can pass any HTML attribute to the <input> tag through the object.
            credentials: {
                email: { label: "Email", type: "text", placeholder: "example@gmail.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials:any ):Promise<any>{
                // You need to provide your own logic here that takes the credentials
                // submitted and returns either a object representing a user or value
                // that is false/null if the credentials are invalid.
                await dbConnect();
                try {
                    //first we get the user from database
                   const user= await UserModel.findOne({
                        $or:[
                            { email: credentials.identifier },
                        { username: credentials.identifier }
                        ]
                    });
                    //now we gonna check weather the user exist with this email
                    if(!user){
                        throw new Error('No user find with this email')
                    }
                    //now we check another condition that weather user is verified or not
                    if(!user.isVerified){
                        throw new Error("Please first verified your account before  login");
                    }
                    //now we gonna start matching the password
                    const isPasswordCorrect=await bcrypt.compare(credentials.password,user.password);
                    if(isPasswordCorrect){
                        return user;
                    }
                    else{
                        throw new Error("Incorrect Password");
                    }
                } catch (err:any) {
                    throw new Error(err);
                }
            }
        })
    ],
    callbacks:{
        async jwt({user,token}){
            //here we modified the token with user otherwise the token is same but before it we define the interface int he types folder
            if(user){
               token._id=user._id?.toString();
               token.isVerified=user.isVerified;
               token.isAcceptingMessages=user.isAcceptingMessages;
               token.username=user.username;
            }
            return token
        },
        async session({session,token}){
            // now we modified the session with custom user but before it we define the interface int he types folder
            if(session){
                session.user._id=token._id;
                session.user.isVerified=token.isVerified;
                session.user.isAcceptingMessages=token.isAcceptingMessages;
                session.user.username=token.username;
            }
            return session
        }
    },
    pages:{
        // by default this sogn [age has path like auth/sign-in so we create it as sighn-in directly
        signIn:'/sign-in'
    },
    session:{
        strategy:'jwt'
    },
    secret:process.env.NEXTAUTH_SECRET,
}