import  express, { request, response }  from "express";
import uuid4 from "uuid4";

 const router = express.Router()

 export const rooms : Record<string, any[]> = {} ;


router.get("/canvas",(req,res)=>{
    const roomID = uuid4() ;
   rooms[roomID] = [] ;
   res.json({
    roomID , url : `/board/${roomID}`
   })
}) 



export default router
