import { useState } from "react";

export const TaskCreator = ({ createNewTask }) => {
  const [newtaskName, setNewTaskName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    createNewTask(newtaskName);
    setNewTaskName("");
  };

  return (
    <form onSubmit={handleSubmit} className="row my-2">
      <div className="col-9">
        <input
          type="text"
          placeholder="Enter a new task"
          value={newtaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
          className="form-control"
        />
      </div>
      <div className="col-3">
        <button className="btn-solid theme-primary btn-sm">Save Task</button>
      </div>
    </form>
  );
};
