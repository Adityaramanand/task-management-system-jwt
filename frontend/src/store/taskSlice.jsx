import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTasks, createTask, updateTask, deleteTask } from "../services/taskService";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (selectedUserId = null) => {
    const res = await getTasks(selectedUserId);
    return res.data;
  }
);

export const addTask = createAsyncThunk(
  "tasks/addTask",
  async ({ task, selectedUserId = null }) => {
    await createTask(task);
    const res = await getTasks(selectedUserId);
    return res.data;
  }
);

export const editTask = createAsyncThunk(
  "tasks/editTask",
  async ({ id, data, selectedUserId = null }) => {
    await updateTask(id, data);
    const res = await getTasks(selectedUserId);
    return res.data;
  }
);

export const removeTask = createAsyncThunk(
  "tasks/removeTask",
  async ({ id, selectedUserId = null }) => {
    await deleteTask(id);
    const res = await getTasks(selectedUserId);
    return res.data;
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {

    builder

      .addCase(fetchTasks.pending, (state)=>{
        state.loading = true
      })

      .addCase(fetchTasks.fulfilled,(state,action)=>{
        state.loading = false
        state.list = action.payload
      })

      .addCase(addTask.fulfilled,(state,action)=>{
        state.list = action.payload
      })

      .addCase(editTask.fulfilled,(state,action)=>{
        state.list = action.payload
      })

      .addCase(removeTask.fulfilled,(state,action)=>{
        state.list = action.payload
      })

  }
});

export default taskSlice.reducer;