import { Server } from "socket.io";
import uuid4 from "uuid4";
import { rooms } from "../routes/board.route.js";
export const socketServer = (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    });
    io.on("connection", (socket) => {
        console.log("user connected");
        socket.on("join_room", (roomID) => {
            console.log(`User ${socket.id} joining room ${roomID}`);
            if (!rooms[roomID]) {
                rooms[roomID] = [];
                console.log(`Created new room: ${roomID}`);
            }
            socket.join(roomID);
            socket.emit("init_shapes", rooms[roomID]);
            console.log(`Sent ${rooms[roomID].length} existing shapes to user ${socket.id}`);
        });
        socket.on("add_shape", (roomID, shape) => {
            console.log(`New shape added to room ${roomID}:`, shape);
            if (!rooms[roomID])
                rooms[roomID] = [];
            rooms[roomID].push(shape);
            io.to(roomID).emit("shape_added", shape);
            console.log(`Broadcasted shape to room ${roomID}`);
        });
        socket.on("clear_canvas", (roomID) => {
            console.log(`Canvas cleared for room ${roomID}`);
            rooms[roomID] = [];
            io.to(roomID).emit("canvas_cleared");
        });
        socket.on("disconnect", () => {
            console.log("user disconnected");
        });
    });
};
//# sourceMappingURL=socket.sever.js.map