import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./components/login";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/tasklista";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.removeItem("user");
    setUser(null);
    setLoading(false);
  }, []);

  useEffect(() => {
  if (user) {
    axios
      .get("http://localhost:3002/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Error al cargar tareas:", err));
  } else {
    setTasks([]);
  }
}, [user]);

  const addTask = async (description, author) => {
  try {
    const newTask = {
      id: Date.now(),
      author: author || "Sin autor",
      description,
      completed: false,
    };
    const res = await axios.post("http://localhost:3002/tasks", newTask);
    setTasks((prev) => [...prev, res.data]);
    toast.success("✅ Tarea añadida correctamente");
  } catch (err) {
    console.error("Error al añadir tarea", err);
    toast.error("❌ No se pudo añadir la tarea");
  }
};

  const toggleTask = async (id) => {
    try {
      const task = tasks.find((t) => t.id === id);
      const updated = { ...task, completed: !task.completed };
      await axios.put(`http://localhost:3002/tasks/${id}`, updated);

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      toast.info(
        updated.completed ? "☑️ Tarea completada" : "↩️ Tarea marcada como pendiente"
      );
    } catch (err) {
      console.error("Error al actualizar tarea:", err);
      toast.error("❌ Error al actualizar tarea");
    }
  };

  const filteredTasks = tasks.filter(
    (t) =>
      (t.author?.toLowerCase() || "").includes(filter?.toLowerCase() || "") ||
      (t.description?.toLowerCase() || "").includes(filter?.toLowerCase() || "")
  );

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.warning(" Sesión cerrada");
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-pink-100">
        <div className="w-10 h-10 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-lg font-semibold text-gray-700">Cargando tareas</p>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Login setUser={setUser} />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-pink-100">
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-6 relative">
          <h1 className="text-3xl font-bold text-center">Team To-Do</h1>

          <div className="absolute right-4 top-0 flex items-center gap-3">
            <span className="text-gray-700 font-medium"> Bienvenido {user}</span>
            <button
              onClick={handleLogout}
              className="ml-2 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        <TaskForm addTask={addTask} setFilter={setFilter} />
        <TaskList tasks={filteredTasks} toggleTask={toggleTask} />
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
