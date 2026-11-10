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
	const questions = await fetchQuestionData();
	return questions;
}


// Creates questions table and sets event listeners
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
	if (ans === correct_answer) {
		// Correct -- adds visual indicator, adds question points to score
		btn.classList.add('correct');
		let newScore = game.get('score') + points;
		game.set('score', newScore);
	}
	else {
		// Incorrect -- adds visual indicator, subtracts question points from score
		btn.classList.add('incorrect');
		let newScore = game.get('score') - points;
		game.set('score', newScore);
	}

	// Sleeps to let user see answer
	await sleep(2000);

	// Returns to questions table
	reloadQuestionsTable(qData);
}


// Reloads questions table, disables answered question
const reloadQuestionsTable = (qData) => {
	// Loads questions table
	loadQuestionsTable(qData);

	// Disables previously answered questions
	const questions = document.querySelectorAll('.question');
	for (const q of questions) {
		const qid = parseInt(q.dataset.qid);
		// Checks answered set
		if (game.get('answered').has(qid)) {
			// Disables that question
			q.disabled = true;
		}
	}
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


// Renders homepage component, adds event listener to start btn
const initGame = () => {
	main.innerHTML = createStartPage();

	let startBtn = document.getElementById("start-btn");
	startBtn.onclick = startGame;
	console.log("Game initialized");
}

initGame();