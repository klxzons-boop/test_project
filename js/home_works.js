// ===== Проверка Gmail =====
const input = document.getElementById("gmail_input")
const button = document.getElementById("gmail_button")
const result = document.getElementById("gmail_result")

button.addEventListener("click", () => {
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/
    if(gmailRegex.test(input.value)){
        result.textContent = "✅ Valid Gmail"
    } else {
        result.textContent = "❌ Invalid Gmail"
    }
})

// ===== Движение блока =====
const block = document.querySelector(".child_block")
const parent = block.parentElement
let position = 0

function moveBlock() {
    const parentWidth = parent.offsetWidth
    const blockWidth = block.offsetWidth

    if(position + blockWidth < parentWidth){
        position++
        block.style.left = position + "px"
        setTimeout(moveBlock, 10)
    }
}

moveBlock()

const childBlock2 = document.querySelector(".child_block");

const parentSize = 500; 
const blockSize = 50;   

let posX = 0;
let posY = 0;
let direction = "right"; 

const moveBlockFull = () => {
    switch (direction) {
        case "right":
            if (posX < parentSize - blockSize) {
                posX++;
            } else {
                direction = "down";
            }
            break;
        case "down":
            if (posY < parentSize - blockSize) {
                posY++;
            } else {
                direction = "left";
            }
            break;
        case "left":
            if (posX > 0) {
                posX--;
            } else {
                direction = "up";
            }
            break;
        case "up":
            if (posY > 0) {
                posY--;
            } else {
                direction = "right";
            }
            break;
    }

    childBlock2.style.left = posX + "px";
    childBlock2.style.top = posY + "px";

    requestAnimationFrame(moveBlockFull);
};

moveBlockFull();

// ===== Секундомер =====
const seconds = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let count = 0;
let interval = null;

startBtn.addEventListener("click", () => {
    if (interval !== null) return;

    interval = setInterval(() => {
        count++;
        seconds.textContent = count;
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    count = 0;
    seconds.textContent = count;
});