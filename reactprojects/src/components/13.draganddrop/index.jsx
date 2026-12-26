import { useEffect, useState } from "react";
import "./draganddrop.css";

function DragAndDropFeature() {
  const [loading, setLoading] = useState(false);
  const [todos, setTodos] = useState([]);

async function fetchListOfTodos() {
  try {
    setLoading(true);

    const apiResponse = await fetch(
      "https://dummyjson.com/todos?limit=5&skip=10&select=todo,completed"
    );

    const result = await apiResponse.json();

    const updatedTodos = result.todos.map((todoItem) => ({
      ...todoItem,
      status: todoItem.completed ? "completed" : "wip",
    }));

    setTodos(updatedTodos);
  } catch (e) {
    console.log(e);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    fetchListOfTodos();
  }, []);

  console.log(todos);

  function onDragStart(event, id) {
    event.dataTransfer.setData("id", id);
  }

  function onDrop(event, status) {
  const id = event.dataTransfer.getData("id");

  const updatedTodos = todos.map((todoItem) =>
    todoItem.id.toString() === id
      ? { ...todoItem, status }
      : todoItem
  );

  setTodos(updatedTodos);
}

  function renderTodos() {
    const todoListToRender = {
      wip: [],
      completed: [],
    };

    todos.forEach((todoItem) => {
      todoListToRender[todoItem.status].push(
        <div
          onDragStart={(event) => onDragStart(event, todoItem.id)}
          draggable
          key={todoItem.id}
          className="todo-card"
        >
          {todoItem.todo}
        </div>,
      );
    });

    return todoListToRender;
  }

  if (loading) return <h1>Loading data please wait...</h1>;

  return (
    <div className="drag-and-drop-container">
      <h1>Drag and Drop</h1>
      <div className="drag-and-drop-board">
        <div
          onDrop={(event) => onDrop(event, "wip")}
          onDragOver={(event) => event.preventDefault()}
          className="work-in-progress"
        >
          <h3>In Progress</h3>
          <div className="todo-list-wrapper">
            {renderTodos().wip}
          </div>
        </div>
        <div
          onDrop={(event) => onDrop(event, "completed")}
          onDragOver={(event) => event.preventDefault()}
          className="completed"
        >
          <h3>Completed</h3>
          <div className="todo-list-wrapper">
            {renderTodos().completed}
          </div>
        </div>
      </div>
    </div>
  );
}
export default DragAndDropFeature;
