// Creates questions table
const createQuestionsTable = (data) => {
	// Array for building table HTML
	const tableHTML = [];
	const QUESTION_COUNT = 5;
	const questionValues = [
		'$100',
		'$200',
		'$300',
		'$400',
		'$500'
	];
	let questionId = 1;

	// Adds score display
	tableHTML.push(`<div id="score-display">Score: $0</div>`);

	tableHTML.push(`<div id="questions-grid">`);
	
	// Iteratively builds questions table
	for (i = 0; i < data.categories.length; i++) {
		// Creates category header
		const category = data.categories[i];
		tableHTML.push(`<div class="category-header">${category}</div>`);

		// Fills in questions
		for (j = 0; j < QUESTION_COUNT; j++) {
			tableHTML.push(
				`<button class="question" 
				data-qid="${questionId}">${questionValues[j]}</button>`
			);
			questionId++;
		}
	}

	tableHTML.push(`</div>`);
	const finalHTML = tableHTML.join('');
	return finalHTML;
}