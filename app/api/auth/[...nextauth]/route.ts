import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers:[
        //this is the type of provider
        CredentialsProvider({
            name:"Email",
            credentials:{
                username : {label:'email',type:'text', placeholder:'Email'},
                password : {label:'password',type:'password', placeholder:'Password'}
            },
            async authorize(credentials:any){
                // here will be all vaildation logic and database logic


                return {
                    id : 'user',
                    name : 'akash patil',
                    email: 'akashpatil@gmcil.com'
                };
            },
        })


    ],
    secret:process.env.NEXTAUTH_SECRET
})

export const GET = handler;
export const POST = handler;
