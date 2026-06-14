import React from 'react';
import { useContext } from "react";
import { TodosContext } from './Context/TodosContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function AddTask({ darkMode, lang}) {
    const { todoName, setTodoName, todoDetails, setTodoDetails, dispatch } = useContext(TodosContext);

    // تحديد النصوص حسب اللغة ببساطة
    const isEn = lang === 'en';
    const nameLabel = isEn ? "Task Title" : "عنوان المهمة";
    const detailsLabel = isEn ? "Task Details" : "تفاصيل المهمة";
    const btnLabel = isEn ? "Add Task" : "إضافة المهمة";
    const ph1 = isEn ? "What's next?" : "ما المخطط القادم؟";
    const ph2 = isEn ? "Additional details..." : "تفاصيل إضافية...";

    // ألوان مبسطة جداً لمنع أي خطأ في الأقواس
    const inputBg = darkMode ? "#334155" : "#FFFFFF";
    const inputColor = darkMode ? "#F8FAFC" : "#1E293B";

    async function handleAddTodos() {
        if (!todoName.trim()) return;
        try {
            const response = await fetch("http://localhost:5000/todos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: todoName, Details: todoDetails, isCompleted: false })
            });
            if (!response.ok) throw new Error("Failed to Add Todo");
            const savedTodo = await response.json();
            dispatch({ type: "Added", payload: savedTodo });
            setTodoName("");
            setTodoDetails("");
        } catch (error) {
            console.log("Error Adding todo", error);
        }
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "16px", borderRadius: "14px" }}>
            <TextField  
                value={todoName} 
                onChange={(e) => setTodoName(e.target.value)}
                variant="outlined"
                size="small"
                placeholder={ph1}
                label={nameLabel}
                fullWidth
                InputProps={{ style: { borderRadius: "10px", backgroundColor: inputBg, color: inputColor } }}
            />
            <TextField  
                value={todoDetails} 
                onChange={(e) => setTodoDetails(e.target.value)}
                variant="outlined"
                size="small"
                placeholder={ph2}
                label={detailsLabel}
                fullWidth
                multiline
                rows={2}
                InputProps={{ style: { borderRadius: "10px", backgroundColor: inputBg, color: inputColor } }}
            />
            <Button 
                variant="contained" 
                onClick={handleAddTodos}
                style={{ backgroundColor: "#2563EB", color: "white", borderRadius: "10px", padding: "10px", fontWeight: "700" }}
            >
                {btnLabel}
            </Button>
        </div>
    );
}