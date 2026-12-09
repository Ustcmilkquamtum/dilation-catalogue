// Local copies accept suggestions by email. On GitHub Pages, open the issue form.
const suggestion = document.getElementById('suggest-paper');
if (window.location.hostname.endsWith('.github.io')) {
  suggestion.href = suggestion.dataset.issueUrl;
}
