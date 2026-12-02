// Method 2. One onclick property per element, so a second assignment would replace this one.
const methodTwoButton = document.querySelector("#method-two");
methodTwoButton.onclick = () => alert("Hello World");

// Method 3. The preferred way. An element can carry as many listeners as it needs.
const methodThreeButton = document.querySelector("#method-three");
methodThreeButton.addEventListener("click", () => {
  alert("Hello World");
});
