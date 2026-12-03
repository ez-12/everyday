const menu =
[
   { name: "아메리카노", price: 3000 },
   { name: "카페라테", price: 3500 },
   { name: "녹차", price: 3200 },
];

const cards = document.querySelector("#menu");

cards.innerHTML = menu
.map((c) => `<div class="card" data-name="${c.name}" data-price="${c.price}">${c.name} ${c.price}원</div>`)
.join("");
//
const prices = document.querySelector("#price");

let selectedPrice = 0;
let qty = 1;
let sizeExtra = 0;

function updatePrice()
{
    prices.textContent = "합계 : " + ((selectedPrice + sizeExtra) * qty) + "원";
};

updatePrice();
//
cards.addEventListener
(
    "click", (e) =>
    {
        const card = e.target.closest(".card");
        if (card === null) return;
        document.querySelectorAll("#menu .card")
        .forEach((c) => c.classList.remove("selected"));
        selectedPrice = Number(card.dataset.price);
        card.classList.add("selected");
        updatePrice();
        console.log("선택 : " + card.dataset.name);
    }
);
//
const qtym = document.querySelector("#minus");
const qtyp = document.querySelector("#plus");
const qtys = document.querySelector("#qty");

qtym.disabled = true;

qtyp.addEventListener
(
    "click", () =>
    {
        qty = qty + 1;
        qtym.disabled = false;
        qtys.textContent = qty;
        updatePrice();
    }
);

qtym.addEventListener
(
    "click", () =>
    {
        qty = qty - 1;
        if (qty === 1)
        {
            qtym.disabled = true;
        }
        qtys.textContent = qty;
        updatePrice();
    }
);
//
const sizes = document.querySelector("#size");

sizes.addEventListener
(
    "change", (e) =>
    {
        sizeExtra = Number(e.target.value);
        updatePrice();
    }
);
//
const memo = document.querySelector("#memo");
const memoText = document.querySelector("#memo-text");


memo.addEventListener
(
    "input", (e) =>
    {
        if (e.target.value.length > 10)
        {
            memoText.textContent = "10자까지 쓸 수 있습니다.";
            memoText.classList.add("warn");
        }
        else
        {
            memoText.textContent = `요청 : ${e.target.value}`;
            memoText.classList.remove("warn");
        } 
    }
);
memo.addEventListener
(
    "keydown", (e) =>
    {
        if (e.key === "Enter")
        {
            console.log("요청 저장 : " + e.target.value);
        }
    }
);
//
const order = document.querySelector("#order");

const orderbtn = document.createElement("button");

orderbtn.textContent = "주문하기";

order.append(orderbtn);

orderbtn.addEventListener
(
    "click", () =>
    {
        const box = document.querySelector("#menu .selected");
        const total = (selectedPrice + sizeExtra) * qty

        if (box === null)
        {
            console.log("메뉴를 고르세요");
        }
        console.log(box.dataset.name + " " + qty + "잔 " + total + "원")
    }
);