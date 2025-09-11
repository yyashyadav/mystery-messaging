import {z} from "zod";

export const signInSchema=z.object({
    //we use identifier instead of email because
    //  it is good at production level it can be user name or email
    identifier:z.string(),
    password:z.string(),
})