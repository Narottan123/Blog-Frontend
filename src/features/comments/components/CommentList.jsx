import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchComments, addComment } from "../commentSlice";
import CommentForm from "./CommentForm";

const CommentList = ({ postId }) => {
  const dispatch = useDispatch();
  const { comments } = useSelector((state) => state.comments);

  useEffect(() => {
    dispatch(fetchComments(postId));
  }, [postId]);

  const handleAdd = (data) => {
    dispatch(addComment({ postId, data }));
    dispatch(fetchComments(postId));
  };

  return (
    <div className="mt-4">
      <h5>Comments</h5>

      <CommentForm onSubmit={handleAdd} />

      {comments?.data?.map((c, i) => (
        <div key={i} className="border p-2 mt-2">
          <p>{c.content}</p>
          <p>Commentator Name:{c.user_name}</p>
        </div>
      ))}
    </div>
  );
};

export default CommentList;
