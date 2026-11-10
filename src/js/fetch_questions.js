// Fetches questions for each category from the trivia API
// Returns map of questions
async function fetchQuestionData() {
	// Stores question data
	let questionsMap = new Map();
	// Stores categories
	let categories = [];
	const CATEGORY_COUNT = 6;
	let categoryId = 0;
	let questionId = 1;

	// Trivia API URLs -- categories are hardcoded
	const URLs = [
		'https://opentdb.com/api.php?category=27&amount=5&type=multiple',
		'https://opentdb.com/api.php?category=28&amount=5&type=multiple',
		'https://opentdb.com/api.php?category=29&amount=5&type=multiple',
		'https://opentdb.com/api.php?category=30&amount=5&type=multiple',
		'https://opentdb.com/api.php?category=31&amount=5&type=multiple',
		'https://opentdb.com/api.php?category=32&amount=5&type=multiple'
	];

	// Timeout promise
	const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

	// Makes fetch request for trivia data, adds data to map
	async function makeCall() {
		try {
			
			const response = await fetch(URLs[categoryId]);

			if (!response.ok) {
				throw new Error(`HTTP error occurred! Status: ${response.status}`);
			}

			const questions = await response.json();

			const category = questions.results[0]['category'];

			// Adds category to array
			categories.push(category)

			// Adds each question obj to map
			for (const q of questions.results) {
				questionsMap.set(questionId, q)
				questionId++;
			}
		} 
		catch(err) {
			console.error(err);
		}
	}

	// Makes one trivia API call every 6 seconds to avoid triggering rate limiter
	for (i = 0; i < CATEGORY_COUNT; i++) {
		await makeCall()
		categoryId++
		await sleep(6000);
	}

	return {
		'questions': questionsMap,
		'categories': categories
	}
}