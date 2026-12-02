// Method 2. One onclick property per element, so a second assignment would replace this one.
const methodTwoButton = document.querySelector("#method-two");
methodTwoButton.onclick = () => alert("Hello World");

// Method 3. The preferred way. An element can carry as many listeners as it needs.
const methodThreeButton = document.querySelector("#method-three");
methodThreeButton.addEventListener("click", () => {
  alert("Hello World");
});

// The event object. The browser hands the callback an object describing what happened.
// e.target is the node that was clicked.
const paintButton = document.querySelector("#paint-me");
paintButton.addEventListener("click", (e) => {
  console.log(e.target);
  e.target.style.background = "blue";
});

// A group of nodes. querySelectorAll returns a NodeList, which looks like an array
// and has forEach, but is missing most other array methods.
const groupButtons = document.querySelectorAll("#group button");
groupButtons.forEach((button) => {
  button.addEventListener("click", () => {
    alert(button.id);
  });
});
