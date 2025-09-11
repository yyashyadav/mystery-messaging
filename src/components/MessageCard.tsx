'use client'
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog'
import { Button } from './ui/button'
import { X } from 'lucide-react'
import {Messages} from '../model/User.Model'
import axios from 'axios'
import { ApiResponse } from '@/types/ApiResponse'
import toast from 'react-hot-toast'

type MessageCardProps={
    message:Messages;
    onMessageDelete:(messageId:string)=> void
};

const MessageCard = ({message,onMessageDelete}:MessageCardProps) => {
    const handleDeleteConfirm=async()=>{
        const response=await axios.delete<ApiResponse>(`/api/delete-message/${message._id}`)
        toast.success("Message Delete Successfully")
        onMessageDelete(message._id as string)
    }
  return (
    <Card>
        <CardHeader className='flex flex-row items-start justify-between space-y-0'>
            <div>
                <CardTitle className='text-base'>Anonymous message</CardTitle>
                <CardDescription>
                    {new Date(message.createdAt).toLocaleString()}
                </CardDescription>
            </div>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant='destructive'><X className='w-5 h-5'/></Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Delete this message?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the message.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </CardHeader>
        <CardContent>
            <p className='whitespace-pre-wrap break-words'>{message.content}</p>
        </CardContent>
    </Card>
  )
}

export default MessageCard