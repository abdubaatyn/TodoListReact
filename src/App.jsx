
import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {

    const [todos, setTodos] = useState([]);
    const addTask = (userInput) => {
         if(userInput) {
            const newTask = {
                id: Date.now(),
                task:userInput,
                completed:false,
            }
            setTodos([...todos,newTask]);
         }
    }

    const removeTask = (id) => {
        setTodos([...todos.filter((todo) => todo.id !== id)]);
    }

    const toggleTask = (id) => {
        setTodos([
            ...todos.map((todo) => 
                todo.id === id ? {...todo, completed: !todo.completed} : {...todo} 
        ),
      ]);
    };
    return (
        <div className='todo-app'>
            <h1>Todo List</h1>
            <TodoForm addTask={addTask} />
            <hr className='seperator' />
            {todos.map((todo) => {
               return <TodoItem
                    todo={todo}
                    key={todo.id}
                    removeTask={removeTask}
                    toggleTask={toggleTask}
                />
            })}
        </div>
    )
}

export default App
