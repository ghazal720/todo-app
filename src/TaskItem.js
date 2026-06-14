import React from 'react';
import { useContext } from 'react';
import { TodosContext } from './Context/TodosContext';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import IconButton from '@mui/material/IconButton';

export default function TaskItem({ todo, darkMode}) {
    const { handleSelectForDelete, handleSelectForEdit, handleCompleted } = useContext(TodosContext);

    const itemBg = todo.isCompleted ? (darkMode ? "#1E293B" : "#F8FAFC") : (darkMode ? "#334155" : "#FFFFFF");
    const textColor = todo.isCompleted ? "#94A3B8" : (darkMode ? "#F8FAFC" : "#1E293B");
    const subColor = todo.isCompleted ? "#64748B" : (darkMode ? "#94A3B8" : "#64748B");
    const textDecoration = todo.isCompleted ? "line-through" : "none";

    return (
        <div style={{ display: "flex", justifyContent: "center", width: "100%", marginBottom: "12px" }}>
            <div style={{ background: itemBg, width: "100%", borderRadius: "14px", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #E2E8F0" }}>
                
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <h1 style={{ margin: "0", fontSize: "16px", color: textColor, textDecoration: textDecoration, fontWeight: "600" }}>
                        {todo.name}
                    </h1>
                    <h4 style={{ margin: "4px 0 0 0", fontSize: "13px", color: subColor, fontWeight: "normal" }}>
                        {todo.Details}
                    </h4>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <IconButton onClick={() => handleCompleted(todo._id)} style={{ color: todo.isCompleted ? "white" : "#16A34A", background: todo.isCompleted ? "#16A34A" : "#DCFCE7", width: "34px", height: "34px" }}>
                        <DoneOutlineIcon style={{ fontSize: "16px" }} />
                    </IconButton>

                    <IconButton onClick={() => handleSelectForEdit(todo)} style={{ color: "#D97706", background: "#FEF3C7", width: "34px", height: "34px" }}>
                        <EditIcon style={{ fontSize: "16px" }} />
                    </IconButton>

                    <IconButton onClick={() => handleSelectForDelete(todo)} style={{ color: "#EF4444", background: "#FEE2E2", width: "34px", height: "34px" }}>
                        <DeleteIcon style={{ fontSize: "16px" }} />
                    </IconButton>
                </div>

            </div>
        </div>
    );
}