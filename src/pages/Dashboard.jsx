import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/api";
import "../styles/dashboard.css";

function Dashboard(){

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(()=>{
    API.get("/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  },[]);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-container">

        {/* Heading */}
        <h1 className="dashboard-title">Explore Blogs</h1>

        {/* Search Bar */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        {/* Blog Cards */}
        <div className="blog-grid">

          {filteredPosts.map(post => (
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
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;