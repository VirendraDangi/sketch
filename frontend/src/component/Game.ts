import type { Socket } from "socket.io-client";
import type { tool } from "./CanvasComponent";

type shape =
  | {
      type: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: "circle";
      centerX: number;
      centerY: number;
      radius: number;
    }
  | {
      type: "pencil";
      points: { x: number; y: number }[];
    }
  | {
      type: "line";
      startX: number;
      startY: number;
      endX: number;
      endY: number;
    }
  | {
      type: "arrow";
      startX: number;
      startY: number;
      endX: number;
      endY: number;
      headLength : number ;
      angle : number
    } | {
      type : "text" ;
      x : number ; 
      y : number ;
      value : string ;
      fontSize ? : number ;
      color ?: string ;
    }

export class Game {
  private canvas: HTMLCanvasElement;
  private socket: Socket
  private roomID:string
  private ctx: CanvasRenderingContext2D;
  private existingshape: shape[];
  private clicked: boolean;
  private startX = 0;
  private startY = 0;
  private selectedTool: tool = "circle";
  private viewPort = {
    x: 0,
    y: 0,
    scale: 1,
  };

  constructor(canvas: HTMLCanvasElement,socket:Socket,roomID:string) {
    this.canvas = canvas;
    this.socket = socket
    this.roomID = roomID
    this.ctx = canvas.getContext("2d")!;
    this.existingshape = [];
    this.clicked = false;
    
    this.initMouseHandler();
    this.clearCanvas();
    
    this.socket.emit("join_room", roomID);
    
    // Fixed: Match the server event name "init_shapes"
    this.socket.on("init_shapes", (shapes: shape[]) => {
      console.log("Received initial shapes:", shapes);
      this.existingshape = shapes;
      this.render();
    });

    // Fixed: Added missing event listener for new shapes
    this.socket.on("shape_added", (shape: shape) => {
      console.log("New shape added:", shape);
      this.existingshape.push(shape);
      this.render();
    });

    this.socket.on("canvas_cleared", () => {
      this.existingshape = [];
      this.render();
    });
  }

  setTool(tool: "circle" | "rect" | "pencil" | "line" | "arrow" | "text") {
    this.selectedTool = tool;
  }

  addShape(shape: shape) {
    this.existingshape.push(shape);
    this.socket.emit("add_shape", this.roomID, shape);
  }

  private toWorldCoords(x: number, y: number) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = x - rect.left;
    const clientY = y - rect.top;
    
