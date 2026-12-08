const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const util = require('util');

global.TextEncoder = util.TextEncoder;
global.TextDecoder = util.TextDecoder;

const htmlPath = path.resolve(__dirname, './math-game-v12.html');
const html = fs.readFileSync(htmlPath, 'utf8');

describe('Store init', () => {
  it('should set available to true when localStorage works', () => {
    const dom = new JSDOM(html, { runScripts: "dangerously", url: "http://localhost/" });
    const window = dom.window;
    expect(window.Store.available).toBe(true);
  });

  it('should set available to false when localStorage throws an error', () => {
    const dom = new JSDOM(html, {
      runScripts: "dangerously",
      url: "http://localhost/",
      beforeParse(window) {
        Object.defineProperty(window, 'localStorage', {
          value: {
            setItem: () => { throw new Error('Quota exceeded'); },
            getItem: () => null,
            removeItem: () => {}
          },
          writable: true
        });
      }
    });

    expect(dom.window.Store.available).toBe(false);
  });
});
