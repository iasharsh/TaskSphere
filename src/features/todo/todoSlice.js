import { createSlice } from "@reduxjs/toolkit";

const saveTodos = (todos) => {
  try {
    const user = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (user && user.email) {
      localStorage.setItem(`todos_${user.email}`, JSON.stringify(todos));
    }
  } catch (e) {
    console.error("Failed to save todos to localStorage", e);
  }
};

const loadInitialTodos = () => {
  try {
    const user = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (user && user.email) {
      const data = localStorage.getItem(`todos_${user.email}`);
      return data ? JSON.parse(data) : [];
    }
  } catch (e) {
    console.error("Failed to load initial todos", e);
  }
  return [];
};

const initialState = loadInitialTodos();

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const { text, category, priority, dueDate, status } = action.payload;
      state.push({
        id: Date.now(),
        text,
        category: category || "General",
        priority: priority || "Medium",
        dueDate: dueDate || "",
        completed: false,
        status: status || "Active",
      });
      saveTodos(state);
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        todo.status = todo.completed ? "Completed" : "Active";
        saveTodos(state);
      }
    },
    deleteTodo: (state, action) => {
      const updated = state.filter((t) => t.id !== action.payload);
      saveTodos(updated);
      return updated;
    },
    updateTodo: (state, action) => {
      const { id, text, category, priority, dueDate, status, completed } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) {
        if (text !== undefined) todo.text = text;
        if (category !== undefined) todo.category = category;
        if (priority !== undefined) todo.priority = priority;
        if (dueDate !== undefined) todo.dueDate = dueDate;
        
        // Sync status and completed
        if (status !== undefined) {
          todo.status = status;
          todo.completed = (status === "Completed");
        }
        if (completed !== undefined) {
          todo.completed = completed;
          if (completed) {
            todo.status = "Completed";
          } else if (todo.status === "Completed") {
            todo.status = "Active";
          }
        }
        saveTodos(state);
      }
    },
    loadUserTodos: () => {
      return loadInitialTodos();
    },
    clearTodos: () => {
      return [];
    },
  },
});

export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  loadUserTodos,
  clearTodos,
} = todoSlice.actions;

export const selectTodos = (state) => state.todo; // Note: store.js mapped todo: todoReducer so state.todo is the array of todos! Let's double check. Yes, in store.js, key is "todo" not "todos".
export default todoSlice.reducer;
