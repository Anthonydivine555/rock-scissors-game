let score =JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
}
updateScore();

let setTime;

function updateScore(){
  document.querySelector('.record').innerHTML = `wins: ${score.wins}, losses:${score.losses}, ties:${score.ties}`
}

document.querySelectorAll('.game-play').forEach(button => {
  button.addEventListener('click', () => {
   const move = button.dataset.move;
   playermove(move);
  })
})

function computerPlay(){
  const choices = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function playermove(playerSelection){
  const computerSelection = computerPlay();
  let result = '';

  if (playerSelection === computerSelection) {
    result = 'It\'s a tie!';
    score.ties++;
  } else if (
    (playerSelection === 'rock' && computerSelection === 'scissors') ||
    (playerSelection === 'paper' && computerSelection === 'rock') ||
    (playerSelection === 'scissors' && computerSelection === 'paper')
  ) {
    result = 'You win!';
    score.wins++;
  } else {
    result = 'You lose!';
    score.losses++;
  }
  savescore();
  document.querySelector('.result-container').innerHTML = result;
  document.querySelector('.result-statement').innerHTML = `you chose <img src="image/${playerSelection}-emoji.png" alt=""> - computer chose <img src="image/${computerSelection}-emoji.png" alt="">`;
  updateScore();
  clearTimeout(setTime);
  setTime = setTimeout(() => {
    document.querySelector('.result-container').innerHTML = '';
    document.querySelector('.result-statement').innerHTML = '';
  }, (5000));
}

function savescore(){
  localStorage.setItem('score', JSON.stringify(score));
}

function resetScore(){
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScore();
  document.querySelector('.result-container').innerHTML = '';
  document.querySelector('.result-statement').innerHTML = '';
}