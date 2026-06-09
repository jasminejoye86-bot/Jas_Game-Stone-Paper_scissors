let initialUserScore = 0;
let initialcompScore = 0;
let btn = document.querySelectorAll(".btn");
let userScore = document.querySelector(".user-score");
let compScore = document.querySelector(".comp-score");
let Winbtn = document.querySelector(".win-btn");
const compgen = () => {
    const item = ["stone", "paper", "scissors"];
    const compChoice = Math.floor(Math.random() * 3);
    return item[compChoice];
}
const drawGame = () => {
    Winbtn.innerText = "this was a draw";
    console.log("this was a draw");

}
const showWin = (userWin) => {

    if (userWin) {
        initialUserScore++;
        userScore.innerText = initialUserScore;
        Winbtn.innerText = "you win!";
        console.log("you won the match");
    } else {
        initialcompScore++;
        compScore.innerText = initialcompScore;
        Winbtn.innerText = "you lost";
        console.log("you lose this match round");
    }
}
const collectBothId = (userId) => {

    const user = userId;
    console.log(userId);
    const comp = compgen();
    console.log(comp);
    if (user === comp) {
        drawGame();
    } else {
        let userWin = true;
        if (user === "stone") {
            userWin = comp === "paper" ? false : true;
        }
        else if (user === "paper") {
            userWin = comp === "stone" ? true : false;
        }
        else {
            userWin = comp === "paper" ? true : false;
        }
        showWin(userWin);

    }


}
btn.forEach((button) => {
    button.addEventListener("click", () => {
        const userId = button.getAttribute("id");
        collectBothId(userId);
    });
});