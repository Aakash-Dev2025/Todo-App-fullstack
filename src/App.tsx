
import {BrowserRouter,Routes,Route} from "react-router-dom"

import Login from "./pages/Login/Login"

import Signup from "./pages/Signup/Signup";

import TodoPage from "./pages/TodoPage/TodoPage";



 const  App=()=>{
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/todos" element={<TodoPage/>}/>

    
    </Routes>
    
    </BrowserRouter>
  )
}

export default App