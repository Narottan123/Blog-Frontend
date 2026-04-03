import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSinglePost, updatePost } from "../postSlice";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

const EditPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singlePost } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchSinglePost(id));
  }, [id]);

  const handleUpdate = async (data) => {
    await dispatch(updatePost({ id, data }));
    navigate("/dashboard");
  };

  if (!singlePost) return <p>Loading...</p>;

  return (
    <div className="container mt-5">
      <h3>Edit Post</h3>
      <PostForm onSubmit={handleUpdate} initialData={singlePost} />
    </div>
  );
};

export default EditPost;
