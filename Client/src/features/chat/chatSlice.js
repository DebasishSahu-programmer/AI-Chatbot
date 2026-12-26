
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../services/axiosInstance";

// Send chat message
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (prompt, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/chat", {
        prompt,
      });

      return response.data.answer ?? response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// Upload multiple documents
export const uploadFiles = createAsyncThunk(
  "chat/uploadFiles",
  async (files, { rejectWithValue }) => {
    try {
      const formData = new FormData();

      Array.from(files).forEach((file) => {
        formData.append("files", file);
      });

      const response = await axiosInstance.post("/upload", formData);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "File upload failed"
      );
    }
  }
);

const initialState = {
  messages: [],
  loading: false,
  error: null,

  uploadLoading: false,
  uploadResult: null,
  uploadError: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    clearChat: (state) => {
      state.messages = [];
      state.error = null;
    },

    clearUploadResult: (state) => {
      state.uploadResult = null;
      state.uploadError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Chat pending
      .addCase(sendMessage.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        state.messages.push({
          role: "user",
          content: action.meta.arg,
        });
      })

      // Chat success
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;

        state.messages.push({
          role: "assistant",
          content: action.payload,
        });
      })

      // Chat failed
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.messages.push({
          role: "assistant",
          content: action.payload || "Failed to get response.",
        });
      })

      // File upload pending
      .addCase(uploadFiles.pending, (state) => {
        state.uploadLoading = true;
        state.uploadError = null;
        state.uploadResult = null;
      })

      // File upload success
      .addCase(uploadFiles.fulfilled, (state, action) => {
        state.uploadLoading = false;
        state.uploadResult = action.payload;
      })

      // File upload failed
      .addCase(uploadFiles.rejected, (state, action) => {
        state.uploadLoading = false;
        state.uploadError = action.payload;
      });
  },
});

export const {
  clearChat,
  clearUploadResult,
} = chatSlice.actions;

export default chatSlice.reducer;
