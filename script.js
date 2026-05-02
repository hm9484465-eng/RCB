// define variables to track user and computer score
let userScore = 0
let computerScore = 0
const choices = document.getElementsByClassName('choice')
// console.log(choices)
for(let choice of choices){
    choice.addEventListener('click', function(){
        // console.log("user clicked something......")
        let userChoice = choice.getAttribute('id')
        // console.log(`user cliked: ${userChoice}`)
        playgame(userChoice)
    })   
}
function playgame(userChoice){
    // console.log(`user cliked: ${userChoice}`)
    const computerchoice =gencompchoice()//rock,paper,scissors,/
    // console.log(`computer choose: ${computerchoice}`)
    if(userChoice == computerchoice){
      draw()
    } else{
        // console.log("should will be win or lose")
        let userWin = true
        if(userChoice == "rock"){
           userWin =computerchoice == "scissor" ? true : false          
        } else if(userChoice == "paper"){     
           userWin =computerchoice == "rock" ? true : false          
        }else{userWin =computerchoice == "paper"? true : false}
        showWinner(userWin,computerchoice,userChoice)
    }         
}
function gencompchoice() {
    const option =['rock','paper','scissor']
    const randomIndex =Math.floor(Math.random()*3)//0,1,2
    return option[randomIndex]
}
function draw (){
    console.log("draw")
}
function showWinner(userWin , computerchoice, userChoice){
    if(userWin == true){
        console.log(`you Win: computer choice: ${computerchoice} | user choice: ${userChoice}`)
    }else{
        console.log(`you Lose:computer choice: ${computerchoice} | user choice: ${userChoice}`)
    }
    
}