import 'next-auth';
import { DefaultSession } from 'next-auth';

// now we define the type of token how it look
//now we want to redeclare the type of package like next-aut then instead of using interface 
//we use declare module 
declare module 'next-auth'{
    interface User{
        _id?:string;
        isVerified?:boolean;
        isAcceptingMessages?: boolean;
        username?:string;
    }
    interface Session{
        user:{
            _id?:string;
            isVerified?:boolean;
            isAcceptingMessages?: boolean;
            username?:string; 
        } & DefaultSession['user']//it means when eveer the seession create a user key is there by default weather it has value or not
    }
}

declare module 'next-auth/jwt'{
    interface JWT{
        _id?:string;
        isVerified?:boolean;
        isAcceptingMessages?: boolean;
        username?:string;
    }
}