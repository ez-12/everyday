const pageTitle = document.querySelector("#page-title");
const items = document.querySelectorAll(".course");
 
console.log(pageTitle.textContent);
console.log(items.length);
console.log(items[1].textContent);
//
pageTitle.textContent = "오늘의 과목";
 
const info = document.querySelector(".info");
info.innerHTML = "<strong>3과목</strong> 중에서 고르세요";
//
items[0].classList.add("selected");
items[2].classList.add("full");
 
console.log(items[0].classList.contains("selected"));
console.log(items[1].classList.contains("selected"));
//
console.log(items[1].dataset.code);
items[1].dataset.credit = "2";
console.log(items[1].dataset.credit);
//
const list = document.querySelector("#course-list");
const newItem = document.createElement("li");
newItem.textContent = "운영체제";
newItem.classList.add("course");
list.append(newItem);
 
console.log(document.querySelectorAll(".course").length);
console.log(items.length);
//
items[2].remove();
console.log(document.querySelectorAll(".course").length);
//
const courses =
[
  { code: "CS101", title: "웹 프로그래밍 기초", credit: 3 },
  { code: "CS102", title: "자바 입문", credit: 3 },
  { code: "DB201", title: "데이터베이스", credit: 2 },
];
const cards = document.querySelector("#cards");
 
courses.forEach
(
    (c) => 
        {
            const card = document.createElement("div");
            card.classList.add("card");
            card.dataset.code = c.code;
            card.textContent = `${c.title} (${c.credit}학점)`;
            cards.append(card);
        }
);
//
const cards2 = document.querySelector("#cards2");
 
cards2.innerHTML =
courses
.map((c) => `<div class="card">${c.title} (${c.credit}학점)</div>`)
.join("");
//
