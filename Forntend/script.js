const input = document.getElementById("inputText");
const output = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

let timeout = null;

/* typing */
input.addEventListener("input", () => {
  clearTimeout(timeout);
  timeout = setTimeout(translateText, 400);
});

/* mock + loading */
function translateText() {
  let text = input.value;

  if (!text) {
    output.innerText = "";
    output.classList.remove("show", "loading");
    return;
  }

  /* tampilkan loading */
  output.classList.remove("show");
  output.classList.add("loading");

  /* simulasi delay */
  setTimeout(() => {
    output.classList.remove("loading");
    output.innerText = "Terjemahan: " + text;
    output.classList.add("show");
  }, 700);
}

/* swap */
document.getElementById("swapBtn").onclick = () => {
  let temp = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = temp;
};

/* copy */
document.getElementById("copyBtn").onclick = () => {
  navigator.clipboard.writeText(output.innerText);
};

/* dark mode */
document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};
