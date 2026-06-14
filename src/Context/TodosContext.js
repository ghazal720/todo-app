import { createContext, useReducer, useState, useEffect } from "react";
import reducer from "../Reducer.js";

export const TodosContext = createContext();

export function TodosProvider({ children }) {
    const [todos, dispatch] = useReducer(reducer, []);
    const [todoName, setTodoName] = useState("");
    const [todoDetails, setTodoDetails] = useState("");

    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [editTodo, setEditTodo] = useState(null);
    const [filterTodos, setFilterTodos] = useState("all");

    useEffect(() => {
    async function fetchTodos() {
        try {
            const response = await fetch("http://localhost:5000/todos");
            if (!response.ok) throw new Error("Failed to fetch todos");
            const data = await response.json();
            dispatch({ type: "SET_TODOS", payload: data });
            } catch (error) {
        console.error("Error fetching todos", error);
        }
    }
    fetchTodos();
    }, []);

    const filteredTodos = todos.filter((todo) => {
        if (filterTodos === "completed") return todo.isCompleted;
        if (filterTodos === "incompleted") return !todo.isCompleted;
        return true;
    });

  // ======= الدالات المضافة للتحكم بالديالوجات والاختيار =======

    function handleSelectForDelete(todo) {
    setEditTodo(todo);
    setOpenDeleteDialog(true);
    }

    function handleSelectForEdit(todo) {
        setEditTodo(todo);
        setOpenEditDialog(true);
    }

    function handleCloseDeleteDialog() {
        setOpenDeleteDialog(false);
        setEditTodo(null);
    }

    function handleCloseEditDialog() {
        setOpenEditDialog(false);
        setEditTodo(null);
    } 

  // =======================================================

    async function handleConfirmDelete() {
        if (!editTodo?._id) return;
        try {
            const response = await fetch(`http://localhost:5000/todos/${editTodo._id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to delete");

        dispatch({ type: "Deleted", payload: { UpdateId: editTodo._id } });
        handleCloseDeleteDialog(); // استخدام دالة الإغلاق النظيفة
        } catch (error) {
        console.error("Error deleting", error);
        }
    }

    async function handleConfirmEdit() {
        if (!editTodo?._id) return;
        try {
            const response = await fetch(`http://localhost:5000/todos/${editTodo._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            name: editTodo.name,
            Details: editTodo.Details,
        }),
        });
        if (!response.ok) throw new Error("Failed to edit");

        const updatedTodo = await response.json();
        dispatch({ type: "Edit", payload: updatedTodo });
        handleCloseEditDialog(); // استخدام دالة الإغلاق النظيفة
        } catch (error) {
        console.error("Error editing", error);
    }
    }

    async function handleCompleted(todoId) {
    try {
        const currentTodo = todos.find((todo) => todo._id === todoId);
        if (!currentTodo) return;

    const response = await fetch(`http://localhost:5000/todos/${todoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !currentTodo.isCompleted }),
        });
        if (!response.ok) throw new Error("Failed to update status");

    const updatedTodo = await response.json();
    dispatch({ type: "ToggleCompleted", payload: updatedTodo });
    } catch (error) {
        console.error("Error toggling completed", error);
    }
    }

    return (
    <TodosContext.Provider
    value={{
        todos, dispatch,
        todoName, setTodoName,
        todoDetails, setTodoDetails,
        openDeleteDialog, openEditDialog,
        editTodo, setEditTodo,
        filterTodos, setFilterTodos,
        filteredTodos,
        handleSelectForDelete, 
        handleSelectForEdit,   
        handleCloseDeleteDialog,
        handleCloseEditDialog,
        handleConfirmDelete,
        handleConfirmEdit,
        handleCompleted
        }}
    >
        {children}
    </TodosContext.Provider>
    );
}
