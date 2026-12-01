const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");

let count = 0;

likeBtn.addEventListener
(
    "click", () =>
    {
        count = count + 1;
        likeCount.textContent = count;
        console.log("좋아요 " + count);
    }
);
//
const resetBtn = document.querySelector("#reset-btn");

function resetLike()
{
    count = 0;
    likeCount.textContent = count;
    console.log("좋아요 처음으로");
}

resetBtn.addEventListener("click", resetLike);
//
likeBtn.addEventListener
(
    "click", (e) =>
    {
        console.log(e.type);
        console.log(e.target.id);
    }
);
//
const nameInput = document.querySelector("#name-input");
const greeting = document.querySelector("#greeting");

nameInput.addEventListener
(
    "input", (e) =>
    {
        greeting.textContent = `${e.target.value}님, 안녕하세요.`;
    }
);
//
nameInput.addEventListener
(
    "keydown", (e) =>
    {
        if (e.key === "Enter")
        {
            console.log("입력 끝 : " + e.target.value);
        }
    }
);
//
const daySelect = document.querySelector("#day-select");
const dayText = document.querySelector("#day-text");

daySelect.addEventListener
(
    "change", (e) =>
    {
        dayText.textContent = `${e.target.value}요일 과목을 봅니다.`
    }
);
//
const agreeCheck = document.querySelector("#agree-check");
const applyBtn = document.querySelector("#apply-btn");

agreeCheck.addEventListener
(
    "change", (e) =>
    {
        console.log("체크: " + e.target.checked);
        applyBtn.disabled = !e.target.checked;
    }
);
//
const tipTarget = document.querySelector("#tip-target");
const tip = document.querySelector("#tip");
 
tipTarget.addEventListener
(
    "mouseover", () => 
        {
            tip.textContent = "월 09:00 ~ 12:00 · 3학점";
        }
);
 
tipTarget.addEventListener
(
    "mouseout", () => 
        {
            tip.textContent = "과목 이름에 마우스를 올려 보세요";
        }
);
//
const likeSection = document.querySelector("#like");
 
likeSection.addEventListener
(
    "click", (e) => 
        {
            console.log("누른 것: " + e.target.id);
            console.log("붙인 곳: " + e.currentTarget.id);
        }
);
//
const courses =
[
  { code: "CS101", title: "웹 프로그래밍 기초" },
  { code: "CS102", title: "자바 입문" },
  { code: "DB201", title: "데이터베이스" },
];
const cards = document.querySelector("#cards");
const picked = document.querySelector("#picked");
 
cards.innerHTML = courses
  .map((c) => `<div class="card" data-code="${c.code}">
    <strong>${c.code}</strong> ${c.title}
    </div>`)
  .join("");
 
cards.addEventListener
(
    "click", (e) =>
        {
            const card = e.target.closest(".card");
            if (card === null) return;
            card.classList.toggle("selected");
            picked.textContent = `고른 과목: ${card.dataset.code}`;
        }
);
//
const addBtn = document.querySelector("#add-btn");
 
addBtn.addEventListener
(
    "click", () =>
        {
            const card = document.createElement("div");
            card.classList.add("card");
            card.dataset.code = "OS301";
            card.innerHTML = "<strong>OS301</strong> 운영체제";
            cards.append(card);
            addBtn.disabled = true;
        }
);
//
