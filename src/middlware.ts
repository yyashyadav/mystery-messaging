import { NextRequest,NextResponse } from "next/server";
// through this line we run middleware almost everywhere
export {default} from 'next-auth/middleware';
//through this line we can get the token 
import { getToken } from "next-auth/jwt";

//
export async  function middleware(request:NextRequest){
    //token ko lana hai
    const token=await getToken({req:request});
    //now konse current url pe hai
    const url=request.nextUrl
    //this meeans if we have the token present and we are on the path like sign-in  and other then redirect us to /dasboard
    if(token && 
        (
            url.pathname.startsWith('/sign-in')||
            url.pathname.startsWith('/sign-up')||
            url.pathname.startsWith('/verify')||
            url.pathname.startsWith('/')
        )
    ){
        return NextResponse.redirect(new URL('/dashboard',request.url));
    }
    //if we don't have token and we wnat ot access homepage then redirect to sign-in
   if(!token && url.pathname.startsWith('/dasboard')){
    return NextResponse.redirect(new URL('/sign-in',request.url));
   }
   return NextResponse.next();
}
// in this we define in which paths we wwant to run the middleware 

export const config={
    matcher:[
        '/sign-in',
        '/sign-up',
        '/',
        '/dashboard/:path*',
        '/verify/:path*'
    ]
}
