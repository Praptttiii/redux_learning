import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../feature/todoSlice";
import { useState } from "react";

const TodoList = () => {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setNewText(todo.text);
  };

  const handleSave = (id) => {
    dispatch(updateTodo({ id, text: newText }));
    setEditingId(null);
    setNewText("");
  };

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {editingId === todo.id ? (
            <>
              <input
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
              />
              <button onClick={() => handleSave(todo.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              {todo.text}
              <button onClick={() => handleEdit(todo)}>Edit</button>
              <button
                onClick={() => {
                  if (
                    window.confirm("Are you sure you want to delete this todo?")
                  ) {
                    dispatch(removeTodo(todo.id));
                  }
                }}
              >
                X
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
