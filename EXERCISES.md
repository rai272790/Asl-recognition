# ASL Recognition - Practice Exercises

Learn by doing! Complete these exercises to master the concepts used in the ASL Recognition project.

---

## 🎯 Exercise Levels

- ⭐ **Beginner** - Basic HTML/CSS/JavaScript
- ⭐⭐ **Intermediate** - DOM manipulation, async code
- ⭐⭐⭐ **Advanced** - Computer vision, algorithms

---

## Part 1: HTML & CSS Basics ⭐

### Exercise 1.1: Create a Simple Info Card

**Goal:** Create a card that displays ASL number information

**Code to write:**
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    /* Your CSS here */
    .card {
      /* Add styles: */
      /* - width: 300px */
      /* - padding: 20px */
      /* - background: white */
      /* - border-radius: 10px */
      /* - box-shadow for depth */
    }
    
    .card h2 {
      /* Style the heading */
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>ASL Number 1</h2>
    <p>Hold up your index finger</p>
  </div>
</body>
</html>
```

**Expected result:**
- A white card with rounded corners
- Nice shadow effect
- Centered text
- Professional appearance

---

### Exercise 1.2: Create a Number Grid

**Goal:** Display all numbers 0-9 in a grid layout

**Starter code:**
```html
<style>
  .number-grid {
    display: grid;
    grid-template-columns: /* Fill this in - 3 columns */;
    gap: /* Add spacing */;
  }
  
  .number-card {
    /* Style each card */
  }
</style>

<div class="number-grid">
  <div class="number-card">0</div>
  <div class="number-card">1</div>
  <div class="number-card">2</div>
  <!-- Add 3-9 -->
</div>
```

**Hints:**
- Use `repeat(3, 1fr)` for 3 equal columns
- Add padding and background color to cards
- Try adding hover effects!

---

### Exercise 1.3: Animated Button

**Goal:** Create a button that changes on hover

```css
.button {
  /* Base styles */
  padding: 12px 24px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: /* Add transition */;
}

.button:hover {
  /* Add hover effect */
  /* Ideas: change background, transform: scale(), add shadow */
}
```

**Challenge:** Make it pulse continuously using `@keyframes`

---

## Part 2: JavaScript Basics ⭐

### Exercise 2.1: Display User Input

**Goal:** Get user input and display it

```html
<input type="text" id="nameInput" placeholder="Enter your name">
<button id="greetButton">Greet Me</button>
<div id="output"></div>

<script>
  // Your code here:
  // 1. Get the button element
  // 2. Add click event listener
  // 3. Get input value
  // 4. Display greeting in output div
</script>
```

**Solution template:**
```javascript
const button = document.getElementById(/* fill in */);
const input = document.getElementById(/* fill in */);
const output = document.getElementById(/* fill in */);

button.addEventListener('click', () => {
  const name = input.value;
  output.textContent = `Hello, ${name}!`;
});
```

---

### Exercise 2.2: Counter App

**Goal:** Create increment/decrement counter

```html
<div id="counter">0</div>
<button id="increment">+</button>
<button id="decrement">-</button>
<button id="reset">Reset</button>

<script>
  let count = 0;
  
  // TODO:
  // 1. Get all elements
  // 2. Add click handlers
  // 3. Update counter display
  
  function updateDisplay() {
    // Fill this in
  }
</script>
```

**Bonus challenges:**
- Prevent going below 0
- Add a "double" button
- Style based on value (green if positive, red if negative)

---

### Exercise 2.3: Array Manipulation

**Goal:** Practice working with arrays

```javascript
const numbers = [1, 2, 3, 4, 5];

// Exercise 2.3a: Double each number
const doubled = numbers.map(/* fill in */);
console.log(doubled); // [2, 4, 6, 8, 10]

// Exercise 2.3b: Filter even numbers
const evens = numbers.filter(/* fill in */);
console.log(evens); // [2, 4]

// Exercise 2.3c: Sum all numbers
const sum = numbers.reduce(/* fill in */, 0);
console.log(sum); // 15

// Exercise 2.3d: Find numbers greater than 3
const greaterThanThree = numbers.filter(/* fill in */);
console.log(greaterThanThree); // [4, 5]
```

**Solutions:**
```javascript
// 2.3a
const doubled = numbers.map(n => n * 2);

// 2.3b
const evens = numbers.filter(n => n % 2 === 0);

// 2.3c
const sum = numbers.reduce((total, n) => total + n, 0);

// 2.3d
const greaterThanThree = numbers.filter(n => n > 3);
```

---

## Part 3: DOM & Events ⭐⭐

### Exercise 3.1: Color Picker

**Goal:** Change background color when clicking buttons

```html
<button class="color-btn" data-color="#ff0000">Red</button>
<button class="color-btn" data-color="#00ff00">Green</button>
<button class="color-btn" data-color="#0000ff">Blue</button>

<script>
  // TODO:
  // 1. Get all buttons with class "color-btn"
  // 2. Add click listener to each
  // 3. Get data-color attribute
  // 4. Change body background color
</script>
```

**Solution:**
```javascript
const buttons = document.querySelectorAll('.color-btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const color = button.getAttribute('data-color');
    document.body.style.backgroundColor = color;
  });
});
```

---

### Exercise 3.2: Show/Hide Toggle

**Goal:** Toggle visibility of content

```html
<button id="toggleBtn">Show Details</button>
<div id="details" style="display: none;">
  <p>These are the hidden details!</p>
