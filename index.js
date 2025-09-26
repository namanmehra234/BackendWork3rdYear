// const express = require('express')
// const app = express()
// app.get ('/' , (req ))

// app.get("/which ",(req,res)=>{
//     let videoId= req.query.v;
//     res.send("id got it")

// })
// app.get ("/watch" , (req,res)=> {
//     let videoId= req.query.v;
//     let nId = req.query.n;
//     res.send("id got it "+ "videoId"+ "nId")
// })

// app.get ("/watch/:v", (req,res)=>{
//     console.log(req.paframs.v)
//     res.send("got it !!!!!")
//     })
//     app.listen(3000 ,function()
// {
//     console.log("server started")

// });
let colorInterval;
let isGenerating = false;

const box = document.getElementById('box');
const generateBtn = document.getElementById('generateBtn');
const stopBtn = document.getElementById('stopBtn');

// Function to generate random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to start color generation
function startColorGeneration() {
    if (isGenerating) return;
    
    isGenerating = true;
    generateBtn.disabled = true;
    stopBtn.disabled = false;
    
    // Change color immediately
    box.style.backgroundColor = getRandomColor();
    
    // Continue changing colors every 500ms
    colorInterval = setInterval(() => {
        box.style.backgroundColor = getRandomColor();
    }, 500);
}

// Function to stop color generation
function stopColorGeneration() {
    if (!isGenerating) return;
    
    isGenerating = false;
    generateBtn.disabled = false;
    stopBtn.disabled = true;
    
    // Clear the interval
    clearInterval(colorInterval);
}

// Event listeners
generateBtn.addEventListener('click', startColorGeneration);
stopBtn.addEventListener('click', stopColorGeneration);

// Optional: Stop with spacebar
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault();
        if (isGenerating) {
            stopColorGeneration();
        } else {
            startColorGeneration();
        }
    }
});

