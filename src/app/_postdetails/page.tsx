"use client"
import * as React from 'react';
import { styled } from '@mui/material/styles';
import { Card, CardHeader, CardContent, CardActions, Collapse, Avatar, IconButton, Typography, Box, Button, TextField } from '@mui/material';
import { red } from '@mui/material/colors';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Post, Comment } from './../interfaces';

interface ExpandMoreProps extends React.ComponentProps<typeof IconButton> {
  expand: boolean;
}

const ExpandMore = styled((props: ExpandMoreProps) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    { props: ({ expand }) => !expand, style: { transform: 'rotate(0deg)' } },
    { props: ({ expand }) => !!expand, style: { transform: 'rotate(180deg)' } },
  ],
}));

export default function PostDetails({ Post, isComments = false }: { Post: Post; isComments?: boolean }) {
  const [expanded, setExpanded] = React.useState(false);
  const [comments, setComments] = React.useState<Comment[]>([]);

  React.useEffect(() => {
    if (isComments || Post.comments.length > 0) setComments(Post.comments);
  }, [Post.comments, isComments]);

  const handleExpandClick = () => setExpanded(!expanded);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const values = { content: form.comment.value, post: Post.id };

    const response = await fetch(`https://linked-posts.routemisr.com/comments`, {
      method: 'POST',
      body: JSON.stringify(values),
      headers: {
        token: localStorage.getItem('token') || "",
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    if (data.comment) {
      setComments((prev) => [...prev, data.comment]);
      toast.success(data.message);
    }
    form.comment.value = "";
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', px: 2, mt: 4 }}>
      <Card sx={{ width: '100%', maxWidth: '600px', borderRadius: 3 }} elevation={8}>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: red[500] }}>
              <Image src={Post.user.photo} alt={Post.user.name} width={60} height={60} style={{ width: '100%', height: 'auto' }} />
            </Avatar>
          }
          action={<IconButton><MoreVertIcon /></IconButton>}
          title={Post.user.name}
          subheader={Post.createdAt.split('T', 1)}
        />
        <CardContent>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{Post.body}</Typography>
        </CardContent>
        {Post.image && <Image src={Post.image} alt={Post.body ? Post.body.slice(0, 50) : "Post image"} width={400} height={300} style={{ width: '100%', objectFit: 'cover' }} />}
        <CardActions sx={{ width: '70%', mx: 'auto', display: 'flex', justifyContent: 'space-between' }}>
          <IconButton><ThumbUpIcon /></IconButton>
          <ExpandMore expand={expanded} onClick={handleExpandClick}><CommentIcon /></ExpandMore>
          <IconButton><ShareIcon /></IconButton>
        </CardActions>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          {comments.length > 0 && !isComments && (
            <CardContent sx={{ backgroundColor: '#eee', my: 2 }}>
              <CardHeader
                avatar={
                  <Avatar sx={{ bgcolor: red[500] }}>
                    {!comments[0].commentCreator.photo.includes('undefined') ? (
                      <Image src={comments[0].commentCreator.photo} alt={comments[0].commentCreator.name} width={60} height={60} style={{ width: '100%', height: 'auto' }} />
                    ) : comments[0].commentCreator.name.slice(0, 1)}
                  </Avatar>
                }
                action={<IconButton><MoreVertIcon /></IconButton>}
                title={comments[0].commentCreator.name}
                subheader={comments[0].createdAt.split('T', 1)}
              />
              <Typography sx={{ marginBottom: 2, width: '90%', mx: 'auto' }}>{comments[0].content}</Typography>
              <Link href={`/singlePost/${Post.id}`} style={{ width: '100%', display: 'block', color: '#09c', textAlign: 'center' }}>View All Comments</Link>
            </CardContent>
          )}

          {isComments && comments.map((comment: Comment) => (
            <CardContent key={comment._id} sx={{ backgroundColor: '#eee', my: 2 }}>
              <CardHeader
                avatar={
                  <Avatar sx={{ bgcolor: red[500] }}>
                    {!comment.commentCreator.photo.includes('undefined') ? (
                      <Image src={comment.commentCreator.photo} alt={comment.commentCreator.name} width={60} height={60} style={{ width: '100%', height: 'auto' }} />
                    ) : comment.commentCreator.name.slice(0, 1)}
                  </Avatar>
                }
                action={<IconButton><MoreVertIcon /></IconButton>}
                title={comment.commentCreator.name}
                subheader={comment.createdAt.split('T', 1)}
              />
              <Typography sx={{ marginBottom: 2, width: '90%', mx: 'auto' }}>{comment.content}</Typography>
            </CardContent>
          ))}

          <form onSubmit={handleSubmit} style={{ padding: '1rem', display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
            <TextField id="comment" label="comment" type="text" variant="outlined" name="comment" sx={{ flexGrow: 1 }} />
            <Button type="submit" variant="contained" sx={{ alignSelf: 'center' }}>Add</Button>
          </form>
        </Collapse>
      </Card>
    </Box>
  );
}
