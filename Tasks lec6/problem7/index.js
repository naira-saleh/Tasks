let winnerOfFight={
    round1: {
    me: 10,
    spouse: 5,
  },
  round2: {
    me: 5,
    spouse: 20,
  },
  round3: {
    me: 10,
    spouse: 10,
  }}
let myWins = 0
let spouseWins = 0
  for(let winner in winnerOfFight){
    let round = winnerOfFight[winner]
    if(round.me>round.spouse){
        myWins++
    }
    else if(round.spouse>round.me){
        spouseWins++
    }
  }
  if (myWins>spouseWins) {
  console.log("ME!")
} else if (spouseWins>myWins) {
  console.log("SPOUSE!")
} else {
  console.log("NOBODY!")
}