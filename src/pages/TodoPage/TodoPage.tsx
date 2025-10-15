import {useState,useEffect} from "react"

import axios from "axios"

import {useNavigate} from "react-router-dom"
import "./TodoPage.css";


export default function TodoPage(){
    type Todo = {
      _id: string;
      taskname: string;
      status: string;
      enddate: string;
    };

    const [todos, setTodos] = useState<Todo[]>([]);
    const [taskname,setTaskname]=useState("")
    const navigate=useNavigate()

    const token =localStorage.getItem("token")



 
    const fetchTodos=async()=>{
        try{
            const res=await axios.get("http://localhost:7000/api/v1/todo",
                {
                    headers:{ Authorization:`Bearer ${token}`}
                }
            )
            setTodos(res.data.todo)
            console.log("from fetchdatas",res.data)
        }catch(err:unknown){
            alert(`not an authorized user plaese log again${err}`)
            navigate("/login")
        }
    }
        const addTodo=async(e:any)=>{
            e.preventDefault()
            try {
             await axios.post("http://localhost:7000/api/v1/todo",{
                taskname,status:"pending"
             },{headers:{Authorization:`Bearer ${token}`}})
                setTaskname("")
        fetchTodos();
            }
     catch(err:any){
        alert(err)
        console.log()
     }
    }

    const deleteTodo=async(id:string)=>{
        try{
            await axios.delete(`http://localhost:7000/api/v1/todo/${id}`,{
                headers:{Authorization:`Bearer ${token}`},
            })
            fetchTodos()
        } catch(err:any){
            alert(err)
        }
    }

    useEffect(()=>{
        fetchTodos()
    },[])
   return (
     <div className="todo-container">
       <div className="todo-header">
         <h1>My Todos</h1>
         <button
           className="logout-btn"
           onClick={() => {
             localStorage.removeItem("token");
             navigate("/login");
           }}
         >
           Logout
         </button>
       </div>

       <form onSubmit={addTodo}>
         <input
           type="text"
           placeholder="Add task"
           value={taskname}
           onChange={(e) => setTaskname(e.target.value)}
         />
         <button>Add</button>
       </form>

       <ul>
         {todos.map((todo) => (
           <li key={todo._id}>
             <span>{todo.taskname}</span>
             <button onClick={() => deleteTodo(todo._id)}>Delete</button>
           </li>
         ))}
       </ul>
     </div>
   );

   
}