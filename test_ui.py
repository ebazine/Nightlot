from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto('file://' + __import__('os').path.abspath('math-game-v12.html'))

        # Click a tile to enter a mode and see the topbar buttons
        page.locator('.tile.t-tap').click()
        page.wait_for_selector('#homeBtn')

        # Take a screenshot
        page.screenshot(path='ui_screenshot.png')

        browser.close()

if __name__ == '__main__':
    run()
