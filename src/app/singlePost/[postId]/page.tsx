"use client"
import PostDetails from '@/app/_postdetails/page'
import { getPost } from '@/app/_redux/postsSlice'
import { State, storeDispatch } from '@/app/_redux/store'
import Loading from '@/app/loading'
import { useParams } from 'next/navigation'
import  { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function SinglePost() {

let {loading , post} = useSelector((state: State)=> state.posts)
let dispatch =useDispatch<storeDispatch>()
let {postId} = useParams()
  useEffect(()=>{
      dispatch(getPost(`${postId}`))
    }
  , [] ) 
  return <>
        {loading ? <Loading/> : post && <PostDetails Post={post} isComments={true}/>}
  
  </>

}
