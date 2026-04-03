import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, deletePost } from "../postSlice";
import PostCard from "./PostCard";

const PostList = () => {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deletePost(id));
  };

  return (
    <div>
      {posts?.data?.map((post) => (
        <PostCard key={post._id} post={post} onDelete={handleDelete} />
      ))}
    </div>
  );
};

export default PostList;
