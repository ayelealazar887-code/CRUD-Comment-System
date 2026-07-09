import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Posts() {
  const [data, setdata] = useState({});
  const [comment, setComment] = useState([]);
   const [newComment, setNewComment] = useState("");
  let { id } = useParams();
  useEffect(() => {
    axios.get(`http://localhost:5000/api/post/${id}`).then((response) => {
      setdata(response.data.data); //
      console.log(response.data);
    });

    axios.get(`http://localhost:5000/comments/${id}`).then((response) => {
      setComment(response.data.data); //
      console.log(response.data);
    });
  }, [id]);
  
  const handleSendComment = async () => {
  if (!newComment.trim()) {
    alert("Please enter a comment.");
    return;
  }

  try {
    await axios.post("http://localhost:5000/comments", {
      commentBody: newComment,
      postId: id,
    },
    { 
      headers: {
        accessToken: sessionStorage.getItem("accessToken")
      }
     }
  ).then((response) => {
    if(response.data.error) {
      console.log(response.data.error)
    }
  })

   

    setNewComment("");

    // Reload comments
    const response = await axios.get(`http://localhost:5000/comments/${id}`);
    setComment(response.data.data);
  } catch (err) {
    console.error("Error posting comment:", err);
    alert(" Failed to send comment. Please try again.");
  }
};

  return (
    <div className="post-page">
      <div className="leftSide">
        <div>{data.title}</div>
        <div>{data.post_text}</div>
        <div>{data.username}</div>
      </div>
      <div className="rightSide">
        <div className="comment-header">
          <span>Comments</span>
          <span className="comment-count">{comment.length}</span>
        </div>
        <div className="comment-list">
          {
            comment.map((commentD) => {
              return (
                <div className="comment-item" key={commentD.id}>
                  <div className="comment-avatar">
                    {commentD.username ? commentD.username.charAt(0).toUpperCase() : "?"}
                  </div>
                  <div className="comment-body">
                    <div className="comment-bubble">
                      <div className="comment-meta">
                        <span className="comment-username">{commentD.username}</span>
                        <span className="comment-time">{commentD.created_at}</span>
                      </div>
                      <div className="comment-text">{commentD.comment_body}</div>
                    </div>
                  </div>
                </div>
              );
            })
          }
        </div>
        <div className="comment-composer">
          <input className="comment-input" type="text" placeholder="Commnet here.." 
           onChange={(e) => setNewComment(e.target.value)}
           value={newComment}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendComment();
              }
            }} />
          <button className="btn comment-btn" onClick={handleSendComment}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Posts;