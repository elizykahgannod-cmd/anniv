/* Simple client-side login. Journal data is stored in this browser. */
(() => {
  const SESSION_KEY = "anniv-session";
  const REQUIRED_PASSWORD = "011126";
  const $ = s => document.querySelector(s);
  const form = $("#loginForm"), err = $("#loginError");

  function enter(name) {
    $("#login").classList.add("leaving");
    setTimeout(() => {
      $("#login").classList.add("hidden");
      $("#login").classList.remove("leaving");
      Journal.open(name);
    }, 450);
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#name").value.trim();
    const password = $("#pass").value;

    if (!name || password !== REQUIRED_PASSWORD) {
      err.textContent = !name ? "Please enter your name." : "Incorrect password. Please try again.";
      form.classList.remove("shake");
      void form.offsetWidth;
      form.classList.add("shake");
      return;
    }

    err.textContent = "";
    try { localStorage.setItem(SESSION_KEY, name); } catch (_) {}
    enter(name);
  });

  $("#logout").addEventListener("click", () => {
    try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
    location.reload();
  });

  // Restore the previous session on this browser.
  let saved = null;
  try { saved = localStorage.getItem(SESSION_KEY); } catch (_) {}
  if (saved && saved.trim()) {
    $("#login").classList.add("hidden");
    Journal.open(saved);
  }
})();
