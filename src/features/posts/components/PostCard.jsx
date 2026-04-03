import { Link } from "react-router-dom";

const PostCard = ({ post, onDelete }) => {
  return (
    <div className="card border-0 rounded-4 overflow-hidden shadow-sm post-card">
      
      
      <div className="position-relative">
        <img
          src="https://picsum.photos/600/400"
          alt="post"
          className="w-100"
          style={{ height: "220px", objectFit: "cover" }}
        />

        
        <div className="overlay"></div>

        
        <div className="position-absolute bottom-0 p-3 text-white">
          <h5 className="fw-bold mb-1">{post.title}</h5>
          <small>
            {new Date(post.createdAt || Date.now()).toLocaleDateString()}
          </small>
        </div>
      </div>

     
      <div className="card-body">
        <p className="text-muted mb-3">
          {post.content?.slice(0, 100)}...
        </p>

      
        <div className="d-flex justify-content-between">
          <Link to={`/post/${post._id}`} className="btn btn-sm btn-primary">
            Read More →
          </Link>

          <div>
            <Link
              to={`/edit/${post._id}`}
              className="btn btn-sm btn-outline-warning me-2"
            >
              ✏️
            </Link>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(post._id)}
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;