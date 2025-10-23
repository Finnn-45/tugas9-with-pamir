import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

// Komponen Dashboard untuk menampilkan halaman utama aplikasi
const Dashboard = () => {
  return (
    <div className="container p-4 mx-auto">
      <h1 className="mb-8 text-2xl font-bold">Task Management Dashboard</h1>
      {/* TaskForm untuk menambah task */}
      <TaskForm />
      <div className="grid grid-cols-1 gap-4 mt-8 md:grid-cols-3">
        {/* Tampilkan task list berdasarkan kategori */}
        <TaskList status="To-Do" />
        <TaskList status="In Progress" />
        <TaskList status="Done" />
      </div>
    </div>
  );
};

export default Dashboard;