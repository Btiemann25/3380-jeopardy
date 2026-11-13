// Questions table -- populates each column with trivia data categories and question buttons
const createQuestionsTable = (qData) => {
	// Array for building table HTML
	const tableHTML = [];
	const QUESTION_COUNT = 5;
	// Array for populating question buttons
	const questionValues = [
		'$100',
		'$200',
		'$300',
		'$400',
		'$500'
	];
	let questionId = 1;

	// Adds score display, table div
	tableHTML.push(`<div id="score-display">Score: $0</div>`);
	tableHTML.push(`<div id="questions-grid">`);
	
	// Iteratively builds questions table
	for (i = 0; i < qData.categories.length; i++) {
		// Adds category header to table
		const category = qData.categories[i];
		tableHTML.push(`<div class="category-header">${category}</div>`);

		// Fills in question buttons with their point values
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