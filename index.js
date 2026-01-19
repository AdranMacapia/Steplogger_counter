//let countEl = document.getElementById("count-el");
//let saveEl = document.getElementById("save-el");
//let count = 0;

//function increment(amount) {
//  count += amount;
 // countEl.innerText = count;
//}

//function save() {
 // let countStr = count + " - "; // set the string countStr
//  saveEl.textContent += countStr; // Render the variable

//  count = 0; // set the count into 0
//  countEl.textContent = 0; // set the text into 0
//}

//function reset() {
//  count = 0; // set the count into 0
 // countEl.textContent = 0; // set the text into 0
//}


let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");
let count = 0;

// Increment function (unchanged)
function increment(amount){
    count += amount;
    countEl.innerText = count;
}

// Save function (updated to add timestamp and new lines)
function save(){
    if (count === 0) return; // optional: skip if count is 0

    // Get current time
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // convert 0 to 12
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const timeStr = `${hours}:${formattedMinutes}${ampm}`;

    // Build log string with <br> for line breaks
    let countStr = count + " Steps - saved at " + timeStr + "<br>";

    // Append log entry
    saveEl.innerHTML += countStr;

    // Reset counter
    count = 0;
    countEl.textContent = 0;
}

// Reset function (unchanged)
function reset() {
    count = 0;
    countEl.textContent = 0;
}
