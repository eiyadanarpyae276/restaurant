
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Login,Signup,Home,Dashboard,Menu,Sale,Orders,Tables,User,Report,Setting,Help} from "./pages";



function App() {
  

  return (
    <>
      <Router>
        <Routes>
        <Route path="/login" element={<Login/>}/>
                  <Route path="/signup" element={<Signup/>}/>
                  <Route path="/" element={<Home/>}/>
                  <Route path="/dashboard" element={<Dashboard/>}/>
                  <Route path="/menu" element={<Menu/>}/>
                  <Route path="/sale" element={<Sale/>}/>
                  <Route path="/order" element={<Orders/>}/>
                  <Route path="/table" element={<Tables/>}/>
                  <Route path="/user" element={<User/>}/>
                  <Route path="/report" element={<Report/>}/>
                  <Route path="/setting" element={<Setting/>}/>
                  <Route path="/help" element={<Help/>}/>
          <Route path="*" element={<div>Not Found</div>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
