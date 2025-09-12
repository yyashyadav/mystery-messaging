'use client'
import React, { useCallback, useEffect, useState } from 'react'
import {Messages} from '@/model/User.Model'
import { useSession } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { acceptMessageSchema } from '@/schemas/acceptMessageSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ApiResponse } from '@/types/ApiResponse';
import { User } from 'next-auth';
import { Button } from '@/components/ui/button';
import { Switch } from "@/components/ui/switch"
import { Separator } from '@/components/ui/separator';
import { Loader2, RefreshCcw } from 'lucide-react';
import { MessageCard }from '@/components/MessageCard';

const UserDashboard = () => {

  const [messages,setMessages]=useState<Messages[]>([]);
  const [isLoading,setIsLoading]=useState(false);
  const [isSwitchingLoading,setIsSwitchingLoading]=useState(false);

  const handleDeleteMessages=(messageId:string)=>{
      setMessages(messages.filter((message)=>message._id !== messageId))
  }
  const {data:session}=useSession();

  const form=useForm<z.infer<typeof acceptMessageSchema>>({
    resolver:zodResolver(acceptMessageSchema)
    
  });

  const {register,watch,setValue}=form;

  const acceptMessages=watch('acceptMessages');
  //this is to find the state of accepting messages
  const fetchAcceptMessage=useCallback(async()=>{
    setIsSwitchingLoading(true);
    try {
      const response= await axios.get<ApiResponse>('/api/accept-messages',{withCredentials: true});
      if (response.data.isAcceptingMessages) {
        setValue('acceptMessages', response.data.isAcceptingMessages);
      }
    } catch (error) {
      toast.error("Unable to get status to accept messages");
    }finally{
      setIsSwitchingLoading(false);
    }
  },[setValue])


  const fetchMessages=useCallback(async(refresh:boolean=false)=>{
    setIsLoading(true);
    setIsSwitchingLoading(false);
    try {
     const response= await axios.get<ApiResponse>('/api/get-messages',{withCredentials: true});
     setMessages(response.data.messages||[]);
     if(refresh){
      toast.success("Refreshed Messages");
     }
    } catch (error) {
      console.error("Error in refreshing the message",error);
      toast.error("Error in refreshingMessage");
    }finally{
      setIsSwitchingLoading(false);
      setIsLoading(false);
    }
  },[setIsLoading,setMessages])

  useEffect(()=>{
    if(!session||!session.user) return;
    fetchMessages();
    fetchAcceptMessage();
  },[session,setValue,fetchAcceptMessage,fetchMessages]);

  //handle switch change
  const handleSwitchChange=async()=>{
    try {
     const response= await axios.post<ApiResponse>('/api/accept-messages',{
        acceptMessages : !acceptMessages,
      },{withCredentials: true})
      setValue('acceptMessages',!acceptMessages);
      toast.success(response.data.message);
    } catch (error) {
      console.error("Error in response to get messages",error);
      toast.error("Error in changing toogle point");
    }
  }

  if(!session||!session.user){
    return <> <h1>Please login</h1> </>
  }
  const {username}=session?.user as User

  const baseUrl=`${window.location.protocol}//${window.location.host}`

  const profileUrl=`${baseUrl}/u/${username}`

  const copyToClipboard=()=>{
    navigator.clipboard.writeText(profileUrl);
    toast.success("Url Copied");
  }



  return (
    <div className='my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl'>
      <h1 className='text-4xl font-bold mb-4'>
        User Dashboard
      </h1>
      <div className='mb-4'>
          <h2 className='text-lg font-semibold mb-2'>Copy Your Unique Links</h2>{' '}
          <div className='flex items-center'>
              <input 
                type='text'
                value={profileUrl}
                disabled
                className='input input-bordered w-full p-2 mr-2'
              />
              <Button onClick={copyToClipboard}>Copy</Button>
          </div>
      </div>

      <div className='mb-4'>
          <Switch
          {...register('acceptMessages')}
          checked={acceptMessages}
          onCheckedChange={handleSwitchChange}
          disabled={isSwitchingLoading}
          />
          <span className='ml-2'>
            Accept Messages:{acceptMessages?'On':'Off'}
          </span>
      </div>
      <Separator/>
      <Button className='mt-4' variant="outline" onClick={(e)=>{
        e.preventDefault();
        fetchMessages(true);
      }}>
        {
          isLoading?(
              <Loader2 className='h-4 w-4 animate-spin'/>
          ):(
            <RefreshCcw className='h-4 w-4'/>
          )
        }
      </Button>
      <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-6'>
        {
          messages.length > 0 ? (
            messages.map((message, index) => {
              const msgWithId = message as Messages & { _id: string };
              return (
                <MessageCard
                  key={msgWithId._id}
                  message={msgWithId}
                  onMessageDelete={handleDeleteMessages}
                />
              );
            })
          ) : (
            <p>No Message to Display.</p>
          )
        }
      </div>


    </div>
  )
}

export default UserDashboard