import API from "./api";

export const getTasks = (selectedUserId = null) =>
  API.get("/tasks", {
    headers: { "user-id": localStorage.getItem("user_id") },
    params: selectedUserId ? { selected_user_id: selectedUserId } : {}
  });

export const createTask = (task) =>
  API.post("/tasks", task, {
    headers: {
      "user-id": localStorage.getItem("user_id")
    }
  });

export const updateTask = (id, task) =>
  API.put(`/tasks/${id}`, task, {
    headers: {
      "user-id": localStorage.getItem("user_id")
    }
  });

export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`, {
    headers: {
      "user-id": localStorage.getItem("user_id")
    }
  });