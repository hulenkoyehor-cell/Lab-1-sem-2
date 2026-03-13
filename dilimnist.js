const numInput = document.querySelector("#num");
const result1 = document.querySelector("#res1");
const btn1 = document.querySelector("#btn1");

function checkDivisibility() {
    let val = numInput.value.trim();

    if (val === "" || isNaN(val) || parseInt(val) <= 0 || val.indexOf(".") !== -1) {
        result1.innerHTML = `<span class="error">Введіть натуральне число більше 0</span>`;
        result1.style.display = "block";
        return;
    }

    let n = parseInt(val);
    let sumCifr = String(n).split("").reduce(function(a, d) { return a + parseInt(d); }, 0);

    result1.innerHTML = `
        <p><b>Число ${n}:</b></p>
        <p>На 2 — ${n % 2 === 0 ? "ділиться" : "не ділиться"} (остання цифра парна)</p>
        <p>На 3 — ${sumCifr % 3 === 0 ? "ділиться" : "не ділиться"} (сума цифр ${sumCifr} ділиться на 3)</p>
        <p>На 5 — ${n % 5 === 0 ? "ділиться" : "не ділиться"} (остання цифра 0 або 5)</p>
        <p>На 9 — ${sumCifr % 9 === 0 ? "ділиться" : "не ділиться"} (сума цифр ${sumCifr} ділиться на 9)</p>
        <p>На 10 — ${n % 10 === 0 ? "ділиться" : "не ділиться"} (остання цифра 0)</p>
    `;
    result1.style.display = "block";
}

btn1.addEventListener("click", checkDivisibility);
