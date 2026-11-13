// End page -- renders final score and game restart button
const createEndPage = (scoreStr) => {
	return `<div class="start-end-page">
		<h1>Game Over!</h1>
		<h2 id="final-score-display">Final Score: ${scoreStr}</h2>
		<button id="restart-btn">
			Play Again!
		</button>
	</div>`
}