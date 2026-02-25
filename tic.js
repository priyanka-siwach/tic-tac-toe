let turn = "X"
function winner() {
    let b1 = document.getElementById("box1").textContent;
    let b2 = document.getElementById("box2").textContent
    let b3 = document.getElementById("box3").textContent
    let b4 = document.getElementById("box4").textContent
    let b5 = document.getElementById("box5").textContent
    let b6 = document.getElementById("box6").textContent
    let b7 = document.getElementById("box7").textContent
    let b8 = document.getElementById("box8").textContent
    let b9 = document.getElementById("box9").textContent
    let next_div = document.getElementById("winnerpart")
    
    if (b1 !== "" && b1 === b2 && b2 === b3) {
        document.getElementById("box1").style.backgroundColor = "#89f30e";
        document.getElementById("box2").style.backgroundColor = "#89f30e";
        document.getElementById("box3").style.backgroundColor = "#89f30e";
        let winner = document.getElementById("box1").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b4 !== "" && b4 === b5 && b5 === b6) {
        document.getElementById("box4").style.backgroundColor = "#89f30e"
        document.getElementById("box5").style.backgroundColor = "#89f30e"
        document.getElementById("box6").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box4").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b7 !== "" && b7 === b8 && b8 === b9) {
        document.getElementById("box7").style.backgroundColor = "#89f30e"
        document.getElementById("box8").style.backgroundColor = "#89f30e"
        document.getElementById("box9").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box7").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b1 !== "" && b1 === b4 && b4 === b7) {
        document.getElementById("box1").style.backgroundColor = "#89f30e"
        document.getElementById("box4").style.backgroundColor = "#89f30e"
        document.getElementById("box7").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box1").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b2 !== "" && b2 === b5 && b5 === b8) {
        document.getElementById("box2").style.backgroundColor = "#89f30e"
        document.getElementById("box5").style.backgroundColor = "#89f30e"
        document.getElementById("box8").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box2").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b3 !== "" && b3 === b6 && b6 === b9) {
        document.getElementById("box3").style.backgroundColor = "#89f30e"
        document.getElementById("box6").style.backgroundColor = "#89f30e"
        document.getElementById("box9").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box3").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b1 !== "" && b1 === b5 && b5 === b9) {
        document.getElementById("box1").style.backgroundColor = "#89f30e"
        document.getElementById("box5").style.backgroundColor = "#89f30e"
        document.getElementById("box9").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box1").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b3 !== "" && b3 === b5 && b5 === b7) {
        document.getElementById("box3").style.backgroundColor = "#89f30e"
        document.getElementById("box5").style.backgroundColor = "#89f30e"
        document.getElementById("box7").style.backgroundColor = "#89f30e"
        let winner = document.getElementById("box3").innerHTML;
        console.log(winner);
        next_div.textContent = `${winner} winner`
        return true
    }
    else if (b1 !== "" && b2 !== "" && b3 !== "" && b4 !== "" && b5 !== "" && b6 !== "" && b7 !== "" && b8 !== "" && b9 !== "") {
        next_div.textContent = "match tie"

    }

    return false
}

for (let i = 1; i <= 9; i++) {
    let box = document.getElementById("box" + i);
    if (box) {
        box.addEventListener("click", () => {
            if (box.textContent === "" && !winner()) {
                box.textContent = turn
                turn = turn === "X" ? "O" : "X"
                winner()
            }
        })
    }
}

let resetbtn = document.getElementById("reset")
resetbtn.addEventListener("click", () => {
    for (let i = 1; i <= 9; i++) {
        let box = document.getElementById("box" + i);
        if (box) {
            box.textContent = ""
            box.style.backgroundColor = "";
        }
        document.getElementById("winnerpart").innerHTML = "";
        turn = "X"
    }
})



