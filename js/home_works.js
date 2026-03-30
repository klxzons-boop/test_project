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