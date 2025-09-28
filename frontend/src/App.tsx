
import './App.css'
import { Route, Routes } from 'react-router'
import Register from './features/auth/register'
import {Toaster} from "react-hot-toast"
import Login from './features/auth/login'
import AuthValidator from './authValidator'
import Dashboard from './features/users/dashboard'
function App() {
  AuthValidator()
  return (
<>

<Toaster/>
<Routes>
<Route path='/auth/register' element={<Register/>}  />
<Route path="/auth/login" element={<Login/>}/>
<Route path='/user/dashboard' element={<Dashboard/>}/>
</Routes>

</>
  )
}

export default App
