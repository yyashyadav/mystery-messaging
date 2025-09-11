//this file is used in sendVerificationEmail to make the instance of resend where it is used to send email
import { Resend } from "resend";

export const resend=new Resend(process.env.RESEND_API_KEY);
