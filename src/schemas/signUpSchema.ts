import {z} from "zod";

// this is the validation for the username and because this is the single entity that why we use z directly
export const usernameValidation=z
.string()
.max(20,"Username must have less tha 20 character")
.min(2,"username must have atleast 3 character")
.regex(/^[a-zA-Z0-9_]+$/,"username can't have special character")


//here the we enable the validation for the whole project that why we use z.object 
export const signUpSchema =z.object({
    username:usernameValidation,
    email :z.string().email({message:"Invalid Email format"}),
    password:z.string().min(6,{message:"Password lenght shoud be greather than 6"})
})


