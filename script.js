import { bubbleSort, mergeSort, insertionSort, selectionSort, quickSort } from "./helpers/sortingAlgorithms.js";

let numbers = [];
let sorting = false;
let paused = false;
let stopSorting = false;  // For reset

window.generateFields = function () {
  if (sorting) return;  // Prevent changes during sorting

  const size = parseInt(document.getElementById("sizeInput").value);
  const container = document.getElementById("numberInputs");

//alert for size input
  if (isNaN(size) || size < 1 || size > 100) {
    alert("Please enter a valid size between 1 and 100");
    return;
  }

  container.innerHTML = "";
  numbers = [];
//for input number of size
  for (let i = 0; i < size; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "9999";
    input.classList.add("form-control", "d-inline-block", "mx-1");
    input.style.width = "60px";

    // Update numbers array on input change
    input.addEventListener("input", () => {
      const val = Number(input.value);
      numbers[i] = isNaN(val) ? 0 : val;
      drawBars(numbers);
    });

    container.appendChild(input);
    numbers.push(0); // initialize array with zeros
  }

  drawBars(numbers);
};

function updateNumbers() {
  const inputs = document.querySelectorAll("#numberInputs input");
  numbers = Array.from(inputs).map(input => {
    const val = Number(input.value);
    return isNaN(val) ? 0 : val;
  });
  drawBars(numbers);
}

//drawBars
function drawBars(array, highlight = []) {
  const container = document.getElementById("visualizer");
  container.innerHTML = "";

  if (array.length === 0) return;

  const maxVal = Math.max(...array);
  const maxHeight = maxVal === 0 ? 1 : maxVal;

  array.forEach((value, i) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${(value / maxHeight) * 100}%`;
    if (highlight.includes(i)) {
      bar.classList.add("highlight");
    }
    container.appendChild(bar);
  });
}

async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


//START SORT
window.startSort = async function () {
  if (sorting) return;

  const inputs = document.querySelectorAll("#numberInputs input");
  if (inputs.length > 0) {
    updateNumbers();
  }

  if (numbers.length === 0) {
    alert("Please generate or enter numbers first!");
    return;
  }

  sorting = true;
  paused = false;
  stopSorting = false;

  document.getElementById("sortBtn").disabled = true;
  document.getElementById("pauseBtn").disabled = false;
  document.getElementById("resetBtn").disabled = false;
  document.getElementById("sizeInput").disabled = true;
  document.getElementById("algorithm").disabled = true;

  const timeDisplay = document.getElementById("sortingTime");
  timeDisplay.textContent = "Sorting...";

  try {
    const algorithm = document.getElementById("algorithm").value;

    const startTime = performance.now();

    // Call the selected sorting algorithm
    if (algorithm === "bubble") {
      await bubbleSort(numbers, drawBars, controlledSleep);
    } else if (algorithm === "merge") {
      await mergeSort(numbers, drawBars, controlledSleep);
    } else if (algorithm === "insertion") {
      await insertionSort(numbers, drawBars, controlledSleep);
    } else if (algorithm === "selection") {
      await selectionSort(numbers, drawBars, controlledSleep);
    } else if (algorithm === "quick") {
      await quickSort(numbers, drawBars, controlledSleep);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

  if (duration >= 1000) {
  timeDisplay.textContent = `Sorting Time: ${(duration / 1000).toFixed(2)} s`;
  } else {
  timeDisplay.textContent = `Sorting Time: ${duration.toFixed(2)} ms`;
  }
  } catch (e) {
    if (e !== "reset") throw e;
    timeDisplay.textContent = "Reset";
  }

  sorting = false;
  paused = false;
  stopSorting = false;

  resetButtons();
};


// Controlled sleep to handle pause and reset
async function controlledSleep(ms) {
  let elapsed = 0;
  const interval = 50;
  while (elapsed < ms) {
    if (stopSorting) throw 'reset';   // Stop sorting if reset pressed
    if (!paused) elapsed += interval;
    await wait(interval);
  }
}

window.togglePause = function () {
  if (!sorting) return;
  paused = !paused;
  document.getElementById("pauseBtn").textContent = paused ? "Resume" : "Pause";
};

window.reset = function () {
  location.reload();
};


window.handleSizeSubmit = function(event) {
  event.preventDefault(); // Prevent page reload
  generateFields();
};

window.generateRandomArray = function () {
  if (sorting) return;

  const sizeInput = document.getElementById("sizeInput");
  const container = document.getElementById("numberInputs");

  const size = parseInt(sizeInput.value);
  if (isNaN(size) || size < 1 || size > 100) {
    alert("Please enter a valid size between 1 and 100");
    return;
  }

  numbers = [];
  container.innerHTML = ""; // clear manual input fields

  for (let i = 0; i < size; i++) {
    const randNum = Math.floor(Math.random() * 100) + 1;
    numbers.push(randNum);
  }

  drawBars(numbers);
};

function resetButtons() {
  // Reset control variables
  stopSorting = true;   // tell controlledSleep() to stop
  paused = false;
  sorting = false;

  // Reset button states
  document.getElementById("sortBtn").disabled = false;
  document.getElementById("pauseBtn").disabled = true;
  document.getElementById("pauseBtn").textContent = "Pause";
  document.getElementById("resetBtn").disabled = true;
}

