import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSinglePost } from "../postSlice";
import { useParams } from "react-router-dom";
import CommentList from "../../comments/components/CommentList";

const PostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  //const id = 123;
  const { singlePost } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchSinglePost(id));
  }, [id]);

  if (!singlePost) return <p>Loading...</p>;

  return (
    <div className="container mt-5">
      <h2>{singlePost.title}</h2>
      <p>{singlePost.content}</p>
      <CommentList postId={id} />
    </div>
  );
};

export default PostDetails;
