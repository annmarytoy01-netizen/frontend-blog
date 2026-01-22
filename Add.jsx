import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const blogToUpdate = location.state || null;

  const [inputs, setInputs] = useState({
    title: blogToUpdate ? blogToUpdate.title : "",
    content: blogToUpdate ? blogToUpdate.content : "",
    img_url: blogToUpdate ? blogToUpdate.img_url : "",
  });

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = () => {
    if (blogToUpdate) {
      // UPDATE
      axios
        .put(`http://localhost:3001/update/${blogToUpdate._id}`, inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => console.log(err));
    } else {
      // ADD
      axios
        .post("http://localhost:3001/add", inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "90vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          width: "600px",
        }}
      >
        <TextField
          variant="outlined"
          placeholder="Title"
          name="title"
          value={inputs.title}
          onChange={inputHandler}
          fullWidth
        />

        <TextField
          variant="outlined"
          placeholder="Content"
          name="content"
          value={inputs.content}
          onChange={inputHandler}
          multiline
          rows={4}
        />

        <TextField
          variant="outlined"
          placeholder="Image URL"
          name="img_url"
          value={inputs.img_url}
          onChange={inputHandler}
        />

        <Button
          variant="contained"
          color="secondary"
          onClick={addData}
        >
          {blogToUpdate ? "Update" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
