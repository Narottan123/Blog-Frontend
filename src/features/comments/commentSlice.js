import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as API from "./commentAPI";

export const fetchComments = createAsyncThunk(
  "comments/fetch",
  async (postId, { rejectWithValue }) => {
    try {
      const res = await API.getCommentsAPI(postId);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const addComment = createAsyncThunk(
  "comments/add",
  async ({ postId, data }, { rejectWithValue }) => {
    try {
      const res = await API.addCommentAPI(postId, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

const commentSlice = createSlice({
  name: "comments",
  initialState: {
    comments: [],
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.comments.push(action.payload);
      });
  },
});

export default commentSlice.reducer;
