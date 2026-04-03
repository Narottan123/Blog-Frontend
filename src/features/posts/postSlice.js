import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as API from "./postAPI";

// CREATE
export const createPost = createAsyncThunk(
  "posts/create",
  async (data, { rejectWithValue }) => {
    try {
      const res = await API.createPostAPI(data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

// GET ALL
export const fetchPosts = createAsyncThunk(
  "posts/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getPostsAPI();
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

// GET ONE
export const fetchSinglePost = createAsyncThunk(
  "posts/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getSinglePostAPI(id);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

// UPDATE
export const updatePost = createAsyncThunk(
  "posts/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updatePostAPI(id, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

// DELETE
export const deletePost = createAsyncThunk(
  "posts/delete",
  async (id, { rejectWithValue }) => {
    try {
      await API.deletePostAPI(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

const postSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    singlePost: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH ALL
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })

      // SINGLE
      .addCase(fetchSinglePost.fulfilled, (state, action) => {
        state.singlePost = action.payload;
      })

      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload.data);
      })

      // UPDATE
      .addCase(updatePost.fulfilled, (state, action) => {
        state.posts = state.posts.map((p) =>
          p._id === action.payload._id ? action.payload : p,
        );
      })

      // DELETE
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter((p) => p._id !== action.payload);
      });
  },
});

export default postSlice.reducer;
