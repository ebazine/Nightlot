const { setupDom } = require('./test-helper.js');

describe('bubble function', () => {
  let dom;
  let window;
  let document;

  beforeEach(() => {
    dom = setupDom();
    window = dom.window;
    document = window.document;
    jest.useFakeTimers();
    // Because setTimeout in the JSDOM window is not Jest's fake timer by default,
    // we need to mock it in the window scope.
    window.setTimeout = setTimeout;
    window.clearTimeout = clearTimeout;
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('should do nothing if element with id bubble does not exist', () => {
    const b = document.getElementById('bubble');
    if (b) {
      b.remove(); // safely remove it
    }

    window.bubble('test message');
    // Test doesn't crash, and nothing is updated.
    expect(document.getElementById('bubble')).toBeNull();
  });

  test('should set textContent and add show class', () => {
    window.bubble('test message');

    const b = document.getElementById('bubble');
    expect(b.textContent).toBe('test message');
    expect(b.classList.contains('show')).toBe(true);
  });

  test('should remove show class after 1600ms timeout', () => {
    window.bubble('test message');

    const b = document.getElementById('bubble');
    expect(b.classList.contains('show')).toBe(true);

    // Fast-forward time by 1600ms
    jest.advanceTimersByTime(1600);

    expect(b.classList.contains('show')).toBe(false);
  });

  test('should clear previous timeout if called again quickly', () => {
    window.bubble('first message');

    const b = document.getElementById('bubble');
    expect(b.textContent).toBe('first message');
    expect(b.classList.contains('show')).toBe(true);

    // Fast-forward time by 800ms
    jest.advanceTimersByTime(800);

    window.bubble('second message');
    expect(b.textContent).toBe('second message');

    // Fast-forward time by another 800ms, first timeout would have fired if not cleared
    jest.advanceTimersByTime(800);
    expect(b.classList.contains('show')).toBe(true);

    // Fast-forward time by another 800ms, second timeout fires
    jest.advanceTimersByTime(800);
    expect(b.classList.contains('show')).toBe(false);
  });
});
