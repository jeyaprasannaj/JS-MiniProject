const choices=["rock","paper","scissors"];
const playerDisplay=document.getElementById("playerDisplay");
const computerdisplay=document.getElementById("computerDisplay");
const result=document.getElementById("result");
const playerScore=document.getElementById("ps");
const computerScore=document.getElementById("cs");
let ps=0;
    let cs=0;
function playGame(choice){
    playerDisplay.textContent=`PLAYER: ${choice}`;
    let rand=choices[(Math.floor(Math.random()*3))];
    computerdisplay.textContent=`COMPUTER: ${rand}`;
    
    if(rand==choice){
        result.textContent="IT'S A TIE!";
        result.style.color="grey";
    }
    else if(rand=="rock"){
        switch(choice){
            case "scissors":
                result.textContent="PLAYER LOSES";
                cs+=1;
                result.style.color="red";
                break;
            case "paper":
                result.textContent="PLAYER WIN";
                ps+=1;
                result.style.color="lightgreen";
                break;
        }
    }
    else if(rand=="paper"){
        switch(choice){
            case "rock":
                result.textContent="PLAYER LOSES";
                cs+=1;
                result.style.color="red";
                break;
            case "scissors":
                result.textContent="PLAYER WIN";
                ps+=1;
                result.style.color="lightgreen";
                break;
        }
    }
    else if(rand=="scissors"){
        switch(choice){
            case "paper":
                result.textContent="PLAYER LOSES";
                cs+=1;
                result.style.color="red";
                break;
            case "rock":
                result.textContent="PLAYER WIN";
                ps+=1;
                result.style.color="lightgreen";
                break;
        }
    }
    playerScore.textContent=ps;
    computerScore.textContent=cs;
}
