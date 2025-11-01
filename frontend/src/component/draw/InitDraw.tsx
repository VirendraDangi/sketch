 
 type shape = {
    type : "rect" ,
    x : number ,
    y : number ,
    width : number ,
    height : number
 } | {
    type : "circle" ,
    centerX : number ,
    centerY : number ,
    radius : number
 } | {

    type : "pencil" ,
    startX : number ,
    startY: number ,
    endX : number ,
    endY : number
 }




export function initDraw(canvas: HTMLCanvasElement) {


    const ctx = canvas.getContext("2d")

    const existingshape:shape[] = []

     

     if(!ctx){
        return
     }

    ctx.fillStyle = "rgba(0,0,0)"
    ctx?.fillRect(0, 0, canvas.width, canvas.height)

    let clicked = false;
    let startX = 0;
    let startY = 0;

    canvas.addEventListener("mousedown", (e) => {
        clicked = true
        startX = e.clientX
        startY = e.clientY
    })

    canvas.addEventListener("mouseup", (e) => {
        clicked = false
          const height = e.clientY - startY;
            const width = e.clientX - startX 
        

            console.log(existingshape);
            
            // @ts-ignore
            const selectedTool = window.selectedTool
             let shape : shape | null = null

           if(selectedTool==="rect"){

              shape = {
                type : "rect" ,
                x : startX ,
                y: startY ,
                height,
                width 
               }
       
            
        } else if(selectedTool==="circle"){

               const radius =  Math.max(width,height)/2 ;
               
                  shape={
                type : "circle" ,
                radius : radius ,
                centerX : startX+radius ,
                centerY : startY + radius
               }
              
        }
               
        if(!shape)return

         existingshape.push(shape)

    })

    canvas.addEventListener("mousemove", (e) => {
        if (clicked) {
            const height = e.clientY - startY;
            const width = e.clientX - startX
               clearCanvas(existingshape,canvas,ctx)
            ctx.strokeStyle = "rgba(255,255,255)"
             //@ts-ignore
             const selectedTool =  window.selectedTool
              if(selectedTool==="rect"){
            ctx?.strokeRect(startX, startY, width, height)
        } else if(selectedTool==="circle"){
            const radius = Math.max(width,height)/2 ;
            const centerX = startX+radius ;
            const centerY = startY+radius ;
            
            ctx.beginPath() 
            ctx.arc(centerX,centerY,radius,0,Math.PI*2) ;
            ctx.stroke() ;
            ctx.closePath()

        }
    
    }
    })

}

function clearCanvas(existingshape:shape[], canvas:HTMLCanvasElement, ctx:CanvasRenderingContext2D){
     ctx?.clearRect(0, 0, canvas.width, canvas.height); 
     ctx.fillStyle = "rgba(0,0,0)"
      ctx?.fillRect(0, 0, canvas.width, canvas.height)

     existingshape.map((shape)=>{
        if(shape.type === "rect"){
              ctx.strokeStyle = "rgba(255,255,255)"
            ctx?.strokeRect(shape.x, shape.y, shape.width, shape.height)

            
        }  else if(shape.type==="circle"){

            ctx.beginPath() 
            ctx.arc(shape.centerX,shape.centerY,shape.radius,0,Math.PI*2) ;
            ctx.stroke() ;
            ctx.closePath()

        }
     })
}


