import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../services/axiosInstance";

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (prompt, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/chat", {
        prompt,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

const initialState = {
  messages: [],
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    clearChat: (state) => {
      state.messages = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        state.messages.push({
          role: "user",
          content: action.meta.arg,
        });
      })

      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;

        state.messages.push({
          role: "assistant",
          content:
            typeof action.payload === "string"
              ? action.payload
              : JSON.stringify(action.payload),
        });
      })

      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.messages.push({
          role: "assistant",
          content: action.payload || "Failed to get response.",
        });
      });
  },
});

export const { clearChat } = chatSlice.actions;

export default chatSlice.reducer;