import { useContext } from 'react';
import { TodosContext } from './Context/TodosContext';

export default function FilterTabs({ darkMode, lang}) {
    const { filterTodos, setFilterTodos } = useContext(TodosContext);

    const labels = {
        ar: { all: "الكل", comp: "منجز", incomp: "غير منجز" },
        en: { all: "All", comp: "Completed", incomp: "Active" }
    }[lang||'ar'];

    return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", backgroundColor: darkMode ? "#334155" : "#F1F5F9", padding: "6px", borderRadius: "12px" }}>
        <button 
        style={{ 
            flex: 1,
            backgroundColor: filterTodos === "all" ? (darkMode ? "#1E293B" : "#FFFFFF") : "transparent", 
            color: filterTodos === "all" ? "#2563EB" : (darkMode?"#94A3B8":"#64748B"), 
            border: "none", padding: "8px 0", borderRadius: "8px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
        }} 
        onClick={() => setFilterTodos("all")}
        >
        {labels.all}
        </button>

        <button 
        style={{ 
            flex: 1,
            backgroundColor: filterTodos === "completed" ? (darkMode ? "#1E293B" : "#FFFFFF") : "transparent", 
            color: filterTodos === "completed" ? "#16A34A" : (darkMode?"#94A3B8":"#64748B"), 
            border: "none", padding: "8px 0", borderRadius: "8px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
        }} 
        onClick={() => setFilterTodos("completed")}
        >
        {labels.comp}
        </button>

        <button 
        style={{ 
            flex: 1,
            backgroundColor: filterTodos === "incompleted" ? (darkMode ? "#1E293B" : "#FFFFFF") : "transparent", 
            color: filterTodos === "incompleted" ? "#D97706" : (darkMode?"#94A3B8":"#64748B"), 
            border: "none", padding: "8px 0", borderRadius: "8px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
        }} 
        onClick={() => setFilterTodos("incompleted")}
        >
        {labels.incomp}
        </button>
    </div>
    );
}