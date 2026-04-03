import { useState, useEffect } from "react";
import DpInput from "../../../components/common/DpInput";

const PostForm = ({ onSubmit, initialData = {} }) => {
  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setForm({
        title: initialData.title || "",
        content: initialData.content || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <DpInput
        label="Title"
        name="title"
        value={form.title}
        onChange={handleChange}
      />

      <div className="mb-3">
        <label>Content</label>
        <textarea
          className="form-control"
          name="content"
          rows="5"
          value={form.content}
          onChange={handleChange}
        />
      </div>

      <button className="btn btn-primary">Submit</button>
    </form>
  );
};

export default PostForm;
