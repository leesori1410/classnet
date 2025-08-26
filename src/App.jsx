import { BrowserRouter, Route, Routes } from "react-router-dom"
import { MyClass } from "./pages/MyClass"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MyClass />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
