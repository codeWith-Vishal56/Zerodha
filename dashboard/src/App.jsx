import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home";


function App() {

  return (
    <>
      <BrowserRouter basename="/dashboard">
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
