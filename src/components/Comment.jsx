import { useEffect, useState } from "react";
import API from "../api/api";
import "../styles/comment.css";

function Comment({ postId }) {

  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    content: ""
  });

  // fetch comments
  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = () => {
    API.get(`/comments/${postId}`)
      .then(res => setComments(res.data))
      .catch(err => console.log(err));
  };

  // handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // submit comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/comment/${postId}`, form);

      setForm({
        name: "",
        email: "",
        content: ""
      });

      fetchComments(); // refresh

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="comment-section">

      <h3>Comments</h3>

      {/* Existing Comments */}
      <div className="comment-list">

        {comments.length > 0 ? (
          comments.map(comment => (

            <div key={comment.id} className="comment-card">

              <div className="comment-header">
                <strong>{comment.name}</strong>
                <span>{comment.email}</span>
              </div>

              <p>{comment.content}</p>

            </div>

          ))
        ) : (
          <p>No comments yet</p>
        )}

      </div>

      {/* Add Comment */}
      <form className="comment-form" onSubmit={handleSubmit}>

        <h4>Add Comment</h4>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="content"
          placeholder="Write your comment..."
          value={form.content}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default Comment;