</div>

<script>
  // TODO:
  // 1. Get button and details elements
  // 2. Track visibility state
  // 3. Toggle display and button text
</script>
```

**Hint:**
```javascript
let isVisible = false;

toggleBtn.addEventListener('click', () => {
  isVisible = !isVisible;
  
  if (isVisible) {
    details.style.display = 'block';
    toggleBtn.textContent = 'Hide Details';
  } else {
    // Fill in
  }
});
```

---

### Exercise 3.3: Live Character Counter

**Goal:** Show character count as user types

```html
<textarea id="message" maxlength="100"></textarea>
<div id="charCount">0 / 100</div>

<script>
  // TODO:
  // Add 'input' event listener to textarea
  // Update count as user types
</script>
```

---

## Part 4: Async JavaScript ⭐⭐

### Exercise 4.1: Delayed Message

**Goal:** Show message after delay

```javascript
// Using setTimeout
function showMessageAfterDelay(message, delay) {
  // TODO: Show message after 'delay' milliseconds
}

showMessageAfterDelay("Hello!", 2000); // Shows after 2 seconds
```

**Solution:**
```javascript
function showMessageAfterDelay(message, delay) {
  setTimeout(() => {
    console.log(message);
  }, delay);
}
```

---

### Exercise 4.2: Promise Practice

**Goal:** Create and use promises

```javascript
// Create a promise that resolves after 1 second
function wait(ms) {
  return new Promise(resolve => {
    // Fill this in
  });
}

// Use it
wait(1000).then(() => {
  console.log("1 second passed!");
});
```

**Solution:**
```javascript
function wait(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}
```

---

### Exercise 4.3: Async/Await

**Goal:** Convert promise code to async/await

```javascript
// Promise version
function loadDataPromise() {
  return wait(1000)
    .then(() => {
      console.log("Loading...");
      return wait(1000);
    })
    .then(() => {
      console.log("Done!");
    });
}

// TODO: Convert to async/await
async function loadDataAsync() {
  // Fill this in
}
```

**Solution:**
```javascript
async function loadDataAsync() {
  await wait(1000);
  console.log("Loading...");
  await wait(1000);
  console.log("Done!");
}
```

---

## Part 5: Canvas Drawing ⭐⭐

### Exercise 5.1: Draw Shapes

**Goal:** Draw basic shapes on canvas

```html
<canvas id="myCanvas" width="400" height="400"></canvas>

<script>
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// TODO: Draw the following:
// 1. Red rectangle at (50, 50) size 100x100
// 2. Blue circle at (250, 100) radius 30
// 3. Green line from (50, 200) to (350, 200)
</script>
```

**Solution:**
```javascript
// Rectangle
ctx.fillStyle = 'red';
ctx.fillRect(50, 50, 100, 100);

// Circle
ctx.beginPath();
ctx.arc(250, 100, 30, 0, Math.PI * 2);
ctx.fillStyle = 'blue';
ctx.fill();

