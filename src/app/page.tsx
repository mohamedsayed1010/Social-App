"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Loading from "./loading"
import { useDispatch, useSelector } from "react-redux"
import { State, storeDispatch } from "./_redux/store"
import { getPosts } from "./_redux/postsSlice"
import PostDetails from "./_postdetails/page"
import { Post } from './interfaces';

export default function Home() {
  const [isLoading, setisLoading] = useState(true)

  let { loading, posts } = useSelector((state: State) => state.posts)

let dispatch =useDispatch<storeDispatch>()
   let route = useRouter()
  useEffect(()=>{
    if(!localStorage.getItem('token')){
        route.push('/login')
    }else{
      setisLoading(false)
      dispatch(getPosts())
    }
  } , [])

  return <>
         {isLoading || loading ? <Loading/>  :  posts.map((post)=> <PostDetails key={post.id} Post={post}/>)}

  </>
}
