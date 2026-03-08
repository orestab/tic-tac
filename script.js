let btn = document.querySelectorAll(".card");
let main = document.getElementById("main");
let final = document.getElementById("final");
let h3 = document.getElementById("h3");
let resetButton = document.getElementById("reset-button");
let ox = 1; 
let win = [
    0, 0, 0,
    0, 0, 0,
    0, 0, 0,
]
const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
];

function checkWinner() {
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (win[a] !== 0 && win[a] === win[b] && win[a] === win[c]) {
            condition1 = true;
            return win[a];
        }
    }
    return null;
}
let condition1 = false;

function isWin() {
    const winner = checkWinner();
    if (winner === 1) {
        a = "o"
    } else {
        a = "x"
    }
    if (condition1 === true) {
        main.classList.remove("main")
        final.classList.remove("final2")
        final.classList.add("final")
        main.classList.add("main2")
        h3.innerHTML = "переміг" + " " + a
        alert("гра закінчена")
    }
}

function click() {
    btn.forEach((item, index) => {
        item.addEventListener(("click"), () => {
            if (win[index] !== 0 || condition1) return;
            const img = item.querySelector("img");
            img.style.width = "120px";
            img.style.height = "120px";
            if (ox === 1) {
                img.src = "./img/o.png";
                win[index] = 1;
                ox = 2;
            } else {
                img.src = "./img/x.png";
                win[index] = 2;
                ox = 1;
            }
            isWin()
        })
    })
}

resetButton.addEventListener(("click"), () => {
    main.classList.remove("main2")
    main.classList.add("main")
    final.classList.add("final2")
    win = [
    0, 0, 0,
    0, 0, 0,
    0, 0, 0,
    ]
    ox = 1;
    condition1 = false; 
    btn.forEach((item) => {
        const img = item.querySelector("img");
        img.src = "";        
        img.style.width = "0"; 
        img.style.height = "0";
    });
})

click()
