## 2024-06-30 - Accessible Keyboard Navigation for Custom Shaped Buttons
**Learning:** When appending global `:focus-visible` rules to restore keyboard navigation outlines, modern browsers automatically contour the `outline` property to match an element's `border-radius`. Using `border-radius: inherit` is unnecessary and destructive as it causes the button to take on the `border-radius` of its parent element (which is typically `0`), stripping the rounded corners off the focused button.
**Action:** Simply add the `outline` styles to `button:focus-visible` without modifying `border-radius`.
