"use client"
import { Button, Paper, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { State, storeDispatch } from "../_redux/store";
import { getPosts } from "../_redux/postsSlice";

export default function CreatePost() {
  const route = useRouter();
  const dispatch = useDispatch<storeDispatch>(); // 👈 النوع الصح

  const token = useSelector((store: State) => store.auth.token); // 👈 صححت اسم authReducer => auth

  useEffect(() => {
    if (!token) route.push("/login");
  }, [token, route]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData();
    formData.append("body", form.body.value);
    if (form.image.files?.[0]) formData.append("image", form.image.files[0]);

    const res = await fetch(`https://linked-posts.routemisr.com/posts`, {
      method: "POST",
      body: formData,
      headers: {
        token: token || "",
      },
    });

    const data = await res.json();
    toast.success(data.message);

    if (token) {
      dispatch(getPosts()); 
    }

    route.push("/profile");
  }

  return (
    <>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", pt: 4, fontWeight: "bold" }}
      >
        Add Your Post
      </Typography>

      <Paper
        elevation={4}
        sx={{ width: { xs: "90%", sm: "70%", md: "50%" }, mx: "auto", mt: 4, p: 3 }}
      >
        <form
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          onSubmit={handleSubmit}
        >
          <TextField id="body" label="Body" type="text" variant="standard" name="body" fullWidth />
          <TextField id="image" label="Image" type="file" variant="standard" name="image" fullWidth />
          <Button variant="contained" type="submit">
            Add
          </Button>
        </form>
      </Paper>
    </>
  );
}