// Line
ctx.beginPath();
ctx.moveTo(50, 200);
ctx.lineTo(350, 200);
ctx.strokeStyle = 'green';
ctx.lineWidth = 3;
ctx.stroke();
```

---

### Exercise 5.2: Interactive Drawing

**Goal:** Draw where user clicks

```html
<canvas id="canvas" width="400" height="400" style="border: 1px solid black;"></canvas>

<script>
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.addEventListener('click', (event) => {
  // TODO:
  // 1. Get click coordinates (event.offsetX, event.offsetY)
  // 2. Draw a small circle at that position
});
</script>
```

**Hint:**
```javascript
canvas.addEventListener('click', (event) => {
  const x = event.offsetX;
  const y = event.offsetY;
  
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
});
```

---

## Part 6: Algorithm Practice ⭐⭐⭐

### Exercise 6.1: Distance Calculator

**Goal:** Calculate distance between two points

```javascript
// Pythagorean theorem: distance = √[(x2-x1)² + (y2-y1)²]

function distance(point1, point2) {
  // TODO: Calculate distance
  // point1 = {x: 0, y: 0}
  // point2 = {x: 3, y: 4}
  // Should return 5
}

console.log(distance({x: 0, y: 0}, {x: 3, y: 4})); // 5
```

**Solution:**
```javascript
function distance(point1, point2) {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
}
```

---

### Exercise 6.2: Finger Counter

**Goal:** Count how many values are true

```javascript
const fingers = {
  thumb: true,
  index: true,
  middle: false,
  ring: false,
  pinky: false
};

function countExtended(fingers) {
  // TODO: Count how many are true
  // Should return 2
}
```

**Solutions (multiple approaches):**
```javascript
// Approach 1: Loop
function countExtended(fingers) {
  let count = 0;
  for (const finger in fingers) {
    if (fingers[finger]) count++;
  }
  return count;
}

// Approach 2: Array methods
function countExtended(fingers) {
  return Object.values(fingers).filter(v => v).length;
}

// Approach 3: Reduce
function countExtended(fingers) {
  return Object.values(fingers).reduce((sum, val) => sum + (val ? 1 : 0), 0);
}
```

---

### Exercise 6.3: Gesture Matcher

**Goal:** Match finger pattern to number

```javascript
function recognizeNumber(fingers) {
  const count = countExtended(fingers);
  
  // TODO: Implement recognition logic
  // If only index is true → return 1
  // If index and middle are true (and no thumb) → return 2
  // If all 5 are true → return 5
  // etc.
}

// Test cases
console.log(recognizeNumber({
  thumb: false, index: true, middle: false, ring: false, pinky: false
})); // Should return 1

console.log(recognizeNumber({
  thumb: false, index: true, middle: true, ring: false, pinky: false
})); // Should return 2
```

**Partial solution:**
```javascript
function recognizeNumber(fingers) {
  const count = countExtended(fingers);
  
  // Number 1
  if (count === 1 && fingers.index) {
    return 1;
  }
  
  // Number 2
  if (count === 2 && fingers.index && fingers.middle && !fingers.thumb) {
    return 2;
  }
  
  // Number 5
  if (count === 5) {
    return 5;
  }
  
  // Add more patterns...
  
  return null; // No match
}
```

---

## Part 7: Project Extensions ⭐⭐⭐

### Exercise 7.1: Add Sound Effects

**Goal:** Play sound when number is detected

```javascript
// Create audio element
const successSound = new Audio('success.mp3');

function updatePrediction(number, confidence) {
  predictionElement.textContent = number;
  
  // TODO: Play sound if confidence > 0.9
  if (/* fill in */) {
    successSound.play();
  }
}
```

**Where to find sounds:**
- [Freesound.org](https://freesound.org/)
- [Zapsplat.com](https://www.zapsplat.com/)

---

### Exercise 7.2: History Tracking

**Goal:** Keep history of last 5 predictions

```javascript
const history = [];
const MAX_HISTORY = 5;

function addToHistory(number) {
  // TODO:
  // 1. Add number to history array
  // 2. If history > MAX_HISTORY, remove oldest
  // 3. Display history on page
}

