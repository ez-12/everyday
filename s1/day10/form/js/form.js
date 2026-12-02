const state =
{
    courses:
    [
        { code: "CS101", title: "웹 프로그래밍 기초", credit: 3 },
        { code: "DB201", title: "데이터베이스", credit: 2 },
    ],
    keyword: "",
};

const courseList= document.querySelector("#course-list");

function render()
{
    courseList.innerHTML = state.courses
    .filter((c) => c.title.includes(state.keyword))
    .map((c) => `<li>${c.code} ${c.title} (${c.credit}학점)<button data-code="${c.code}">빼기</button></li>`)
    .join("");
};

render();
//
const courseForm = document.querySelector("#course-form");
const codeInput = document.querySelector("#code-input");
const titleInput = document.querySelector("#title-input");
const creditInput = document.querySelector("#credit-input");
const message = document.querySelector("#message");

courseForm.addEventListener
(
    "submit", (e) =>
    {
        e.preventDefault();

        const code = codeInput.value.trim();
        const title = titleInput.value.trim();

        if (code === "" || title === "")
        {
            message.textContent = "과목 코드와 과목명을 입력하세요";
            message.classList.add("error");
            return;
        }

        message.textContent = "";
        message.classList.remove("error");

        const credit = Number(creditInput.value);

        const newCourse = {code: code, title: title, credit: credit};
        
        state.courses = [...state.courses, newCourse];

        render();

        courseForm.reset();
    }
);
//
const search = document.querySelector("#search");

search.addEventListener
(
    "input", (e) =>
    {
        state.keyword = e.target.value.trim();
        render();
    }
);
//
courseList.addEventListener
(
    "click", (e) =>
    {
        const code = e.target.dataset.code;
        if (code === undefined) return;
        state.courses = state.courses.filter((c) => c.code !== code);
        render();
    }
);
//
