import { useEffect, useRef, useState } from "react";
import { IconButton } from "./IconButton";
import { ALargeSmall, ArrowDownLeft, Circle, Minus, PencilIcon, RectangleHorizontalIcon,  } from "lucide-react";
import { Game } from "./Game";
import { io } from "socket.io-client";
import { useParams } from "react-router-dom";


export type tool = "circle" | "rect" | "pencil" | "line" | "arrow" | "text"
 
 
const socket = io("http://localhost:3000"); 


const CanvasComponent = () => {


  const canvasref = useRef<HTMLCanvasElement>(null)

  const [selctedTool, setselctedTool] = useState<tool>("pencil")
  const [gameLoop, setgameLoop] = useState<Game>()
 const { roomID } = useParams<{ roomID: string }>()






  useEffect(() => {

    gameLoop?.setTool(selctedTool)
    

  }, [selctedTool, gameLoop])


  useEffect(() => {

    if (canvasref.current && roomID) {

      const g = new Game(canvasref.current,socket,roomID)
      setgameLoop(g)

    }
    

  }, [canvasref,roomID])



return (
  <div>
    <canvas
    
      width={window.innerWidth}
      height={window.innerHeight}
      ref={canvasref}
      className="overflow-hidden fixed inset-0 canvas"
    />
    <TopBar selctedTool={selctedTool} setselctedTool={setselctedTool} />
  </div>
);

}

export default CanvasComponent;


function TopBar({ selctedTool, setselctedTool }: {
  selctedTool: tool,
  setselctedTool: (s: tool) => void

}) {
  return <div className="fixed top-3 left-1/2 transform -translate-x-1/2 z-10">
  <div className="flex space-x-2 sm:space-x-4 md:space-x-6 lg:space-x-8 bg-gray-900 backdrop-blur-sm rounded-2xl p-2 px-3 shadow-lg">
    <IconButton activated={selctedTool === "pencil"} icon={<PencilIcon />} onClick={() => { setselctedTool("pencil") }} />
    <IconButton activated={selctedTool === "rect"} icon={<RectangleHorizontalIcon />} onClick={() => { setselctedTool("rect") }} />
    <IconButton activated={selctedTool === "circle"} icon={<Circle />} onClick={() => { setselctedTool("circle") }} />
    <IconButton activated={selctedTool === "line"} icon={<Minus />} onClick={() => { setselctedTool("line") }} />
    <IconButton activated={selctedTool === "arrow"} icon={<ArrowDownLeft />} onClick={() => { setselctedTool("arrow") }} />
    <IconButton activated={selctedTool === "text"} icon={<ALargeSmall />} onClick={() => { setselctedTool("text") }} />
  </div>
</div>
}