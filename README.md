# Oscar’s Portfolio

Keep your editor and the [local preview](http://127.0.0.1:5500/) open side by side. Save after each small change and look for the result in the browser. The exercise prompts in HTML comments are visible in your editor.

## 1. HTML on the About page

Open `pages/about.html` and find the paragraph inside `<main>`. Replace the text between `<p class="about-intro">` and `</p>` with two sentences about yourself. Then add a second paragraph by writing your own opening `<p>` and closing `</p>` tags.

**Check your work.** About should show two separate paragraphs below the heading.

## 2. CSS for your introduction

Find `.about-intro` in `style.css`. The dot tells CSS to select elements with `class="about-intro"`. Change the `color` value to `navy`, then add a `max-width` declaration. Try `45ch` as the value and remember to end the declaration with a semicolon.

**Check your work.** On a wide window, the first paragraph should wrap sooner and appear navy. The second paragraph should keep its original styling.

## 3. JavaScript on the Projects page

Open Projects and click **Project details** twice to see the paragraph open and close. Then open `projects.js`. `querySelector` finds elements by ID, and `addEventListener` runs the code inside its callback when the button is clicked.

At the `TODO`, write an `if`/`else` that checks `projectDetails.hidden`. Set `projectToggle.textContent` to **Show project details** when the paragraph is hidden and **Hide project details** when it is visible. In `pages/projects.html`, update the original button text to **Show project details** so the label is correct before the first click.

**Check your work.** The button should start with **Show project details**, switch to **Hide project details** on the first click, and switch back on the second.

## More HTML practice

Use the homepage gallery and the Education honors list as examples for adding an image and a list. Follow the prompt on Contact to practice adding a link.
