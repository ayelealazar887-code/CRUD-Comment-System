
import { useEffect, useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

function Home() {
  let navigate = useNavigate();
  const [data, setdata] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/get")
      .then((response) => {
        setdata(response.data.data); // 
        console.log(response.data.data);
      });
  }, []);

  return (
  <div className="container">
    {Array.isArray(data) &&
      data.map((d) => (
        <div className="card" key={d.id} onClick={() => {navigate(`/post/${d.id}`)}}>
          <h3 className="title">{d.title}</h3>
          <p className="text">{d.post_text}</p>
          <p className="">@{d.username}</p>
          <p >{d.created_at}</p>
        </div>
      ))}
  </div>
);
}

export default Home;