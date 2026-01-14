import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Post } from "../interfaces";

interface PostsState {
  loading: boolean;
  posts: Post[];
  post: Post | null;
  error: any;
}

const initialState: PostsState = {
  loading: false,
  posts: [],
  post: null,
  error: null,
};

// helper function to get token safely
const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("token") : null;

export const getPosts = createAsyncThunk<Post[]>(
  "posts/getPosts",
  async () => {
    const res = await fetch("https://linked-posts.routemisr.com/posts?limit=50", {
      method: "GET",
      headers: {
        token: getToken() || "",
        "content-type": "application/json",
      },
    });
    const data = await res.json();
    return data.posts;
  }
);

export const getPost = createAsyncThunk<Post, string>(
  "posts/getPost",
  async (postId) => {
    const res = await fetch(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      {
        method: "GET",
        headers: {
          token: getToken() || "",
          "content-type": "application/json",
        },
      }
    );
    const data = await res.json();
    return data.post;
  }
);

export const getUserPosts = createAsyncThunk<Post[], string>(
  "posts/getUserPosts",
  async (userId) => {
    const res = await fetch(
      `https://linked-posts.routemisr.com/users/${userId}/posts`,
      {
        method: "GET",
        headers: {
          token: getToken() || "",
          "content-type": "application/json",
        },
      }
    );
    const data = await res.json();
    return data.posts;
  }
);

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getUserPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(getUserPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getPost.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPost.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload;
      })
      .addCase(getPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default postSlice.reducer;
