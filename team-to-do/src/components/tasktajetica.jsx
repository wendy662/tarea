export default function TaskItem({ task, toggleTask }) {
  return (
    <div
      className={`min-w-[220px] p-4 rounded-xl shadow-md transition-all duration-200 border-l-4
        ${
          task.completed
            ? "bg-green-100 border-green-500 opacity-80" 
            : "bg-yellow-100 border-yellow-500 hover:shadow-lg"
        }
      `}
    >
      <div>

        <h3
          className={`font-semibold text-lg mb-1 ${
            task.completed ? "line-through text-gray-600" : "text-gray-900"
          }`}
        >
          {task.description}
        </h3>


        <p className="text-sm text-gray-500">
           {task.author || "Sin autor"}
        </p>
      </div>


      <div className="flex items-center gap-2 mt-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 cursor-pointer accent-green-600"
        />
        <span className="text-sm text-gray-600">
          {task.completed ? "Completada" : "Pendiente"}
        </span>
      </div>
    </div>
  );
}
