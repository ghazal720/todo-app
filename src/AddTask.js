
import {TodosContext} from './Context/TodosContext';
import { useContext } from "react";
export default function AddTask({dispatch}){
    const {
        todoName,
        setTodoName,
        todoDetails,
        setTodoDetails
    }=useContext(TodosContext);

    async function handleAddTodos(){
    if(!todoName.trim()) return
    try{
        const response=await fetch("http://localhost:5000/todos",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                name:todoName,
                Details:todoDetails,
                isCompleted:false
            })
        });
        if(!response.ok){
            throw new Error("Faild to Add Error");
        }
        const savedTodo=await response.json();
    dispatch({
        type:"Added",
        payload:savedTodo
        
    })
    setTodoName("");
    setTodoDetails("");
    }catch(error){
        console.log("Error Adding todo",error);
    }

    
    }
    
    return (
        <>

        <div 
        style={{display:"flex",
        alignItems:"center", 
        justifyContent:"center",
        marginTop:"15px",
        gap:"10px",
        }}>
        <button className="btn add" 
        type="button"
        onClick={handleAddTodos}
        style={{
        background:"#2563EB",
        color:"white", 
        border:"none",
        borderRadius:"10px"
        }}>
            إضافة
        </button>
        <input  
        value={todoName} 
        onChange=
        {(event)=>
            {setTodoName(event.target.value)}}
        style=
        {{
        width:"300px",
        height:"35px"
        }} 
        type="text" 
        placeholder="عنوان المهمة">
        </input>

        </div>

        </>
    )
}