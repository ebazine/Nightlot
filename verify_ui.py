import sys
from playwright.sync_api import sync_playwright

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Load the local HTML file
        page.goto('file:///app/math-game-v12.html')
        page.wait_for_load_state('networkidle')

        # Inject some mock data to test renderGarden
        page.evaluate('''
            window.localStorage.setItem('pipCountV2', JSON.stringify({
                stars: 5,
                garden: ['🌱', '🌿', '🌲']
            }));
        ''')
        page.reload()
        page.wait_for_load_state('networkidle')

        # Need to initialize game mode first as per memory
        page.evaluate("startMode('count')")
        page.wait_for_selector('.ans', state='attached', timeout=2000)
        answers = page.locator('.ans').count()
        print(f"Verified {answers} answer buttons rendered (buildAnswers).")

        # 1. Test rendering the garden
        # Topbar should be interactable now
        page.evaluate("openGarden()")
        # Wait for the garden ground to populate
        page.wait_for_selector('#gardenGround .plant', state='attached', timeout=2000)
        plants = page.locator('#gardenGround .plant').count()
        print(f"Verified {plants} plants in garden.")

        # 2. Test setupTap
        # Start a mode that triggers setupTap, which is the 'tap' mode
        page.evaluate("startMode('tap')")
        # Wait for tapobj elements
        page.wait_for_selector('.tapobj', state='attached', timeout=2000)
        taps = page.locator('.tapobj').count()
        print(f"Verified {taps} tap objects rendered (setupTap).")

        # 4. Test confetti
        # Trigger confetti manually via evaluate
        page.evaluate("confetti(10)")
        page.wait_for_selector('.confetti', state='attached', timeout=2000)
        confetti_count = page.locator('.confetti').count()
        print(f"Verified {confetti_count} confetti elements rendered.")

        browser.close()

if __name__ == '__main__':
    main()
