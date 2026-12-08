🧪 Add tests for bubble notification

🎯 **What:** The `bubble` function in `math-game-v12.html` lacked test coverage, leaving a gap where changes could break the notification UI without warning.

📊 **Coverage:** Covered all behavior around the bubble notification system, including happy path text updates and class addition, error handling if the DOM node doesn't exist, and verifying timeout behaviors for hiding the popup both normally and when rapidly overriding it with new messages.

✨ **Result:** Enhanced test suite reliability by introducing `jsdom` testing combined with Jest's fake timers to deterministically mock 1.6s UI interactions.
