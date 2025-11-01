import type { ReactNode } from "react";

export function IconButton({
    icon ,onClick , activated
}:{
    icon : ReactNode ,
    onClick : ()=> void ,
    activated :boolean
}){
       return <div className = {`cursor-pointer ${ activated ? "text-red-400" :"text-white"} rounded-full border p-2 bg-gray-900 hover:bg-gray-600`}
       onClick={onClick} >
        {icon}
       </div>
}