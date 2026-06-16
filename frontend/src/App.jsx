import { BrowserRouter, Routes, Route } from "react-router-dom";
import React,{Suspense} from "react";
import ProtectedRoute from "./components/ProtectedRoute";

const Home = React.lazy(()=>import("./pages/home"))
const Login = React.lazy(()=>import("./pages/login"))
const Register = React.lazy(()=>import("./pages/register"))
const Dashboard = React.lazy(()=>import("./pages/dashboard"))
const Tasks = React.lazy(()=>import("./pages/tasks"))
const Analytics = React.lazy(()=>import("./pages/analytics"))

function App(){

return(

<BrowserRouter>

<Suspense fallback={<p>Loading...</p>}>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>

<Route
path="/tasks"
element={
<ProtectedRoute>
<Tasks/>
</ProtectedRoute>
}
/>

<Route
path="/analytics"
element={
<ProtectedRoute>
<Analytics/>
</ProtectedRoute>
}
/>

</Routes>

</Suspense>

</BrowserRouter>

)

}

export default App