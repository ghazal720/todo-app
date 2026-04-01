import logo from './logo.svg';
import TasksContainer from './TasksContainer';
import FilterTabs from './FilterTabs';
import Card from '@mui/material/Card';
import AddTask from './AddTask';
import TaskItem from './TaskItem';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import {TodosContext} from './Context/TodosContext';
import './App.css';
import { useState ,useEffect,useReducer} from 'react';
import Reducer from './Reducer.js';

function App() {
  const [todos,dispatch]=useReducer(Reducer,[]);
  const [todoName,setTodoName]=useState("");
  const [todoDetails,setTodoDetails]=useState("");
  const[openDeleteDialig,setopenDeleteDialig]=useState(false);
  const [openEdaitDialog,setopenEdaitDialog]=useState(false);
  const[EdaitTodo,setEdaitTodo]=useState(null);
  const [filterTodos,setFilterTodos]=useState("all");
useEffect(()=>{
  async function fetchTodos(){
  try{
    const response=await fetch("http://localhost:5000/todos");
      if(!response.ok){ 
        throw new Error("Faild to fetch todo");
      }
      const data=await response.json();
      dispatch({
        type:"SET_TODOS",
        payload:data
      })
  }catch(error){
      console.error("Error fetching todos",error)
    }
    
  }
fetchTodos();
},[]);
//----------الحذف----------
  async function handleConfirmDelete(){
        if(!EdaitTodo?._id){
          
      console.log("no _id found for delete");
      return
    }
    try{


      const response=await fetch(`http://localhost:5000/todos/${EdaitTodo._id}`,{
      method:"DELETE"
    });
    if(!response.ok){
      const text =await response.text();
      console.log("server says",text);
    }

    dispatch({
      type:"Deleted",
      payload:{UpdateId:EdaitTodo._id}});
    setopenDeleteDialig(false);
  }catch(error){
    console.error("Error deleting", error);
  }
}
  function handleSelectForDelete(todo){
    setEdaitTodo(todo);
    setopenDeleteDialig(true);
  }
//----------الحذف----------

//-----------التعديل------------
  async function handleConfirmEdait(){

    try{
    const response=await fetch(`http://localhost:5000/todos/${EdaitTodo._id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body : JSON.stringify({
        name:EdaitTodo.name,
        Details:EdaitTodo.Details
      })
    });
    if(!response.ok){
      throw new Error("error");
    }
    const UpdatedTodo=await response.json();
    dispatch({type:"Edait",
      payload:UpdatedTodo
    })
        setEdaitTodo(null);
        setopenEdaitDialog(false);
      }catch(error){
      console.error("Erroring Edaiting");
}}

    function handleSelectedForEdait(todo){
      setEdaitTodo(todo);
      setopenEdaitDialog(true);
        }
//-----------التعديل------------
    function handleCloseDeleteDialog(){
      setopenDeleteDialig(false);
      }

    function handleCloseEdaitDialog(){
      setopenEdaitDialog(false);
      }
    
    async function handleCompleted(todoId){

      try{
    const currentTodo = todos.find(todo => todo._id === todoId);
    if(!currentTodo) return;
      const response= await fetch(`http://localhost:5000/todos/${todoId}`,{
        method:"PATCH"
      ,
        headers:{
        "Content-Type":"application/json"
      },
      
    body: JSON.stringify({ isCompleted: !currentTodo.isCompleted })
    });
      if(!response.ok){
        throw new Error("Failed to Update status")
      }
      const UpdateTodo=await response.json();
      dispatch({type:"ToggleCompleted" ,
        payload:UpdateTodo
      })
      }catch(error){
        console.error("Erroring toggling completed",error);
      }
    }
    
  const FilterdTodos=
    todos.filter((todo) =>{
      if(filterTodos==="all")
        {return true}
      else if(filterTodos==="completed")
        {return todo.isCompleted}
      else if(filterTodos==="incompleted")
        {return !todo.isCompleted}
        })

  return (
    <div className="App" style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>

      <Card style={{width:"500px" ,minHeight:"450px",overflowY:"auto"}}>
      <TasksContainer/>
      <TodosContext.Provider value={{todos, todoName, setTodoName, todoDetails, setTodoDetails}}>
      <FilterTabs filterTodos ={filterTodos} setFilterTodos={setFilterTodos} />
      <AddTask dispatch={dispatch}/>
        {FilterdTodos.map((todo) =>(
            <TaskItem todo={todo} 
            
            onDelete={()=>{
              handleSelectForDelete(todo)
            }}
            onEdait={()=>{
              handleSelectedForEdait(todo)
            }}
            onCompleted={()=>{
              handleCompleted(todo._id)
              
            }
            }

            >
            </TaskItem>
        ))}
                  <Dialog open={openDeleteDialig}
                onClose={handleCloseDeleteDialog}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description">
                <DialogTitle id="alert-dialog-title">
                    {"تأكيد حذف الهمة"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        هل انت متأكد أنك تريد حذف هذه المهمة؟
                        <br></br>
                        لا يمكن التراجع عن هذا الاجراء بعد الحذف
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDeleteDialog}>الغاء</Button>
                    <Button onClick={
                        handleConfirmDelete} autoFocus>
                        حذف
                    </Button>
                </DialogActions>
            </Dialog>

                <Dialog open={openEdaitDialog} onClose={handleCloseEdaitDialog}>
                    <DialogTitle>تعديل المهمة</DialogTitle>
                <DialogContent>
                <form id="subscription-form">
                <TextField
                    value={EdaitTodo?.name}
                    onChange={(event)=>{setEdaitTodo({...EdaitTodo,name:event.target.value})}}
                    autoFocus
                    required
                    margin="dense"
                    label="المهمة"
                    type="text"
                    fullWidth
                    variant="standard"  />
                <TextField
                    value={EdaitTodo?.Details}
                    onChange={(event)=>{setEdaitTodo({...EdaitTodo,Details:event.target.value})}}
                    autoFocus
                    required
                    margin="dense"
                    label="التفاصيل"
                    type="text"
                    fullWidth
                    variant="standard"  />
                </form>
                </DialogContent>
                <DialogActions>
            <Button onClick={handleCloseEdaitDialog}>الغاء</Button>
            <Button 
            onClick={handleConfirmEdait}> 
                حفظ
            </Button>
            </DialogActions>
            </Dialog>
      </TodosContext.Provider>
      </Card>
      
    </div>
  );
}

export default App;
