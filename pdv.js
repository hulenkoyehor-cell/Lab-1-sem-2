const priceInput = document.querySelector("#price");
const result2 = document.querySelector("#res2");
const btn2 = document.querySelector("#btn2");

function calculateVAT() {
    let val = priceInput.value.trim().replace(",", ".");

    if (val === "" || isNaN(val) || parseFloat(val) <= 0) {
        result2.innerHTML = `<span class="error">Введіть коректну ціну більше 0</span>`;
        result2.style.display = "block";
        return;
    }

    let price = parseFloat(val);
    let vat = price * 0.20;
    let total = price + vat;

    result2.innerHTML = `
        <p>Ціна без ПДВ: <b>${price.toFixed(2)} грн</b></p>
        <p>ПДВ 20%: <b>${vat.toFixed(2)} грн</b></p>
        <p>Ціна з ПДВ: <b>${total.toFixed(2)} грн</b></p>
    `;
    result2.style.display = "block";
}

btn2.addEventListener("click", calculateVAT);
