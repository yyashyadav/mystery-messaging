import { Messages } from "@/model/User.Model";

export interface ApiResponse{
    success:boolean;
    message:string;
    isAcceptingMessages?: boolean;
    messages?:Array<Messages>
}