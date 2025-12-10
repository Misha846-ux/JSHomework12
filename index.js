const canvas = document.getElementById("myCanvas");
const color = document.getElementById("colorPicker");
const lineWidth = document.getElementById("lineWidth");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight - document.querySelector('.toolbar').offsetHeight;

class Point{
    constructor(x, y){
        this.x = x;
        this.y = y;
    }
}



let storage = [];
let coords = [];


let LeftMousDown = false;
let Locker = false;
let brushSize = 50;


ctx.lineWidth = 10;
ctx.fillStyle = "yellow";
{
    // ctx.fillRect(0,0,50,50);
// ctx.beginPath();
// ctx.moveTo(0,0);
// ctx.lineTo(100,100);
// ctx.lineWidth = 5;
// ctx.closePath();
// ctx.stroke();

// ctx.beginPath();
// ctx.lineWidth = 1;
// ctx.arc(350,50,50,0, Math.PI, true);
// ctx.fill();
// ctx.arc(350,50,50,0, Math.PI, false);
// ctx.stroke();
// ctx.closePath();

// ctx.beginPath()
// ctx.font = "30px blue";
// ctx.fill();
// //ctx.strokeStyle = ""
// ctx.strokeText("Hello", 100, 100)

}

function clear(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


document.addEventListener("keydown", (event) =>{
    if(event.key === "Delete"){
        coords = [];
        clear();
    }
    else if(event.key === "s"){
        alert("Saved");
        storage = coords;
    }
    else if(event.key === "r"){
        alert("Loade start");
        Locker = true;
        let index = 0;
        const reloader = setInterval(() => {
            if(index >= storage.length-1){
                ctx.closePath();
                Locker = false;
                clearInterval(reloader);
            }
            else{
                if(storage[index].x == "start"){
                    ctx.beginPath();
                    ctx.moveTo(storage[index].x, storage[index].y);
                    index++;
                }
                else if(storage[index].x == "finish"){
                    ctx.closePath();
                    index++;
                }
                else{
                    ctx.lineTo(storage[index].x, storage[index].y);
                    ctx.stroke();
                    index++;
                }
                
            }
        }, 50);
    }
});

canvas.addEventListener('contextmenu', function(event) {
  event.preventDefault(); 
});

canvas.addEventListener("mousedown", (event) => {
    if(event.button == 0 && !Locker){
        LeftMousDown = true;
        ctx.beginPath();
        ctx.strokeStyle = color.value;
        ctx.lineWidth = lineWidth.value;
        ctx.moveTo(event.clientX, event.clientY - canvas.offsetTop);
        coords.push(new Point("start", "start"));
        coords.push(new Point(event.clientX, event.clientY - canvas.offsetTop));
        
    }
    
})

canvas.addEventListener("mousemove", (event) => {
    if(LeftMousDown && !Locker){
        coords.push(new Point(event.clientX, event.clientY - canvas.offsetTop));
        ctx.lineTo(event.clientX, event.clientY - canvas.offsetTop);
        ctx.stroke();
    }
})

canvas.addEventListener("mouseup", (event) => {
    if(event.button == 0 && !Locker){
        LeftMousDown = false;
        coords.push(new Point("finish", "finish"));
        ctx.closePath();
    }
})


// setTimeout(() => {
//     clear();
// }, 3000)