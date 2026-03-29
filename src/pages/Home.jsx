import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/api";
import "../styles/dashboard.css";

function Home(){

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Redirect if not logged in
  useEffect(()=>{

    // remove the commented code below when you are connected to backend and user authentication is working properly...

    // if(!user){
    //   navigate("/login");
    //   return;
    // }
    let user = JSON.parse(localStorage.getItem("user"));

  if(!user){
    user = { id: 1, name: "Demo User" };
    localStorage.setItem("user", JSON.stringify(user));
  }

    // fetch user-specific posts
    API.get(`/posts/user/${user.id}`)
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));

  },[]);

  // 🔍 search filter
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return(

    <div className="dashboard">

      <Navbar />

      <div className="dashboard-container">

        <h1 className="dashboard-title">My Blogs</h1>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search your blogs..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        {/* Cards */}
        <div className="blog-grid">

          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (

              <div
                key={post.id}
                className="blog-card"
                onClick={() => navigate(`/view/${post.id}`)}
              >

                <h3>{post.title}</h3>

                <p>
                  {post.description?.substring(0, 100)}...
                </p>

              </div>

            ))
          ) : (
            <p>No blogs found</p>
          )}

        </div>

      </div>

    </div>
  );
}

export default Home;