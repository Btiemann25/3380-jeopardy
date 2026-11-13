// Fetches five questions per category for six categories from the openTDB trivia API
// Returns obj containing questions map and categories array
async function fetchQuestionData() {
	// Stores question data
	const questionsMap = new Map();

	// Question point values
	const pointValues = [100, 200, 300, 400, 500];
	
	// Stores categories
	const categories = [];

	// Question sorting helper
	const sortKey = {
		'easy': 1,
		'medium': 2,
		'hard': 3
	};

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

	// Makes fetch request for trivia data, adds data to question map / category array
	async function makeCall() {
		try {
			
			const response = await fetch(URLs[categoryId]);

			if (!response.ok) {
				// Throws error with resp code
				throw new Error(`HTTP error occurred! Status: ${response.status}`);
			}

			const questions = await response.json();

			// Gets category, adds to array
			const category = questions.results[0]['category'];
			categories.push(category)

			// Sorts results by difficulty using helper obj
			const results = questions.results.sort(
				(a, b) => sortKey[a.difficulty] - sortKey[b.difficulty]
			);

			// Adds each question obj to map
			results.forEach((q, idx) => {
				// Adds point value to question
				q['points'] = pointValues[idx];
				questionsMap.set(questionId, q)
				questionId++;
			});
		} 
		catch(err) {
			console.error(err);
		}
	}

	// Makes one trivia API call every 5.5 seconds to avoid API rate limiter
	for (i = 0; i < URLs.length; i++) {
		await makeCall()
		categoryId++
		await sleep(5500);
	}

	// Returns obj with questions map and categories array
	return {
		'questions': questionsMap,
		'categories': categories
	}
}