const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

const htmlContent = fs.readFileSync('math-game-v12.html', 'utf8');

// Extract the rint function. Assuming it's in the script tag
const rintMatch = htmlContent.match(/function rint\s*\([^)]*\)\s*\{[^}]+\}/);
if (!rintMatch) {
  throw new Error("Could not find rint function");
}

// Evaluate rint in the current scope
const rintCode = rintMatch[0];
const rint = new Function(`return ${rintCode}`)();

test('rint function tests', async (t) => {
  await t.test('should return values within [min, max]', () => {
    const min = 1;
    const max = 10;
    const iterations = 1000;

    let hitMin = false;
    let hitMax = false;

    for (let i = 0; i < iterations; i++) {
      const result = rint(min, max);
      assert.ok(result >= min, `Result ${result} should be >= ${min}`);
      assert.ok(result <= max, `Result ${result} should be <= ${max}`);
      if (result === min) hitMin = true;
      if (result === max) hitMax = true;
    }

    assert.ok(hitMin, `Should hit min bound ${min} at least once`);
    assert.ok(hitMax, `Should hit max bound ${max} at least once`);
  });

  await t.test('should handle max < min by returning min', () => {
    const min = 10;
    const max = 5;

    for (let i = 0; i < 100; i++) {
      const result = rint(min, max);
      assert.strictEqual(result, min, `Result should be ${min} when max < min`);
    }
  });

  await t.test('should work with negative numbers', () => {
    const min = -10;
    const max = -5;
    const iterations = 1000;

    let hitMin = false;
    let hitMax = false;

    for (let i = 0; i < iterations; i++) {
      const result = rint(min, max);
      assert.ok(result >= min, `Result ${result} should be >= ${min}`);
      assert.ok(result <= max, `Result ${result} should be <= ${max}`);
      if (result === min) hitMin = true;
      if (result === max) hitMax = true;
    }

    assert.ok(hitMin, `Should hit min bound ${min} at least once`);
    assert.ok(hitMax, `Should hit max bound ${max} at least once`);
  });

  await t.test('should handle min === max', () => {
    const min = 5;
    const max = 5;

    for (let i = 0; i < 100; i++) {
      const result = rint(min, max);
      assert.strictEqual(result, min, `Result should be ${min} when min === max`);
    }
  });

  await t.test('should handle zeros', () => {
    const min = 0;
    const max = 0;

    for (let i = 0; i < 100; i++) {
      const result = rint(min, max);
      assert.strictEqual(result, min, `Result should be ${min} when min === max === 0`);
    }
  });
});
