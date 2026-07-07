import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Posts() {
  const [data, setdata] = useState([]);
  let { id } = useParams();
  useEffect(() => {
    axios.get(`http://localhost:5000/api/post/${id}`).then((response) => {
      setdata(response.data.data); //
      console.log(response.data);
    });
  }, []);
  return ( 
    <div>
      <div className="leftSide">
        <div>{data.title}</div>
        <div>{data.post_text}</div>
        <div>{data.username}</div>
      </div>
      <div className="rightSide">Comment Section</div>
    </div>
   );
}

export default Posts;
