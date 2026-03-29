function PostCard({post}){

    return(
    
    <div className="col-md-4 mb-4">
    
    <div className="card post-card p-3">
    
    <h5>{post.title}</h5>
    
    <p className="text-muted">
    {post.description}
    </p>
    
    <button className="btn btn-primary">
    Read More
    </button>
    
    </div>
    
    </div>
    
    )
    
    }
    
    export default PostCard