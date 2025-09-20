let boxes = document.querySelectorAll(".box");
let newBtn = document.querySelector(".newBtn");
let rstBtn = document.querySelector(".rstBtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "black";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#b0413e";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();
        if (count === 9 && !isWinner) {
            gameTied();
        }
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1value = boxes[pattern[0]].innerText;
        let pos2value = boxes[pattern[1]].innerText;
        let pos3value = boxes[pattern[2]].innerText;

        if (pos1value != "" && pos2value != "" && pos3value != "") {
            if (pos1value === pos2value && pos2value === pos3value) {
                showWinner(pos1value);
                disableBoxes();
            }
        }
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations the winner is player "${winner}".`;
    msgContainer.classList.remove("hide");
    rstBtn.classList.add("hide");
}

const gameTied = () => {
    msg.innerText = `Oops ! the game is tied.`;
    msgContainer.classList.remove("hide");
    rstBtn.classList.add("hide");
}

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        rstBtn.classList.remove("hide");
    }
}

const restartGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

newBtn.addEventListener("click", restartGame);
rstBtn.addEventListener("click", restartGame);