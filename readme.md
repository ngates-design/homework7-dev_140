Build an HTML form with JavaScript validation. Requirements:





Accessible HTML form — at least 4 fields, each with a <label for='id'> linked to its input; use appropriate input types (email, text, etc.)



Empty field validation — intercept the submit event with event.preventDefault(), check for empty required fields, and show a visible error message in the DOM (not alert())



Format validation — validate at least one field for correct format (e.g., email must contain @); error message must clear automatically when the user begins correcting the field



Bonus — use fetch() to call a free public API and display the result in the DOM, with .catch() or response.ok error handling