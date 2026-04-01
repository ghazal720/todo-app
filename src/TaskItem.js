import DeleteIcon from '@mui/icons-material/Delete';
import Grid from '@mui/material/Grid';
import EditIcon from '@mui/icons-material/Edit';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';


export default function TaskItem({todo , onDelete , onEdait , onCompleted}){

    return(
        <>
        <div 
        style=
        {{display:"flex",
        justifyContent:"center",
        marginTop:"30px",
        }}>

        <div style={{
        background:"#1E3A8A" ,
        width:"450px",
        height:"110px",
        borderRadius:"5px",
        padding:"15px",
        }}>
            <div style=
            {{color:"white",
            marginRight:"15px",
            }}>
            <div 
            style=
            {{
            display:"flex",
            flexDirection:"column",
            textAlign:"right",
            height:"100%",
            justifyContent:"space-between",
            }}>
            <div>
            <h1 style={{margin:"0"}}>{todo.name}</h1>
            </div>

            <div 
            style=
            {{
            display:"flex",
            justifyContent:"space-around",
            
            
            }}>
            <h4 style=
            {{margin:"0px" ,
            width:"100%", 
            textAlign:"right"
            }}>{todo.Details}</h4>
            </div>
            
            </div>
            <div 
            style={{
            width:"210px",
            display:"flex",
            alignItems:"center",
            justifyContent:"center", 
            gap:"15px" ,
            
            }}>
            
        <Grid size={8} 
            className="btn delete">
            <DeleteIcon onClick={onDelete}
            style={{
            color:"#EF4444" ,
            background:"#F0FDF4",
            padding:"7px",
            borderRadius:"50%",
            border:"2px solid #EF4444"}}>
            </DeleteIcon>
        </Grid>

            
            <Grid size={8} >
            <EditIcon 
            onClick={onEdait}
            style={{
            color:"#EACC15" ,
            background:"#F0FDF4",
            padding:"7px",
            borderRadius:"50%",
            border:"2px solid #EACC15"
            }}>
            </EditIcon>
            </Grid>

            <Grid size={8} 
            className="btn Completed" >
            <DoneOutlineIcon 
            onClick={onCompleted}
            style=
            {{
            color:todo.isCompleted?"white" :"#16A34A",
            background:todo.isCompleted? "#16A34A " :"#F0FDF4",
            padding:"7px",
            borderRadius:"50%",
            border:"2px solid #16A34A"
            }}>
            </DoneOutlineIcon>
            </Grid>

            </div>
            </div>
            </div>
        </div>

        </>
    )
}