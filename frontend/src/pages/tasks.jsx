import { useState, useEffect, useMemo, useContext } from "react";
import Navbar from "../components/navbar";
import TaskForm from "../components/taskForm";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, addTask, editTask as updateTaskRedux, removeTask } from "../store/taskSlice";
import { AuthContext } from "../context/authContext";
import API from "../services/api";

export default function Tasks() {

  const dispatch = useDispatch();
  const { user } = useContext(AuthContext);
  const tasks = useSelector(state => state.tasks.list);

  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  // fetch users list for admin dropdown
  useEffect(() => {
    if (user?.role === "admin") {
      API.get("/auth/users").then(res => setUsers(res.data));
    }
  }, [user]);

  // fetch tasks
  useEffect(() => {
    if (user?.role === "admin") {
      dispatch(fetchTasks(selectedUserId));  // null = all tasks, id = specific user
    } else {
      dispatch(fetchTasks());
    }
  }, [dispatch, selectedUserId, user]);

  const handleCreate = async (values) => {
    if (editTask) {
      await dispatch(updateTaskRedux({
        id: editTask.id,
        data: values,
        selectedUserId
      })).unwrap();
      Swal.fire("Success", "Task updated successfully", "success");
      setEditTask(null);
    } else {
      await dispatch(addTask({ task: values, selectedUserId })).unwrap();
      Swal.fire("Success", "Task created successfully", "success");
    }
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete task?",
      icon: "warning",
      showCancelButton: true
    });
    if (result.isConfirmed) {
      await dispatch(removeTask({ id, selectedUserId })).unwrap();
      Swal.fire("Deleted", "Task deleted successfully", "success");
    }
  };

  const toggleStatus = async (task) => {
    let newStatus = "not_started";
    if (task.status === "not_started") newStatus = "in_progress";
    else if (task.status === "in_progress") newStatus = "completed";
    else if (task.status === "completed") newStatus = "pending";
    else newStatus = "not_started";

    await dispatch(updateTaskRedux({
      id: task.id,
      data: { ...task, status: newStatus },
      selectedUserId
    })).unwrap();
  };

  const filteredTasks = useMemo(() => {
    return (tasks || [])
      .filter(task => task.title.toLowerCase().includes(search.toLowerCase()))
      .filter(task => {
        if (statusFilter === "all") return true;
        return task.status === statusFilter;
      });
  }, [tasks, search, statusFilter]);

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const start = (currentPage - 1) * tasksPerPage;
  const currentTasks = filteredTasks.slice(start, start + tasksPerPage);

  const getPriorityBadge = (priority) => {
    if (priority === "high") return "danger";
    if (priority === "medium") return "warning";
    if (priority === "low") return "success";
    return "secondary";
  };

  const getStatusLabel = (status) => {
    if (status === "not_started") return "Not Started";
    if (status === "in_progress") return "In Progress";
    if (status === "completed") return "Completed";
    if (status === "pending") return "Pending";
    return status;
  };

  // admin with no user selected = can view but not edit
  const isAdminNoSelection = user?.role === "admin" && !selectedUserId;

  return (

    <div className="min-vh-100" style={{ background: "linear-gradient(135deg,#6f70c1,#22D3EE)" }}>
      <Navbar />

      <div className="container-fluid px-3 px-md-4 mt-4">

        {/* TOP BAR */}
        <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">

          {/* ADMIN DROPDOWN */}
          {user?.role === "admin" && (
            <select
              className="form-select"
              style={{ maxWidth: "200px", minWidth: "140px" }}
              value={selectedUserId || ""}
              onChange={(e) => {
                setSelectedUserId(e.target.value ? Number(e.target.value) : null);
                setCurrentPage(1);
              }}
            >
              <option value="">-- All Users --</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.username}</option>
              ))}
            </select>
          )}

          {/* SEARCH + ADD */}
          <div className="d-flex gap-2 ms-auto">
            <input
              className="form-control"
              style={{ maxWidth: "200px", minWidth: "120px" }}
              placeholder="Search task"
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn btn-dark"
              disabled={isAdminNoSelection}
              onClick={() => {
                setEditTask(null);
                setShowModal(true);
              }}
            >
              +
            </button>
          </div>

        </div>

        <div className="h4 fw-bold text-center text-dark mb-3">TASKS LIST</div>

        {/* STATUS FILTER — moved above table for mobile */}
        <div className="d-flex flex-wrap gap-2 justify-content-end mb-3">
          <button className="btn btn-primary btn-sm" onClick={() => setStatusFilter("all")}>All</button>
          <button className="btn btn-danger btn-sm" onClick={() => setStatusFilter("not_started")}>Not Started</button>
          <button className="btn btn-warning btn-sm" onClick={() => setStatusFilter("in_progress")}>In Progress</button>
          <button className="btn btn-success btn-sm" onClick={() => setStatusFilter("completed")}>Completed</button>
          <button className="btn btn-secondary btn-sm" onClick={() => setStatusFilter("pending")}>Pending</button>
        </div>

        {/* TABLE — scrollable on small screens */}
        <div className="table-responsive rounded shadow-sm">
          <table className="table table-striped table-hover bg-white mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
                {user?.role === "admin" && <th>Assigned To</th>}
                <th className="d-none d-md-table-cell">Created</th>
                <th className="d-none d-md-table-cell">Due Date</th>
                <th className="d-none d-lg-table-cell">Completed</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentTasks.map((task, index) => (
                <tr key={task.id}>
                  <td>{start + index + 1}</td>

                  <td style={{ maxWidth: "150px", wordBreak: "break-word" }}>
                    {task.title}
                  </td>

                  <td>
                    <span className={`badge bg-${getPriorityBadge(task.priority)}`}>
                      {task.priority ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1) : "None"}
                    </span>
                  </td>

                  <td>
                    <button
                      className={`btn btn-sm
                        ${task.status === "completed" ? "btn-success" :
                          task.status === "in_progress" ? "btn-warning" :
                            task.status === "pending" ? "btn-secondary" :
                              "btn-danger"}`}
                      style={{ fontSize: "11px", whiteSpace: "nowrap" }}
                      disabled={isAdminNoSelection}
                      onClick={() => toggleStatus(task)}
                    >
                      {getStatusLabel(task.status)}
                    </button>
                  </td>

                  {user?.role === "admin" && (
                    <td style={{ whiteSpace: "nowrap" }}>{task.owner_name || "-"}</td>
                  )}

                  <td className="d-none d-md-table-cell" style={{ whiteSpace: "nowrap" }}>
                    {task.created_at ? new Date(task.created_at).toLocaleDateString() : "-"}
                  </td>

                  <td className="d-none d-md-table-cell" style={{ whiteSpace: "nowrap" }}>
                    {task.due_date ? new Date(task.due_date).toLocaleDateString() : "-"}
                  </td>

                  <td className="d-none d-lg-table-cell" style={{ whiteSpace: "nowrap" }}>
                    {task.completed_at ? new Date(task.completed_at).toLocaleDateString() : "-"}
                  </td>

                  <td>
                    <div className="d-flex flex-wrap gap-1">
                      <button
                        className="btn btn-warning btn-sm"
                        disabled={isAdminNoSelection}
                        onClick={() => {
                          setEditTask(task);
                          setShowModal(true);
                        }}
                      >
                        <i className="bi bi-pencil"></i>
                        <span className="d-none d-md-inline ms-1">Edit</span>
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        disabled={isAdminNoSelection}
                        onClick={() => handleDelete(task.id)}
                      >
                        <i className="bi bi-trash"></i>
                        <span className="d-none d-md-inline ms-1">Delete</span>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {/* empty state */}
              {currentTasks.length === 0 && (
                <tr>
                  <td colSpan={user?.role === "admin" ? 9 : 8} className="text-center text-muted py-4">
                    No tasks found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-3 pb-4">
          <button
            className="btn btn-light btn-sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`btn btn-sm ${currentPage === page ? "btn-dark" : "btn-light"}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="btn btn-light btn-sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editTask ? "Edit Task" : "Create New Task"}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <div className="modal-body">
                <TaskForm
                  initialValues={editTask || {
                    title: "",
                    description: "",
                    priority: "",
                    status: "not_started",
                    due_date: ""
                  }}
                  onSubmit={handleCreate}
                />
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}