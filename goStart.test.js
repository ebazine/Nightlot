const fs = require('fs');
const path = require('path');

describe('goStart function', () => {
  let originalCancelSpeech;
  let originalClearInterval;
  let originalRenderStreak;
  let originalShow;

  beforeEach(() => {
    // Reset DOM
    const htmlContent = fs.readFileSync(path.resolve(__dirname, 'math-game-v12.html'), 'utf8');
    document.documentElement.innerHTML = htmlContent;

    // Extract JS from HTML and run it
    const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/);
    if (scriptMatch) {
      const scriptContent = scriptMatch[1];

      // Stub required globals to avoid errors
      window.Store = { data: { age: 5 }, init: () => {}, reset: () => {} };
      window.AudioContext = jest.fn().mockImplementation(() => ({
        createOscillator: () => ({ connect: () => {}, start: () => {}, stop: () => {}, type: 'sine', frequency: { setValueAtTime: () => {} } }),
        createGain: () => ({ connect: () => {}, gain: { setValueAtTime: () => {}, linearRampToValueAtTime: () => {} } }),
        destination: {}
      }));
      window.speechSynthesis = { cancel: () => {}, speak: () => {} };

      // Execute the script to load all functions into window
      const script = document.createElement('script');
      script.textContent = scriptContent;
      document.body.appendChild(script);

      // Now mock the specific functions goStart calls
      originalCancelSpeech = window.cancelSpeech;
      window.cancelSpeech = jest.fn();

      originalClearInterval = window.clearInterval;
      window.clearInterval = jest.fn();

      originalRenderStreak = window.renderStreak;
      window.renderStreak = jest.fn();

      originalShow = window.show;
      window.show = jest.fn();

      window.breakTimer = 123;
    }
  });

  afterEach(() => {
    window.cancelSpeech = originalCancelSpeech;
    window.clearInterval = originalClearInterval;
    window.renderStreak = originalRenderStreak;
    window.show = originalShow;
  });

  test('exists', () => {
    expect(typeof window.goStart).toBe('function');
  });

  test('cancels speech', () => {
    window.goStart();
    expect(window.cancelSpeech).toHaveBeenCalled();
  });

  test('clears break timer', () => {
    window.goStart();
    expect(window.clearInterval).toHaveBeenCalledWith(window.breakTimer);
  });

  test('renders streak', () => {
    window.goStart();
    expect(window.renderStreak).toHaveBeenCalled();
  });

  test('calls show("start")', () => {
    window.goStart();
    expect(window.show).toHaveBeenCalledWith('start');
  });
});
