// The lesson's own example. Find the container, build a div in memory, then attach it.
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

// Exercise 1. A red paragraph.
const redParagraph = document.createElement("p");
redParagraph.textContent = "Hey I'm red!";
redParagraph.style.color = "red";
container.appendChild(redParagraph);

// Exercise 2. A blue h3.
const blueHeading = document.createElement("h3");
blueHeading.textContent = "I'm a blue h3!";
blueHeading.style.color = "blue";
container.appendChild(blueHeading);

// Exercise 3. A bordered pink div with its own children.
// The h1 and p are attached to the div first, so the whole box lands on the page in one go.
const pinkBox = document.createElement("div");
pinkBox.style.border = "1px solid black";
pinkBox.style.backgroundColor = "pink";

const boxHeading = document.createElement("h1");
boxHeading.textContent = "I'm in a div";

const boxParagraph = document.createElement("p");
boxParagraph.textContent = "ME TOO!";

pinkBox.appendChild(boxHeading);
pinkBox.appendChild(boxParagraph);
container.appendChild(pinkBox);
