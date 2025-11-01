import axios from "axios";
import type { NavigateFunction } from "react-router-dom";

export const  createBoard = async (navigate:NavigateFunction) => {
  try {
    const res = await axios.get("http://localhost:3000/boards/canvas");
    const { roomID } = res.data;
    
    navigate(`/board/canvas/${roomID}`);
        navigate(0)
    return roomID;
 
  } catch (error) {
    console.error("failed to create board", error);
    throw error;
  }
};