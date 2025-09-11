'use client'

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { signInSchema } from "@/schemas/signInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation"
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";


const SignIn = () => {
  const [isSubmitting,setIsSubmitting]=useState(false);
  const router=useRouter();
  const form=useForm<z.infer<typeof signInSchema>>({
    resolver:zodResolver(signInSchema),
    defaultValues:{
      identifier:'',
      password:'',
    }
  });

  const onSubmit=async(data:z.infer<typeof signInSchema>)=>{
     const response= await signIn('credentials',{
        redirect:false,
        identifier:data.identifier,
        password:data.password,
      })
      if(response?.error){
        toast.error("Sign In failed");
      }else{
        toast.success("Sign in successfull");
        router.replace('/dashboard')
      }
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
              <div className="text-center">
                <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                    Join Mystery Message
                </h1>
                <p className="mb-4">Login Here to continue your anonymous adventure</p>
              </div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="identifier"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="email" 
                                //here we don't use email because we don't need as it automatically sumbit on onSubmit
                                {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="password" 
                                {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isSubmitting}>
                        {
                            isSubmitting?(
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please wait
                                </>
                            ):('Login')
                        }
                    </Button>
                </form>
            </Form>
            <div className="text-center mt-4">
                <p >
                     New member?{' '}
                    <Link href='/sign-up' className="text-blue-600 hover:text-blue-800"> Sign Up</Link>
                </p>
            </div>
        </div>

    </div>
  )
}

export default SignIn