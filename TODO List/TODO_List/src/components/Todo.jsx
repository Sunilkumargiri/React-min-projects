import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';




function Todo() {
    const [todos, setTodos] = useState([{ task: "Sleep", id: uuidv4() }]);
    const [newTodo, setNewTodo] = useState("");

    const addNewTask = () => {
        if (newTodo.trim() === "") return; // Prevent adding empty task
        setTodos((prevTodos) => [...prevTodos, { task: newTodo, id: uuidv4() }]);
        setNewTodo("");
    };

    const updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };
    const changeArr=()=>{
        setTodos(todos.map((todo)=>{
            return{
                ...todo,
                task: todo.task.toUpperCase(),
            }
        }))
    }

    return (
        <div>
            <input
                placeholder='Enter Your Task'
                value={newTodo}
                onChange={updateTodoValue}
            />
            <button onClick={addNewTask}>Add Task</button>
            <hr />
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span>{todo.task}</span>
                        <button onClick={() => deleteTodo(todo.id)}>Delete Task</button>
                    </li>
                ))}
            </ul>
            <button onClick={changeArr}>Upper Case</button>
        </div>
    );
}

export default Todo;
