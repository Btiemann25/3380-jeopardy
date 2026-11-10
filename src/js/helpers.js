// Helper function -- used to shuffle answers array 
const shuffleArray = (arr) => {
    for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}

// Timeout promise for API calls / button presses
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));