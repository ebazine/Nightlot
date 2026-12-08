const fs = require('fs');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync('math-game-v12.html', 'utf8');

const dom = new JSDOM(html, { runScripts: "dangerously" });
const window = dom.window;

// Setup mock functions to prevent errors
window.sCelebrate = () => { console.log('sCelebrate called'); };
window.say = (msg) => { console.log('say called with:', msg); };
let confettiCalls = 0;
window.confetti = (n) => {
  confettiCalls++;
  console.log(`confetti called with: ${n}`);
};

// Setup DOM elements required by goalCelebration
const app = window.document.createElement('div');
app.id = 'app';
window.document.body.appendChild(app);

window.$ = function(id) { return window.document.getElementById(id); };

window.Store = { data: { dailyGoal: 10, streak: 5 } };

// Extract goalCelebration to be tested
// It relies on functions in the global scope of the HTML file
// We just call the global goalCelebration function

// wait for scripts to load and parse
setTimeout(() => {
  if (typeof window.goalCelebration === 'function') {
    console.log('Running goalCelebration...');
    window.goalCelebration();

    // Check if the overlay was created
    const overlay = window.document.querySelector('.overlay');
    if (overlay) {
      console.log('Overlay created successfully!');
    } else {
      console.error('Overlay NOT created!');
    }

    // Wait for the recursive setTimeouts to finish
    setTimeout(() => {
      console.log(`Total confetti calls: ${confettiCalls}`);
      if (confettiCalls === 4) {
        console.log('Success! Confetti called exactly 4 times.');
        process.exit(0);
      } else {
        console.error('Failure! Confetti NOT called 4 times.');
        process.exit(1);
      }
    }, 1500); // More than 4 * 220ms
  } else {
    console.error('goalCelebration function not found!');
    process.exit(1);
  }
}, 500);
