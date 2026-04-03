import { useState } from "react";

const CommentForm = ({ onSubmit }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ content: text });
    setText("");
    
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <textarea
        className="form-control"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add comment..."
      />
      <button className="btn btn-primary mt-2">Add Comment</button>
    </form>
  );
};

export default CommentForm; 
