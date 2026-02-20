let divs = document.querySelectorAll('.parent-div div')
let turn = 0
let player1moves = []
let player2moves = []

let winningmoves =[
    [1, 2, 3],
    [1, 4, 7],
    [4, 5, 6],
    [7, 8, 9],
    [2, 5, 8],
    [3, 6, 4],
    [1, 5, 4],
    [3, 5, 7],
]
function checkWinner(moves) {
    //check if moves include in winning
    return winningmoves.some(win =>
        win.every(num => moves.includes(num))
    )
}

divs.forEach(d => {
    d.addEventListener('click', () => { // that when user clicks on a square it marks it as x
        if (turn == 0){
            d.innerText = 'x'
            turn = 1
            player1moves.push([...divs].indexOf(d)+1) // 1,2,3
            console.log(player1moves);
        } else {
            d.innerText = 'o'
            turn = 0
            player2moves.push([...divs].indexOf(d)+1)
            console.log(player2moves);
        }
    })
})
