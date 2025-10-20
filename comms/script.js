// ----------- "Read More" interaction -----------
const readMoreBtn = document.getElementById("readMoreBtn");
const extraText = document.getElementById("extraText");

readMoreBtn.addEventListener("click", () => {
  extraText.classList.toggle("hidden");
  readMoreBtn.textContent = extraText.classList.contains("hidden")
    ? "Read More"
    : "Show Less";
});

// ----------- Comment Box -----------
const commentInput = document.getElementById("commentInput");
const addComment = document.getElementById("addComment");
const commentList = document.getElementById("commentList");

addComment.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (text) {
    const comment = document.createElement("div");
    comment.classList.add("comment");
    comment.textContent = text;
    commentList.prepend(comment);
    commentInput.value = "";
  }
});

// ----------- Theme Toggle (light/dark) -----------
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "Toggle Theme ☀️"
    : "Toggle Theme 🌙";
});
