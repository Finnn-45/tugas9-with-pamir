import { useDispatch } from 'react-redux';
import { deleteTask } from '../features/tasks/tasksSlice';

// Komponen TaskCard untuk menampilkan setiap task
const TaskCard = ({ task }) => {
  const dispatch = useDispatch();

  // Fungsi untuk menghapus task
  const handleDelete = () => {
    dispatch(deleteTask(task.id)); // Dispatch action untuk menghapus task berdasarkan id
  };

  return (
    <div className="p-4 mb-4 bg-gray-100 rounded-lg shadow-md">
      <h3 className="text-lg font-bold">{task.title}</h3>
      <p className="text-sm text-gray-700">{task.description}</p>
      <p className="mt-2 text-xs text-gray-500">Priority: {task.priority}</p>
      {/* Tombol untuk menghapus task */}
      <button onClick={handleDelete} className="mt-2 text-sm text-red-500">
        Delete
      </button>
    </div>
  );
};

export default TaskCard;