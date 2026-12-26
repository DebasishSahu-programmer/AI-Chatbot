
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../services/axiosInstance";

// Normal chat and follow-up questions
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ prompt, documentId }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/chat", {
        prompt,
        documentId,
      });

      const data = response.data;

      return typeof data === "string"
        ? { answer: data }
        : data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get AI response."
      );
    }
  }
);

// Send a PDF and question together
export const sendMessageWithPDF = createAsyncThunk(
  "chat/sendMessageWithPDF",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/chat", formData);

      const data = response.data;

      return typeof data === "string"
        ? { answer: data }
        : data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "PDF processing failed."
      );
    }
  }
);

const initialState = {
  messages: [],
  loading: false,
  error: null,
  documentId: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    clearChat: (state) => {
      state.messages = [];
      state.loading = false;
      state.error = null;
      state.documentId = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Normal chat pending
      .addCase(sendMessage.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        state.messages.push({
          role: "user",
          content: action.meta.arg.prompt,
        });
      })

      // Normal chat success
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.documentId) {
          state.documentId = action.payload.documentId;
        }

        state.messages.push({
          role: "assistant",
          content: action.payload.answer || "No response received.",
        });
      })

      // Normal chat error
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.messages.push({
          role: "assistant",
          content: action.payload || "Something went wrong.",
        });
      })

      // PDF chat pending
      .addCase(sendMessageWithPDF.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        state.messages.push({
          role: "user",
          content: action.meta.arg.get("prompt"),
          fileName: action.meta.arg.get("file")?.name,
        });
      })

      // PDF chat success
      .addCase(sendMessageWithPDF.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.documentId) {
          state.documentId = action.payload.documentId;
        }

        state.messages.push({
          role: "assistant",
          content: action.payload.answer || "No response received.",
        });
      })

      // PDF chat error
      .addCase(sendMessageWithPDF.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.messages.push({
          role: "assistant",
          content: action.payload || "PDF processing failed.",
        });
      });
  },
});

export const { clearChat } = chatSlice.actions;

export default chatSlice.reducer;
