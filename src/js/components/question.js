// Creates question page, fills in question and answers using question ID and question data
const createQuestionPage = (qid, qData) => {
	let questionHTML = `<div id="question-page">`;

	const questionObj = qData.questions.get(qid);
	
	// Adds question to page
	questionHTML += `<div id="question-container">${questionObj.question}</div>`;

	// Creates answers array, shuffles it
	let answers = [...questionObj.incorrect_answers, questionObj.correct_answer];
	// console.log(answers);
	const shuffledAnswers = shuffleArray([...answers]);
	// console.log(shuffledAnswers);

	// Adds answer buttons using array
	questionHTML += `<div id="answer-buttons">`;
	for (const ans of shuffledAnswers) {
		questionHTML += `<button class="answer">${ans}</button>`;
	}
	questionHTML += `</div></div>`;
	
	return questionHTML;
}