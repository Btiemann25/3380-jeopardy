// Main div
let main = document.getElementById("main");


let startGame = () => {
	console.log("Start button pressed!");
}

// Renders homepage component, adds event listener to start btn
let initGame = () => {
	main.innerHTML = createStartPage();

	let startBtn = document.getElementById("start-btn");
	startBtn.onclick = startGame;
	console.log("Game initialized");
}

initGame();