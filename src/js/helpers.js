// Helper function -- used to shuffle answers array 
const shuffleArray = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}

// Timeout promise for API calls / answer button presses
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));