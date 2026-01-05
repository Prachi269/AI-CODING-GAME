import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Problems from "./pages/Problems";
import ProblemDetail from "./pages/ProblemDetail";
import ProblemOfTheDay from "./pages/ProblemOfTheDay";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
       
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />        
         <Route path="/problems/:id" element={<ProblemDetail />} />      
        <Route path="/potd" element={<ProblemOfTheDay />} />

        <Route path="/problems" element={<Problems />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
