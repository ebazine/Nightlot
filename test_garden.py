from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        page.goto("file:///app/math-game-v12.html")

        # Inject state into localstorage directly before the page fully loads its logic, or after it and reload
        page.evaluate('''() => {
            window.localStorage.setItem('pipCountV2', JSON.stringify({
                stars: 10,
                garden: ['🌻', '🌷', '🌲'],
                theme: 'light',
                profile: {plus: 'on', minus: 'off', big: 'off', times: 'off', div: 'off'}
            }));
        }''')

        # Reload to apply localstorage
        page.reload()

        # Click + to start game to make topbar interactable
        page.click("css=.tile.t-add")

        # Wait for the element to be available before clicking
        page.wait_for_selector("#gardenBtn", state="attached")

        # Evaluate to click because the element might be intercepted or styled in a way that regular click fails
        page.evaluate("document.getElementById('gardenBtn').click()")

        # Wait a moment for rendering
        time.sleep(1)

        # Get the plants count
        plants_count = page.evaluate("document.querySelectorAll('#gardenGround .plant').length")
        print(f"Number of plants rendered in garden: {plants_count}")

        if plants_count == 3:
            print("Successfully rendered garden ground with all expected plants.")

        browser.close()

if __name__ == "__main__":
    run()
