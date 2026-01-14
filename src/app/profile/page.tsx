"use client"
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { State, storeDispatch } from '../_redux/store'
import { getUserPosts } from '../_redux/postsSlice'
import { jwtDecode, JwtPayload } from "jwt-decode";
import Loading from '../loading'
import PostDetails from '../_postdetails/page'

interface MyJwtPayload extends JwtPayload {
  user: string;
}

export default function Profile() {

  let { loading, posts } = useSelector((state: State) => state.posts)
  const dispatch = useDispatch<storeDispatch>()

  const token = typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

  const x = token ? jwtDecode<MyJwtPayload>(token) : null;

  useEffect(() => {
    if (x?.user) {
      dispatch(getUserPosts(x.user))
    }
  }, [dispatch])

  return (
    <>
      {loading
        ? <Loading />
        : posts.map((post) => (
            <PostDetails
              Post={post}
              key={post.id}
              isComments={true}
            />
          ))
      }
    </>
  )
}
