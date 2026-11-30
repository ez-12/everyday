const libTitle = document.querySelector("#lib-title");
libTitle.textContent = "신착 도서";
//
const notice = document.querySelector("#notice");
notice.innerHTML = "<strong>이번주</strong> 새로 들어온 책";
//
const books =
[
    { title: "자바스크립트 입문", author: "김코딩", isNew: true },
    { title: "HTML과 CSS", author: "박웹", isNew: false },
    { title: "리액트 첫걸음", author: "이리액", isNew: true }
];

const lists = document.querySelector("#books");

books.forEach
(
    (c) =>
    {
        const list = document.createElement("li");
        list.textContent = `${c.title}-${c.author}`;
        lists.append(list);
    }
);
//
const bookItems = document.querySelectorAll("#books li");

bookItems.forEach
(
    (li, i) => 
        {
            if (books[i].isNew)
            {
                li.classList.add("selected");
            }
        }
);
//
const count = document.querySelector("#count");

count.textContent = `총 ${books.length}권`
//
bookItems[1].remove();
count.textContent = `총 ${(document.querySelectorAll("#books li").length)}권`;
//
const shelf = document.querySelector("#shelf");

shelf.innerHTML = books
.filter((c) => c.isNew)
.map((c) => `<div class="card">${c.title}</div>`)
.join("");
//
libTitle.classList.add("selected");
//
document.querySelectorAll("#books li").forEach
(
    (li, i) =>
    {
        li.textContent = `${i + 1}. ${li.textContent}`
    }
);
//
const moreBtn = document.createElement("button");
moreBtn.textContent = "더보기";
shelf.append(moreBtn);

moreBtn.dataset.page = "2";

console.log(moreBtn.dataset.page);
//