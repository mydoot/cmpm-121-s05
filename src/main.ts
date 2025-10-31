// CMPM 121 Smelly Code Activity

let counter = 0;

const a = "increment", b = "counter", h = "CMPM 121 Project";

function setup() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>${h}</h1>
    <p>Counter: <span id="${b}">0</span></p>
    <button id="${a}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;

  const clickButton = document.getElementById(a);

  const decrementButton = document.getElementById("dec");

  const resetButton = document.getElementById("reset");

  const ctr = document.getElementById(b);

  if (!clickButton || !decrementButton || !resetButton || !ctr) return;

  function updateCounter(num: number): void {
    if (num > 0) {
      counter += 1;
    } else if (num < 0) {
      counter -= 1;
    } else {
      counter = 0;
    }

    ctr!.innerHTML = `${counter}`;
    document.title = `Clicked ${counter}`;
    document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
  }

  // Add click event to the increment button
  clickButton.addEventListener("click", () => {
    updateCounter(1);
  });

  // Add click event to the decrement button
  decrementButton.addEventListener("click", () => {
    updateCounter(-1);
  });

  // Add click event to the reset button
  resetButton.addEventListener("click", () => {
    updateCounter(0);
  });
}

function start() {
  // Call setup to initialize the UI
  setup();
}
// Start the counter app
start();
