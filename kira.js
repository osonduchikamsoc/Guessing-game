const contianer = document.querySelector('.container');
const score = document.querySelector('.score');
let input = document.querySelector('.input');
const btn = document.querySelector('button')
const game = document.querySelector('.gamecount')

let win=0;
let gamecount=0; 
function playgame(){
 gamecount++;
  game.innerHTML=gamecount;
    let rand=Math.floor(Math.random()*5+1)
if (Number(input.value)===rand){
  win++
  score.innerHTML= win
  contianer.textContent="your guess is correct ✅";
}else{
    contianer.textContent="your guess is wrong ❌ .the correct number is " +  rand; 
}
  input.value='';   
}    











// let cont =document.querySelector('container');
// let score=document.querySelector('score');
// let ipt=document.querySelector('input')
// win =0;
// function playgame(){
//  if( Number(Input. value)===rand) {
//   win=0
//   let ran=Math.floor(Math,random()*30){
//       scoreinnerHTML=win
//       container .textContent="you are correct"
//   } else{
//      container .textContent="you are wrong"
//   } 
//  }  

// }