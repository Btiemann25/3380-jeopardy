// Main div
let main = document.getElementById("main");

// Displays loading screen, fetches trivia questions
async function getQuestions() {
	main.innerHTML = createLoadingPage();
	const questions = await fetchQuestionData();
	main.innerHTML = "";
	return questions;
}

async function startGame() {
	console.log("Start button pressed!");
	// Resets page
	main.innerHTML = "";
	// Gets question data
	const questions = await getQuestions(); 
	// Creates and populates questions menu with retrieved data
	main.innerHTML = createQuestionsTable(questions);
}

// Renders homepage component, adds event listener to start btn
let initGame = () => {
	main.innerHTML = createStartPage();

	let startBtn = document.getElementById("start-btn");
	startBtn.onclick = startGame;
	console.log("Game initialized");
}

initGame();