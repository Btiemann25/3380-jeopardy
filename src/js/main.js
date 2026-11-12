// Main div
let main = document.getElementById("main");

// Game state map
const game = new Map();


// Displays loading screen, fetches trivia questions
async function getQuestions() {
	// Resets page
	main.innerHTML = "";
	main.innerHTML = createLoadingPage();
	// Fetches question data from API
	const qData = await fetchQuestionData();
	return qData;
}


// Creates questions table and sets event listeners for questions
const loadQuestionsTable = (qData) => {
	main.innerHTML = "";
	main.innerHTML = createQuestionsTable(qData);

	// Adds click event listener to each question button
	const buttons = document.querySelectorAll('.question');
	for (const b of buttons) {
		b.addEventListener('click', (e) => {
			loadQuestion(e.currentTarget, qData)
		});
	}
}


// Loads question page and buttons for each answer
const loadQuestion = (btn, qData) => {
	// Parses question ID for lookup
	const qid = parseInt(btn.dataset.qid);
	// Adds to answered questions
	game.get('answered').add(qid);

	// Creates question page
	main.innerHTML = "";
	main.innerHTML = createQuestionPage(qid, qData);

	// Adds listener to answer buttons
	const answerBtns = document.querySelectorAll('.answer');
	for (const b of answerBtns) {
		b.addEventListener('click', (e) => {
			// Immediately disables all answer buttons
			for (const b of answerBtns) {
				b.disabled = true;
			}
			checkAnswer(e.currentTarget, qid, qData);
		});
	}
}


// Checks user answer, updates user's Jeopardy score, returns to question table
async function checkAnswer(btn, qid, qData) {
	
	const ans = btn.innerText;
	const questionObj = qData.questions.get(qid);
	const { points, correct_answer } = questionObj;

	// Checks if clicked answer and correct answer match
	let newScore;
	if (ans === correct_answer) {
		// Correct -- adds visual indicator, adds question points to score
		btn.classList.add('correct');
		newScore = game.get('score') + points;
	}
	else {
		// Incorrect -- adds visual indicator, subtracts question points from score
		btn.classList.add('incorrect');
		newScore = game.get('score') - points;
	}

	// Saves new score
	game.set('score', newScore);

	// Sleeps to let user see answer
	await sleep(1000);

	// Returns to questions table
	reloadQuestionsTable(qData);
}


// Reloads questions table, disables answered questions, updates score display
const reloadQuestionsTable = (qData) => {
	// Loads questions table
	loadQuestionsTable(qData);

	// Gets score
	const score = game.get('score');
	const scoreStr = getScoreString(score);
	
	// Updates score display
	updateScoreDisplay(score, scoreStr);

	const questions = document.querySelectorAll('.question');
	const answered = game.get('answered');

	// Checks if all questions are answered
	if (questions.length === answered.size) {
		// Game over -- moves to end screen
		loadEndPage(scoreStr);
	}

	// Disables previously answered questions
	for (const q of questions) {
		const qid = parseInt(q.dataset.qid);
		// Checks answered set
		if (answered.has(qid)) {
			// Disables that question
			q.disabled = true;
		}
	}
}


// Loads end page with final score displayed
const loadEndPage = (scoreStr) => {
	main.innerHTML = "";
	main.innerHTML = createEndPage(scoreStr);

	// Gets restart button, adds event listener
	const restart = document.getElementById('restart-btn');
	restart.onclick = startGame;
}


// Computes score display string, which changes if the score is negative or positive
const getScoreString = (score) => {
	return `${(score >= 0) ? `$${score}` : `-$${score * -1}` }`;
}


// Updates main score display
const updateScoreDisplay = (score, scoreStr) => {
	const display = document.getElementById('score-display');
	
	// Changes display color based on value
	const scoreColor = (score > 0) ? 'green' : (score === 0) ? 'yellow' : 'red';
	display.style.color = scoreColor;

	// Updates display text
	display.innerText = `Score: ${scoreStr}`;
}


async function startGame() {
	console.log("Start button pressed!");
	
	// Gets question data
	const qData = await getQuestions(); 
	
	// Inits answered questions, question data, and user score in game map
	game.set('data', qData);
	game.set('answered', new Set());
	game.set('score', 0);

	// Creates and populates questions menu with retrieved data
	loadQuestionsTable(qData);
}


// IIFE that renders homepage component, adds event listener to start btn
(() => {
	main.innerHTML = createStartPage();
	let startBtn = document.getElementById("start-btn");
	startBtn.onclick = startGame;
	console.log("Game initialized");
})();