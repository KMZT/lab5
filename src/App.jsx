import { useEffect, useState } from "react";

function Task({ task, changeTask, deleteTask, editTask }) {
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(task.name);

  function save() {
    if (name.trim() !== "") {
      editTask(task.id, name);
      setEdit(false);
    }
  }

  return (
    <div className={task.done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => changeTask(task.id)}
      />

      {edit ? (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={save}>Сохранить</button>
        </>
      ) : (
        <>
          <span>{task.name}</span>
          <button onClick={() => setEdit(true)}>Изменить</button>
        </>
      )}

      <button onClick={() => deleteTask(task.id)}>Удалить</button>
    </div>
  );
}

function AddTaskForm({ addTask }) {
  const [name, setName] = useState("");

  function submit(e) {
    e.preventDefault();
    if (name.trim() !== "") {
      addTask(name);
      setName("");
    }
  }

  return (
    <form onSubmit={submit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Введите задачу"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

function Filter({ showDone, setShowDone, showNotDone, setShowNotDone }) {
  return (
    <div className="filters">
      <label>
        <input
          type="checkbox"
          checked={showNotDone}
          onChange={(e) => setShowNotDone(e.target.checked)}
        />
        Показать невыполненные задачи
      </label>
      <label>
        <input
          type="checkbox"
          checked={showDone}
          onChange={(e) => setShowDone(e.target.checked)}
        />
        Показать выполненные задачи
      </label>
    </div>
  );
}

function TaskList({ tasks, showDone, showNotDone, changeTask, deleteTask, editTask }) {
  const shownTasks = tasks.filter((task) => {
    if (task.done) return showDone;
    return showNotDone;
  });

  return (
    <div>
      {shownTasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          changeTask={changeTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
      {shownTasks.length === 0 && <p>Задач нет</p>}
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [showDone, setShowDone] = useState(true);
  const [showNotDone, setShowNotDone] = useState(true);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(name) {
    const task = {
      id: Date.now(),
      name: name,
      done: false
    };
    setTasks([...tasks, task]);
  }

  function changeTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function editTask(id, name) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, name: name } : task
    ));
  }

  return (
    <div className="app">
      <h1>Список задач</h1>
      <AddTaskForm addTask={addTask} />
      <Filter
        showDone={showDone}
        setShowDone={setShowDone}
        showNotDone={showNotDone}
        setShowNotDone={setShowNotDone}
      />
      <TaskList
        tasks={tasks}
        showDone={showDone}
        showNotDone={showNotDone}
        changeTask={changeTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}
