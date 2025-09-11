import {z} from "zod";

export const messageSchema =z.object({
    content:z
    .string()
    .min(3,{message:"Content Must have atleast 3 character"})
    .max(300,{message:"Must have within hte range of 300 characters"})
})