// Fetches questions for each category from the trivia API
// Returns map of questions
async function fetchQuestionData() {
	// Stores question data
	const questionsMap = new Map();

	// Question point values
	const pointValues = [100, 200, 300, 400, 500];
	
	// Stores categories
	const categories = [];
	// IDs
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

	// Makes fetch request for trivia data, adds data to map
	async function makeCall() {
		try {
			
			const response = await fetch(URLs[categoryId]);

			if (!response.ok) {
				throw new Error(`HTTP error occurred! Status: ${response.status}`);
			}

			const questions = await response.json();

			// Gets category, adds to array
			const category = questions.results[0]['category'];
			categories.push(category)

			// Adds each question obj to map
			questions.results.forEach((q, idx) => {
				// Adds point value
				q['points'] = pointValues[idx];
				questionsMap.set(questionId, q)
				questionId++;
			});
		} 
		catch(err) {
			console.error(err);
		}
	}

	// Makes one trivia API call every 6 seconds to avoid triggering rate limiter
	for (i = 0; i < URLs.length; i++) {
		await makeCall()
		categoryId++
		await sleep(6000);
	}

	return {
		'questions': questionsMap,
		'categories': categories
	}
}