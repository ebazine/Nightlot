const fs = require('fs');
const html = fs.readFileSync('math-game-v12.html', 'utf-8');
const pickMatch = html.match(/function pick\([^)]*\)\s*\{[^}]*\}/);
const pick = eval('(' + pickMatch[0].replace('function pick', 'function') + ')');

describe('pick', () => {
  it('should return an element from the given array', () => {
    const arr = [1, 2, 3, 4, 5];
    const result = pick(arr);
    expect(arr).toContain(result);
  });

  it('should return undefined for an empty array', () => {
    expect(pick([])).toBeUndefined();
  });

  it('should return the only element for a single-element array', () => {
    expect(pick(['a'])).toBe('a');
  });

  it('should pick random elements from array with multiple items', () => {
    const arr = [1, 2];
    let sawOne = false;
    let sawTwo = false;

    // We run it 100 times to ensure it picks both elements
    // The chance of it not picking both in 100 runs is extremely small (1/2^99)
    for (let i = 0; i < 100; i++) {
        const val = pick(arr);
        if (val === 1) sawOne = true;
        if (val === 2) sawTwo = true;
    }
    expect(sawOne).toBe(true);
    expect(sawTwo).toBe(true);
  });
});
