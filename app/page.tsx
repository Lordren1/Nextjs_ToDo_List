"use client";

import { useState, useEffect } from "react";

import Form from "@/components/Form";
import Todo from "@/components/Todo";
import FilterButton from "@/components/FilterButton";

import { Task } from "@/types/todo";

const DATA: Task[] = [
  {
    id: "todo-0",
    name: "Eat",
    completed: true,
  },
  {
    id: "todo-1",
    name: "Sleep",
    completed: false,
  },
  {
    id: "todo-2",
    name: "Repeat",
    completed: false,
  },
  {
    id: "todo-3",
    name: "React Study",
    completed: false,
  },
];

/* localStorage.setItem('tasks', JSON.stringify(DATA));
const tasks = localStorage.getItem('tasks'); */

const FILTER_MAP = {
  All: (task: Task) => true,
  Active: (task: Task) => !task.completed,
  Completed: (task: Task) => task.completed,
};

const STORAGE_KEY = "tasks";

function Home() {
  const [tasks, setTasks] = useState<Task[]>(DATA);
  const [filter, setFilter] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect (() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setTasks(JSON.parse(stored) as Task[]);
      }

    } catch (error) {
      console.error("Failed to load task from localStorage:", error);
      
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage:", error);
    }
  }, [tasks, isLoaded]);

  function addTask(name: string) {
    const newTask: Task = {
      id: `todo-${crypto.randomUUID()}`,
      name,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  function toggleTaskCompleted(id: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function editTask(id: string, newName: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              name: newName,
            }
          : task,
      ),
    );
  }

  const filteredTasks = tasks.filter(
    FILTER_MAP[filter as keyof typeof FILTER_MAP],
  );

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>

      <Form addTask={addTask} />

      <div className="filter btn-group stack-exception">
        {Object.keys(FILTER_MAP).map((name) => (
          <FilterButton
            key={name}
            name={name}
            isPressed={filter === name}
            setFilter={setFilter}
          />
        ))}
      </div>

      <h2 id="list-heading">
        {filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}
        remaining
      </h2>

      <ul role="list" className="todo-list stack-large stack-exception">
        {filteredTasks.map((task) => (
          <Todo
            key={task.id}
            {...task}
            toggleTaskCompleted={toggleTaskCompleted}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default Home;
