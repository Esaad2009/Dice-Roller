

let value=[];
function RollDice(){
    const button = document.getElementById("b");
const bar = document.getElementById("bar");
const diceImg = document.getElementById("diceImg");
let images=[];

let value=[];
    const nv = bar.value;
    let c = 0;
    for(let x=1;x<=nv;x++){
        c = Math.floor(Math.random()*6)+1;
        value.push(c);
        images.push(`<img src="${c}.png">`);
    }
    diceImg.innerHTML = images.join('');
    
    
}