    return {
      x: (clientX - this.viewPort.x) / this.viewPort.scale,
      y: (clientY - this.viewPort.y) / this.viewPort.scale,
    };
  }

  updatePanning = (e: MouseEvent) => {
    const localX = e.clientX;
    const localY = e.clientY;

    this.viewPort.x += localX - this.startX;
    this.viewPort.y += localY - this.startY;

    this.startX = localX;
    this.startY = localY;
  };

  updateZomming = (e: WheelEvent) => {
    e.preventDefault();

    const previouScale = this.viewPort.scale;
    let newScale = previouScale + e.deltaY * -0.001;
    newScale = Math.min(Math.max(newScale, 0.1), 3);

    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;   

    if (newScale === previouScale) return;

    const worldX = (mouseX - this.viewPort.x) / previouScale;
    const worldY = (mouseY - this.viewPort.y) / previouScale;

    this.viewPort.x = mouseX - worldX * newScale;
    this.viewPort.y = mouseY - worldY * newScale;
    this.viewPort.scale = newScale;
  };

  render = () => {
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.clearCanvas();
    this.ctx.setTransform(
      this.viewPort.scale,
      0,
      0,
      this.viewPort.scale,
      this.viewPort.x,
      this.viewPort.y
    );

    this.existingshape.map((shape) => {
      this.ctx.strokeStyle = "rgba(255,255,255,1)";
      this.ctx.lineWidth = 2;
      
      if (shape.type === "rect") {
        this.ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
      } 
      else if (shape.type === "circle") {
        this.ctx.beginPath();
        this.ctx.arc(shape.centerX, shape.centerY, shape.radius, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.closePath();
      } 
      else if (shape.type === "line") {
        this.ctx.beginPath();
        this.ctx.moveTo(shape.startX, shape.startY);
        this.ctx.lineTo(shape.endX, shape.endY);
        this.ctx.stroke();
      }
      else if (shape.type === "pencil") {
        this.ctx.beginPath();
        shape.points.forEach((p, i) => {
          if (i === 0) this.ctx.moveTo(p.x, p.y);
          else this.ctx.lineTo(p.x, p.y);
        });
        this.ctx.stroke();
      }
      else if(shape.type === "arrow"){
        this.ctx.beginPath();
        this.ctx.moveTo(shape.startX, shape.startY);
        this.ctx.lineTo(shape.endX, shape.endY);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(
          shape.endX - shape.headLength * Math.cos(shape.angle - Math.PI / 6),
          shape.endY - shape.headLength * Math.sin(shape.angle - Math.PI / 6)
        );
        this.ctx.lineTo(shape.endX, shape.endY);
        this.ctx.lineTo(
          shape.endX - shape.headLength * Math.cos(shape.angle + Math.PI / 6),
          shape.endY - shape.headLength * Math.sin(shape.angle + Math.PI / 6)
        );
        this.ctx.stroke();
      }
      else if(shape.type === "text"){
        this.ctx.fillStyle = shape.color || "white";
        const size = shape.fontSize || 40;
        this.ctx.font = `${size}px Arial`;
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(shape.value, shape.x, shape.y);
      }
    });


  };

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  initMouseHandler() {
    this.canvas.addEventListener("mousedown", (e) => {
      if (e.button === 2) {
        this.clicked = true;
        this.startX = e.clientX;
        this.startY = e.clientY;

        const moveHandler = (ev: MouseEvent) => {
          this.updatePanning(ev);
          this.render();
        };

        const upHandler = () => {
          this.clicked = false;
          window.removeEventListener("mousemove", moveHandler);
          window.removeEventListener("mouseup", upHandler);
        };

        window.addEventListener("mousemove", moveHandler);
        window.addEventListener("mouseup", upHandler);
        return;
      }

      this.clicked = true;
      const { x, y } = this.toWorldCoords(e.clientX, e.clientY);
      this.startX = x;
      this.startY = y;

      if (this.selectedTool === "pencil") {
        const newShape: shape = {
          type: "pencil",
          points: [{ x, y }],
        };
        this.existingshape.push(newShape);
      }
    });

    this.canvas.addEventListener("mouseup", (e) => {
      if (e.button === 2) return;
      this.clicked = false;

      const { x, y } = this.toWorldCoords(e.clientX, e.clientY);
      const height = y - this.startY;
      const width = x - this.startX;

      let shape: shape | null = null;

      if (this.selectedTool === "rect") {
        shape = {
          type: "rect",
          x: this.startX,
          y: this.startY,
          width,
          height,
        };
      }
      else if (this.selectedTool === "circle") {
        const centerX = this.startX + width / 2;
        const centerY = this.startY + height / 2;
        const radius = Math.sqrt(width * width + height * height) / 2;
        shape = { type: "circle", centerX, centerY, radius };
      } 
      else if (this.selectedTool === "line") {
        shape = {
          type: "line",
          startX: this.startX,
          startY: this.startY,
          endX: x, // Fixed: Use world coordinates
          endY: y, // Fixed: Use world coordinates
        };
      }
      else if (this.selectedTool === "arrow") {
        shape = {
          type: "arrow",
          startX: this.startX,
          startY: this.startY,
          endX: x, // Fixed: Use world coordinates
          endY: y, // Fixed: Use world coordinates
          headLength: 40,
          angle: Math.atan2(y - this.startY, x - this.startX)
        };
      }
      else if(this.selectedTool === "text"){
        const text = prompt("Enter text") || "";
        if(text.trim() !== ""){
          shape = {
            type: "text",
            x,
            y,
            value: text,
            fontSize: 40
          };
        }
      }
      else if (this.selectedTool === "pencil") {
        // For pencil, emit the last shape that was being drawn
        const lastShape = this.existingshape[this.existingshape.length - 1];
        if (lastShape && lastShape.type === "pencil") {
          this.socket.emit("add_shape", this.roomID, lastShape);
        }
        this.render();
        return;
      }

      if (shape) {
        // Don't add to local array here, let the socket event handle it
        this.socket.emit("add_shape", this.roomID, shape);
      }
      this.render();
    });

    this.canvas.addEventListener("wheel", (e) => {
      this.updateZomming(e);
      this.render();
    });

    this.canvas.addEventListener("mousemove", (e) => {
      if (!this.clicked || e.button === 2) return;

      const { x, y } = this.toWorldCoords(e.clientX, e.clientY);
      const height = y - this.startY;
      const width = x - this.startX;

      this.render();
      this.ctx.strokeStyle = "white";

      if (this.selectedTool === "rect") {
        this.ctx.strokeRect(this.startX, this.startY, width, height);
      } 
      else if (this.selectedTool === "circle") {
        const centerX = this.startX + width / 2;
        const centerY = this.startY + height / 2;
        const radius = Math.sqrt(width * width + height * height) / 2;
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        this.ctx.stroke();
      }
      else if (this.selectedTool === "pencil") {
        const current = this.existingshape[this.existingshape.length - 1];
        if (current && current.type === "pencil") {
          current.points.push({ x, y });
        }
      }
      else if (this.selectedTool === "line") {
        this.ctx.beginPath();
        this.ctx.moveTo(this.startX, this.startY);
        this.ctx.lineTo(x, y); // Fixed: Use world coordinates
        this.ctx.stroke();
      }
      else if (this.selectedTool === "arrow") {
        const headLength = 40;
        const dx = x - this.startX;
        const dy = y - this.startY;
        const angle = Math.atan2(dy, dx);

        this.ctx.beginPath();
        this.ctx.moveTo(this.startX, this.startY);
        this.ctx.lineTo(x, y); // Fixed: Use world coordinates
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(
          x - headLength * Math.cos(angle - Math.PI / 6),
          y - headLength * Math.sin(angle - Math.PI / 6)
        );
        this.ctx.lineTo(x, y);
        this.ctx.lineTo(
          x - headLength * Math.cos(angle + Math.PI / 6),
          y - headLength * Math.sin(angle + Math.PI / 6)
        );
        this.ctx.stroke();
      }
    });
  }
}