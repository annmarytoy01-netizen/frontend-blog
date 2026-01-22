import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = () => {
    axios
      .get("http://localhost:3001/get")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteBlog = (id) => {
    axios
      .delete(`http://localhost:3001/delete/${id}`)
      .then(() => {
        fetchBlogs();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const updateBlog = (blog) => {
    navigate("/add", { state: blog });
  };

  return (
    <Grid container spacing={3} sx={{ padding: 3 }}>
      {blogs.length === 0 ? (
        <Typography variant="h6">No blogs found</Typography>
      ) : (
        blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog._id}>
            <Card sx={{ height: "100%" }}>
              <CardMedia
                component="img"
                height="180"
                image={blog.img_url || "https://via.placeholder.com/300"}
                alt={blog.title}
              />
              <CardContent>
                <Typography variant="h6">{blog.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {blog.content}
                </Typography>
              </CardContent>

              <Grid
                container
                justifyContent="space-between"
                sx={{ padding: 2 }}
              >
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => updateBlog(blog)}
                >
                  UPDATE
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => deleteBlog(blog._id)}
                >
                  DELETE
                </Button>
              </Grid>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );
};

export default Home;
