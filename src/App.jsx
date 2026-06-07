import AppName from "./Components/AppName"
import AddTodo from "./Components/AddTodo"
import TodoItem1 from "./Components/TodoItem1"
import TodoItem2 from "./Components/TodoItem2"
import TodoItemTwo from "./Components/TodoItemTwo"
import './App.css';

function App() {
    
    return <center className="Todo-Container">
    <AppName />
    <AddTodo />
    <div className="item-container">
    <TodoItemTwo todoName={"By Milk"} todoDate={"04/07/2025"}></TodoItemTwo>
    <TodoItem1></TodoItem1>
    <TodoItem2></TodoItem2>
    </div>
  
  </center>
}

export default App
