import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Employees from "./pages/Employees";
import RegisterEmployee from "./pages/RegisterEmployee";
import EnterFaceRecognition from "./pages/EnterFaceRecognition";
import FaceExit from "./pages/FaceExit";

function App() {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/register" element={<RegisterEmployee />} />
        <Route path="/face" element={<EnterFaceRecognition />} />
        <Route path="/exit" element={<FaceExit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
