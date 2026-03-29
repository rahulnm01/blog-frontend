import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Comment from "../components/Comment";
import API from "../api/api";

function ViewPost(){

 const {id} = useParams();

 const [post,setPost] = useState({});

 useEffect(()=>{

   API.get("/view/"+id)
   .then(res=>setPost(res.data));

 },[])

 return(

 <div className="container mt-4">

   <h2>{post.title}</h2>

   <p>{post.content}</p>

 </div>

 

 )

}

export default ViewPost