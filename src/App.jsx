import React, { useState, useEffect, useRef } from 'react';
import { TodoList } from './Components/TodoList';
import axios from 'axios';

function App() {

  const [todo, setTodo] = useState('');
  const [task, setTask] = useState([]);
  // const isFirstRender = useRef(true);

  // useEffect(() => {
  //   const savedTasks = JSON.parse(localStorage.getItem('tasks'));
  //   if (savedTasks !== null) {
  //     setTask(savedTasks);
  //   }
  // }, []);

  // useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }
  //   localStorage.setItem("tasks", JSON.stringify(task));
  // }, [task]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => setTask(res.data))
      .catch((err) => console.log(err));
  }, []);


  // Add Task
  const addTask = (e) => {
    e.preventDefault();
    if (todo.trim() === '') return;

    const newTask = {
      id: Date.now(),
      title: todo,
      completed: false
    };

    setTask([...task, newTask]);
    setTodo('');
  }

  // Delete Task
  const deleteTask = (id) => {
    const filteredTask = task.filter((t) => t.id !== id);
    setTask(filteredTask);
  }

  // Edit Task
  const editTask = (id, oldTitle) => {
    const newTitle = prompt('Edit task:', oldTitle); // open prompt with current title
    if (!newTitle || newTitle.trim() === '') return; // cancel if empty or null

    // update the task in state
    setTask(task.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  };


  return (
    <>
      <div className='h-screen bg-gray-200 flex justify-center items-center'>
        <div className='bg-white p-5 rounded-lg shadow-lg flex items-center space-y-4 flex-col w-full max-w-xl'>
          <h1 className='font-bold text-xl'>JSONPlaceholder TODOS</h1>

          <form action="" className='flex space-x-2 w-full' onSubmit={addTask}>
            <input type="text" value={todo} onChange={(e) => setTodo(e.target.value)} className='flex-1 border rounded px-3 py-1 border-gray-400 hover:border-blue-400 focus:border-blue-500 focus:outline-none transition' placeholder='Enter a Todo List...' />
            <button className='bg-blue-500 rounded text-white px-3 py-1 hover:bg-blue-700' type='submit'>Add</button>
          </form>

          <TodoList task={task} deleteTask={deleteTask} editTask={editTask} />
        </div>
      </div>
    </>
  )
}

export default App
