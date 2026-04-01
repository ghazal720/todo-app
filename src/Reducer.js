
export default function reducer(state,action){
switch(action.type){
    case "Added":{
            return [...state,action.payload];
        }
    case "Deleted":{
        return state.filter((todo)=>
        todo._id!==action.payload.UpdateId
        )
    }
    case "Edait":{
        
        return state.map(todo => 
        todo._id===action.payload._id ? action.payload : todo
        );
        }
        case "ToggleCompleted":{
            
            return state.map(todo=>
            todo._id===action.payload._id?action.payload:todo
            )   
        }
        case "SET_TODOS":{
            return action.payload;
        }
        default:{
            throw Error("UnKnown Action"+action.type);
        }
    }

}