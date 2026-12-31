import { useEffect, useState } from "react";
import { TextField, Button } from "@mui/material";
import {
  addDoc,
  doc,
  collection,
  orderBy,
  serverTimestamp,
  query,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseconfig";
import Todo from "./todo";

const q = query(collection(db, "todos"), orderBy("timestamp", "desc"));

const FireBaseTodo = ({ authInfo = null}) => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [currentEditedTodoID, setCurrentEditedTodoID] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(q, (snapShot) => {
      setTodos(
        snapShot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })),
      );
    });
    return () => unsubscribe();
  }, []);

  async function handleAddOrEditTodo(event) {
    event.preventDefault();
    currentEditedTodoID !== null ? await updateDoc(doc(db, 'todos', currentEditedTodoID), {
        todo: inputValue,
    }) 
    : await addDoc(collection(db, "todos"), {
      todo: inputValue,
      timestamp: serverTimestamp(),
    });

    setInputValue("");
    setCurrentEditedTodoID(null);
  }

  console.log(todos, "Subash");

  return (
    <div className="firebase-todo-wrapper">
      <h1>Firebase Todo Application</h1>
      <form onSubmit={handleAddOrEditTodo}>
        <TextField
          id="todo"
          label="Create Todo"
          variant="outlined"
          size="small"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <Button type="submit" variant="contained" color="primary">
          {currentEditedTodoID !== null ? "Edit Todo" : "Add Todo"}
        </Button>
      </form>
      <ul>
        {todos && todos.length > 0 ?
          todos.map((todoItem) => (
            <Todo key={todoItem.id}
              setInputValue={setInputValue}
              setCurrentEditedTodoID={setCurrentEditedTodoID}
              todoItem={todoItem}
              authInfo={authInfo}
            />
          )) : <h3>No todo available! please add one</h3>}
      </ul>
    </div>
  );
};
export default FireBaseTodo;
