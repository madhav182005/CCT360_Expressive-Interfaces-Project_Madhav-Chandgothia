//Finds the canvas and its context, as well as the buttons that represent each demand and references it in the canvas variable. 
// The colours array stores the colour of each demand, which is used to draw the demands on the canvas.
const canvas = document.getElementById('art');

// The 2D context is used to draw on the canvas and is stored in ctx, which is used throughout the code to draw the demands and shape/text/images on the canvas.
const ctx = canvas.getContext('2d');

const buttons = document.getElementsByClassName('demand');

const colors = ['#ce7945', '#b54d52', '#d9a441', '#766486'];


// Arrays store each demand along with its position and colour on the canvas.
let demands = [];
let positionsX = [];
let positionsY = [];
let demandColors = [];

let recovering = false;
let finished = false;

// Redraws the canvas whenever the user's attention changes.
function draw() {

    ctx.fillStyle = '#203c35';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#668277';

    // The loop draws five rings around the centre of the canvas.
    for (let i = 0; i < 5; i++) {

        ctx.beginPath();
        ctx.arc(320, 180, 35 + i * 27, 0, Math.PI * 2);
        ctx.stroke();

    }

    // The centre circle represents the user's personal attention.
    ctx.fillStyle = '#f1ead8';
    ctx.beginPath();
    ctx.arc(320, 180, 27, 0, Math.PI * 2);
    ctx.fill();

    // Draws each demand as a circle, increasing its size as more demands are added.
    for (let i = 0; i < demands.length; i++) {

        ctx.fillStyle = demandColors[i];
        ctx.beginPath();

        ctx.arc(
            positionsX[i],
            positionsY[i],
            36 + i * 7,
            0,
            Math.PI * 2
        );

    ctx.fill();

    }

}


// Updates the interface depending on the number of active demands.
