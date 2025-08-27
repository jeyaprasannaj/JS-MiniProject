
function rollDice(){
    const value=document.getElementById("input").value;
    const resultDices=document.getElementById("resultDices");
    const resultImg=document.getElementById("resultImg");
    const numofDices=[];
    const numofImg=[];
    for(let i=1;i<=value;i++){
        let rand=Math.floor(Math.random()*6)+1;
        numofDices.push(rand);
        numofImg.push(`<img src="dice/${rand}.png" alt="${rand}.photo">`);
    }
    resultDices.textContent=`The dices : ${numofDices}`;
    resultImg.innerHTML=numofImg.join(' ');
}