function displayHistory() {
  const historyDiv = document.getElementById('history');
  historyDiv.innerHTML = history.join(', ');
}
```

**Hint:**
```javascript
function addToHistory(number) {
  history.push(number);
  
  if (history.length > MAX_HISTORY) {
    history.shift(); // Remove first item
  }
  
  displayHistory();
}
```

---

### Exercise 7.3: Practice Mode

**Goal:** Show random number for user to practice

```javascript
// Generate random number 0-9
function getRandomNumber() {
  return Math.floor(Math.random() * 10);
}

// Show practice prompt
function startPractice() {
  const targetNumber = getRandomNumber();
  
  // TODO:
  // 1. Display "Show number: X"
  // 2. Check if user shows correct gesture
  // 3. Give feedback (correct/incorrect)
  // 4. Keep score
}
```

---

## 🎓 Mini-Projects

### Project A: Gesture-Controlled Slideshow

Create a slideshow controlled by hand gestures:
- Number 1 = Previous slide
- Number 2 = Next slide
- Number 5 = Start/Stop autoplay

**Hints:**
- Array of slide images
- Current slide index variable
- Update displayed image based on gesture

---

### Project B: Number Quiz Game

Game that asks user to show specific ASL numbers:
- Display "Show number: 3"
- User shows gesture
- Check if correct
- Keep score
- Time limit per question

---

### Project C: Drawing with Hand

Draw on canvas by pointing:
- Index finger extended = drawing mode
- Track fingertip position
- Draw line following fingertip
- Fist = clear canvas

---

## 📝 Challenge Solutions

### Solutions are available separately, but try solving first!

Create a file called `my-solutions.js` and write your solutions there. Compare with the actual code in the project to see different approaches.

---

## 🏆 Progress Tracker

Mark exercises as you complete them:

**Part 1: HTML & CSS** ⭐
- [ ] Exercise 1.1: Info Card
- [ ] Exercise 1.2: Number Grid
- [ ] Exercise 1.3: Animated Button

**Part 2: JavaScript Basics** ⭐
- [ ] Exercise 2.1: User Input
- [ ] Exercise 2.2: Counter App
- [ ] Exercise 2.3: Array Manipulation

**Part 3: DOM & Events** ⭐⭐
- [ ] Exercise 3.1: Color Picker
- [ ] Exercise 3.2: Show/Hide Toggle
- [ ] Exercise 3.3: Character Counter

**Part 4: Async JavaScript** ⭐⭐
- [ ] Exercise 4.1: Delayed Message
- [ ] Exercise 4.2: Promise Practice
- [ ] Exercise 4.3: Async/Await

**Part 5: Canvas Drawing** ⭐⭐
- [ ] Exercise 5.1: Draw Shapes
- [ ] Exercise 5.2: Interactive Drawing

**Part 6: Algorithms** ⭐⭐⭐
- [ ] Exercise 6.1: Distance Calculator
- [ ] Exercise 6.2: Finger Counter
- [ ] Exercise 6.3: Gesture Matcher

**Part 7: Extensions** ⭐⭐⭐
- [ ] Exercise 7.1: Sound Effects
- [ ] Exercise 7.2: History Tracking
- [ ] Exercise 7.3: Practice Mode

**Mini-Projects**
- [ ] Project A: Gesture Slideshow
- [ ] Project B: Number Quiz
- [ ] Project C: Air Drawing

---

## 💡 Tips for Success

1. **Don't just copy/paste** - Type out the code yourself
2. **Experiment** - Change values, break things, see what happens
3. **Use console.log()** - Print values to understand what's happening
4. **Read error messages** - They usually tell you what's wrong
5. **Google is your friend** - Search for concepts you don't understand
6. **Take breaks** - Learning is better in focused sessions
7. **Build your own projects** - Apply what you've learned

---

## 🎯 Next Steps

After completing these exercises:

1. Review the main project code with your new knowledge
2. Try modifying the ASL Recognition app
3. Build one of the mini-projects
4. Create your own gesture-controlled application
5. Share your work with others!

**Remember:** Programming is learned by doing, not just reading. Good luck! 🚀
