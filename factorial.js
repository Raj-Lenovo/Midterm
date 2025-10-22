function calculateFactorial() {
  const input = document.getElementById("numberInput").value;
  const outputDiv = document.getElementById("output");

  if (input === "" || input < 0) {
    outputDiv.innerText = "Please enter a valid positive number.";
    return;
  }

  let fact = 1;
  for (let i = 1; i <= input; i++) {
    fact *= i;
  }

  outputDiv.innerText = `${input}! = ${fact}`;
}
