import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createPost } from "../postSlice";
import PostForm from "../components/PostForm";
import { fetchPosts } from "../postSlice";

const CreatePost = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await dispatch(createPost(data));
    await dispatch(fetchPosts());
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5">
      <h3>Create Post</h3>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreatePost;
