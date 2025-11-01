import express from "express";
import { createServer } from "http";
import { socketServer } from "./socket/socket.sever.js";
import cors from "cors";
import boardRouter from "./routes/board.route.js";
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use("/boards", boardRouter);
const httpServer = createServer(app);
socketServer(httpServer);
httpServer.listen(3000, () => {
    console.log(" express server is running ");
});
//# sourceMappingURL=app.js.map