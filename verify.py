from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto('file:///app/math-game-v12.html')

    # Seed the localStorage to allow Garden viewing and test some other components
    page.evaluate("""() => {
        const store = {
            stars: 10,
            garden: ['🌷', '🌹', '🌻', '🌼', '🌸', '🪻', '🌺', '🍀', '🌳', '🌲'],
            theme: 'farm',
            age: 5,
            totalCorrect: 0,
            totalAttempts: 0,
            days: [],
            seenIntro: true,
            speech: false,
            speechSlow: false,
            streak: 0,
            lastDay: '',
            todayStars: 0,
            dailyGoal: 10,
            lastGoalDay: '',
            review: {},
            diceCount: 2
        };
        localStorage.setItem('pipCountV2', JSON.stringify(store));
    }""")
    page.reload()

    # Give UI a moment
    time.sleep(1)

    print("Verifying Garden rendering...")
    page.click('.t-garden')
    time.sleep(1)
    page.screenshot(path='garden_view.png')
    plant_count = page.evaluate("document.querySelectorAll('.plant').length")
    print(f"Plants rendered: {plant_count}")
    assert plant_count == 10, "Failed to render plants in Garden"

    print("Verifying Tap rendering...")
    page.click('#gardenBack')
    time.sleep(1)
    page.click('.t-tap')
    time.sleep(1)
    page.screenshot(path='tap_view.png')
    tap_count = page.evaluate("document.querySelectorAll('.tapobj').length")
    print(f"Tap objects rendered: {tap_count}")
    assert tap_count >= 2, "Failed to render tap objects"

    print("Verifying Start Count rendering...")
    page.click('#homeBtn')
    time.sleep(1)
    page.click('.t-count')
    time.sleep(1)
    page.screenshot(path='count_view.png')
    ans_count = page.evaluate("document.querySelectorAll('.ans').length")
    print(f"Answer objects rendered: {ans_count}")
    assert ans_count >= 2, "Failed to render answer objects"

    print("Verifying Shapes rendering...")
    page.click('#homeBtn')
    time.sleep(1)
    page.click('.t-shape')
    time.sleep(1)
    page.screenshot(path='shape_view.png')
    ans_count_shape = page.evaluate("document.querySelectorAll('.ans').length")
    print(f"Shape answers rendered: {ans_count_shape}")
    assert ans_count_shape >= 2, "Failed to render shape answers"

    print("Success! UI functionally behaves the same.")
    browser.close()
