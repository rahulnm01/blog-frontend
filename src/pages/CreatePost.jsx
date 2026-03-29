import { useState } from "react";
import API from "../api/api";

function CreatePost(){

 const [title,setTitle] = useState("");
 const [description,setDescription] = useState("");
 const [content,setContent] = useState("");

 const createPost = async () => {

   await API.post("/create",{
     title,
     description,
     content
   });

   alert("Post Created");

 }

 return(

 <div className="container mt-4">

   <h2>Create Post</h2>

   <input
     className="form-control mt-2"
     placeholder="Title"
     onChange={(e)=>setTitle(e.target.value)}
   />

   <input
     className="form-control mt-2"
     placeholder="Description"
     onChange={(e)=>setDescription(e.target.value)}
   />

   <textarea
     className="form-control mt-2"
     placeholder="Content"
     onChange={(e)=>setContent(e.target.value)}
   />

   <button
     className="btn btn-success mt-3"
     onClick={createPost}
   >
     Submit
   </button>

 </div>

 )

}

export default CreatePost