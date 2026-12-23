import { TaskRow } from "./TaskRow";
export const TaskTable = ({ tasks, toggleTask, showCompleted=false }) => {

  const taskTableRows = (donevalue) => {
    return tasks
    .filter((task) => task.done === donevalue)
    .map((task) => (
      <TaskRow task={task} key={task.name} toggleTask={toggleTask} />
    ));
  };

  return (
    <table className="table theme-dark table-striped table-bordered boder-secondary">
      <thead>
        <tr className="theme-primary">
          <th>Task</th>
        </tr>
      </thead>
      <tbody>{taskTableRows(showCompleted)}</tbody>
    </table>
  );
};
