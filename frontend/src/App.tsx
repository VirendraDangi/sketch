import Landing from "./component/Landing"
import CanvasComponent from "./component/CanvasComponent"
import { Route, Routes } from "react-router-dom"


const App = () => {
  return (
   <Routes>
    <Route path="/board/canvas/:roomID" element={<CanvasComponent/>} />
     <Route path="/" element={<Landing/>}/>
   </Routes>
  )
}

export default App
