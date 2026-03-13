const textInput = document.querySelector("#textInput");
const result3 = document.querySelector("#res3");
const btn3 = document.querySelector("#btn3");

function countWords() {
    let text = textInput.value;

    if (text.trim() === "") {
        result3.innerHTML = `<span class="error">Введіть текст</span>`;
        result3.style.display = "block";
        return;
    }

    let words = text.trim().split(/\s+/).filter(function(w) { return w !== ""; });
    let chars = text.length;
    let charsNoSpace = text.replace(/\s/g, "").length;
    let sentences = text.split(/[.!?]+/).filter(function(s) { return s.trim() !== ""; }).length;

    result3.innerHTML = `
        <p>Кількість слів: <b>${words.length}</b></p>
        <p>Кількість символів: <b>${chars}</b></p>
        <p>Символів без пробілів: <b>${charsNoSpace}</b></p>
        <p>Кількість речень: <b>${sentences}</b></p>
    `;
    result3.style.display = "block";
}

btn3.addEventListener("click", countWords);
