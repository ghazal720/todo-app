import './FilterTabs.css';
import { useContext, useState } from 'react';
import { TodosContext } from './Context/TodosContext';
export default function FilterTabs({filterTodos,setFilterTodos}){
        const {todos,setTodos}=useContext(TodosContext);


    return(
        
        <div dir='rtl' style={{display:"flex" , justifyContent:"center", alignItems:"center"}}>
        <button onClick={()=>{setFilterTodos("all")}}>الكل</button>
        <button onClick={()=>{setFilterTodos("completed")}}>منجز</button>
        <button onClick={()=>{setFilterTodos("incompleted")}}>غير منجز</button>
        </div>
        
    )
}