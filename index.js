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
function update() {

    let n = demands.length;

    document.getElementById('count').textContent = n + ' / 8';

    document.getElementById('fill').style.width = n / 8 * 100 + '%';

    let stage = '01 — A quiet beginning';

    let message = 'Your attention is yours. Touch a demand below and see what happens.';

    let mood = 'calm';

    // Conditional statements determine which of the five stages is displayed.

    if (finished) {

        stage = '05 — Space reclaimed';

        message = 'You made room for quiet. Attention is something you can choose to protect.';

        mood = 'quiet';

    } else if (recovering) {

        stage = '04 — Taking it back';

        message = 'Every demand you release makes a little more room for yourself.';

        mood = 'reclaim';

    } else if (n >= 5) {

        stage = '03 — Too much at once';

        message = 'The demands are taking over. Click a coloured circle to remove it.';

        mood = 'overload';

     } else if (n > 0) {

        stage = '02 — The pull';

        message = 'One thing becomes another. Keep adding demands or choose to let one go.';

        mood = 'busy';

    }


    // Changes the body class, heading and message to match the current stage.
    document.body.className = mood;

    document.getElementById('stage').textContent = stage;

    document.getElementById('message').textContent = message;

    // Displays all active demands using a loop through the array.
    let history = '';

    for (let i = 0; i < n; i++) {

        history += demands[i];

        if (i < n - 1) {
            history += ' / ';
        }

    }

    if (n === 0) {
        history = 'Nothing competing for your attention.';
    }

    document.getElementById('history').textContent = history;

    // Prevents users from adding more than eight demands.
    for (let i = 0; i < buttons.length; i++) {

        buttons[i].disabled = n >= 8 || finished;

    }

    document.getElementById('release').disabled = n === 0;

    document.getElementById('pause').disabled = n === 0;

    if (finished) {

        document.getElementById('hint').textContent =
            'Start over to explore a different sequence.';

    } else {

        document.getElementById('hint').textContent =
            'Add demands below the artwork. Tap a coloured circle to release it.';

    }

    draw();

}


// Adds a demand to the arrays and gives it a random position and colour.
function addDemand(e) {

    if (demands.length >= 8 || finished) {
        return;
    }

    recovering = false;

    demands.push(e.target.textContent);

    positionsX.push(105 + Math.random() * 430);

    positionsY.push(95 + Math.random() * 170);

    demandColors.push(
        colors[Math.floor(Math.random() * colors.length)]
    );

    update();

}


// Uses the same event listener for all four demand buttons.
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener('click', addDemand);

}


// Removes the selected demand and its corresponding visual properties.
function removeDemand(index) {

    demands.splice(index, 1);

    positionsX.splice(index, 1);

    positionsY.splice(index, 1);

    demandColors.splice(index, 1);

    recovering = true;

    if (demands.length === 0) {

        finished = true;

    }

    update();

}


// Converts the user's click into canvas coordinates, even on smaller screens.
canvas.addEventListener('click', function(e) {

    const rect = canvas.getBoundingClientRect();

    const x = (e.clientX - rect.left) * canvas.width / rect.width;

    const y = (e.clientY - rect.top) * canvas.height / rect.height;


// Checks if the user clicked inside a circle, starting with the topmost one.
    for (let i = demands.length - 1; i >= 0; i--) {

        let dx = x - positionsX[i];

        let dy = y - positionsY[i];

        let radius = 36 + i * 7;

        if (dx * dx + dy * dy <= radius * radius) {

            removeDemand(i);

            break;

        }

    }

});


// Removes the most recently added demand.
document.getElementById('release').addEventListener('click', function() {

    if (demands.length > 0) {

        removeDemand(demands.length - 1);

    }

});

// Empties all four arrays to clear the canvas.
function clearDemands() {

    demands = [];

    positionsX = [];

    positionsY = [];

    demandColors = [];

}


// Allows the user to remove all distractions at once.
document.getElementById('pause').addEventListener('click', function() {

    clearDemands();

    finished = true;

    update();

});


// Resets the experience back to its original state.
document.getElementById('restart').addEventListener('click', function() {

    clearDemands();

    recovering = false;

    finished = false;

    update();

});


// Displays the initial interface when the website loads.
update();