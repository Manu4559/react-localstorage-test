export const VisibilityControl = ({
  setShowCompleted,
  cleanTasks,
  isChecked,
}) => {
  const handleDelete = () => {
    if (
      window.confirm("Are you sure you want to delete all completed tasks?")
    ) {
      cleanTasks();
    }
  };
  return (
    <div className="d-flex justify-content-between bg-secondary text-white text-center p-2 border-secondary">
      <div className="form-field switch">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setShowCompleted(e.target.checked)}
        />
      </div>
      <label>Show Completed Tasks</label>

      <button onClick={handleDelete} className="btn-solid theme-danger btn-sm">
        Clear
      </button>
    </div>
  );
};
