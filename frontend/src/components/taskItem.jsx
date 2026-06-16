import React from "react";

function TaskItem({ task, onDelete }) {

  return (

    <div className="card p-3 mb-2">

      <h5>{task.title}</h5>

      <p>{task.description}</p>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>

    </div>

  );
}

export default React.memo(TaskItem);