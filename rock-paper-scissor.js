let score = {
  wins: 0,
  losts: 0,
  ties: 0
}

score = JSON.parse(localStorage.getItem('score')) || {
  wins:0,
  losts: 0,
  ties:0
};



function resultShow(myMove) {

let gameShow = document.querySelector('.game-show');
let resultScreen = document.querySelector('.result');

let computerMove = Math.random();
 
 if (computerMove <= 0.33 && computerMove >= 0) {
  computerMove = '👊';
 }
 else if (computerMove > 0.33 && computerMove <= 0.66){
  computerMove ='🖐';
 }
 else{
  computerMove = '✌';
}



localStorage.setItem('score', JSON.stringify(score));

  let result = ``;
  if (myMove === 'Rock') {
   myMove = '👊'; 
  if (computerMove === '👊') {
   result = `Match tied.`;
  }
  else if (computerMove === '🖐'){
    result = `You lose.`;
  }
  else if (computerMove === '✌'){
   result = `You won.`;
  }
}

if (myMove === 'Paper') {
    myMove = '🖐';
  if (computerMove === '👊') {
   result = `You won.`;
  }
  else if (computerMove === '🖐'){
    result = `Match tied.`;
  }
  else if (computerMove === '✌'){
   result = `You lose.`;
  }
}

 if (myMove === 'Scissor') {
    myMove = '✌';
  if (computerMove === '👊') {
   result = `You lose.`;
  }
  else if (computerMove === '🖐'){
    result = `You won.`;
  }
  else if (computerMove === '✌'){
   result = `Match tied.`;
  }
}


if (result === `You won.`) {
  score.wins++
}
else if (result === `You lose.`) {
  score.losts++
}
else if (result === `Match tied.`) {
  score.ties++
}



 gameShow.innerHTML = `<p>Your move ${myMove}</p><p>${computerMove} Computer's move </p>`
 resultScreen.innerHTML = `<p>${result}</p>`

 setTimeout(() => {
alert(`Scores:
wins: ${score.wins}, losts: ${score.losts}, ties: ${score.ties}`);
}, 1000);
}



function reset() {
  score = {
    wins:0,
    losts:0,
    ties:0
  }
}



