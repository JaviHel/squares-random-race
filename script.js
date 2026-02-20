                // DOM ELEMENTS
const gameContainer = document.getElementById('game-container');

const square = document.querySelector('.squares');


                // GAMEPLAY 512x384

// Initialized variables
let idsArray = [] // To cancel animation

// Object square
let SQUARE = {
    y:384,
    x:512,
    height:10,
    width:10,
}

// Square Creator
let bgClr = 174
let num = 1
let arrayPstn = 0
let howMany = 50; 
let squareWdth = 512/howMany
let sqreColor = 360/howMany

for (let i = 0; i < howMany; i++) {
    squareCreator()
}

function squareCreator() {
    
    let square = document.createElement('div')
    square.classList.add('squares',);
    gameContainer.append(square)

    square.innerText = `${num}`;num+=1;
    
    let squareWdthArray = []
    for (let i = 0; i < 512; i+=squareWdth) {
        squareWdthArray.push(i)
    }

    let colorPickerArray = []
    for (let i = 0; i < 360; i+=sqreColor) {
        colorPickerArray.push(i)
    }
    
    square.style.height = squareWdth + 'px'
    square.style.width = squareWdth + 'px'
    
    square.style.top = SQUARE.y - squareWdth + 'px'
    square.style.left = squareWdthArray[arrayPstn] + 'px';
    
    square.style.backgroundColor = `hsl(${colorPickerArray[arrayPstn]} 100% 50% / 1)`
    square.style.borderColor = `hsl(${colorPickerArray[arrayPstn]} 100% 40% / 1)`
    
    arrayPstn+=1
}


                // ANIMATION


function frames() {
            // Starts animation
    id = requestAnimationFrame(frames); idsArray.push(id);
    
            // SQUARE ANIMATION

    const squares = document.querySelectorAll('.squares');
    const winner = document.querySelector('.winner');
    const number = document.querySelector('.number');
    
    let rndmNmbr = Math.floor(Math.random()*howMany)

    const sY = parseInt(getComputedStyle(squares[rndmNmbr]).top);
    let y = sY
    y-=2
    squares[rndmNmbr].style.top = y + 'px';

    bgClr-=.1
    gameContainer.style.backgroundColor = `hsl(${bgClr} 72% 60% / 0.8)`


    if (parseInt(squares[rndmNmbr].style.top)<=0) {
        idsArray.forEach(id=>{
            cancelAnimationFrame(id)
        })
        gameContainer.style.backgroundColor=getComputedStyle(squares[rndmNmbr]).backgroundColor;
        winner.style.display = 'flex'
        number.style.display = 'flex'
        number.innerText = squares[rndmNmbr].innerText
        window.addEventListener('keydown', resetGameBttn)
    }

    
}


// Controller
window.addEventListener('keydown', startGameBttn)
function startGameBttn(e) {
    if (e.key === 'Enter') {
        frames()
    window.removeEventListener('keydown', startGameBttn)
    }
}

function resetGameBttn(e) {
    if (e.key === 'Enter') {
        window.location.reload()
    window.removeEventListener('keydown', resetGameBttn)
    }
}


