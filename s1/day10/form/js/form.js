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
const total = document.querySelector("#total");

function render()
{
    const shown = state.courses.filter((c) => c.title.includes(state.keyword));
    courseList.innerHTML = shown
    
    courseList.innerHTML = state.courses
    .filter((c) => c.title.includes(state.keyword))
    .map((c) => `<li>${c.code} ${c.title} (${c.credit}학점)<button data-code="${c.code}" data-title="${c.title}">빼기</button></li>`)
    .join("");
    if (shown.length === 0)
    {
        courseList.innerHTML = `<li>${search.value}검색 결과가 없습니다</li>`;
    }


    const sum = shown.reduce((acc, c) => acc + c.credit, 0);
    total.textContent = `${shown.length}과목 · ${sum}학점`;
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
        const credit = Number(creditInput.value);
        const newCourse = {code: code, title: title, credit: credit};
        const same = state.courses.find((c) => c.code === code);
        
        if (code === "" || title === "")
        {
            message.textContent = "과목 코드와 과목명을 입력하세요.";
            message.classList.add("error");
            return;
        }
        if (credit < 1 || credit > 3)
        {
            message.textContent = "학점은 1 ~ 3으로 입력하세요.";
            message.classList.add("error");
            return;
        }
        if (same !== undefined)
        {
            message.textContent = "이미 있는 과목 코드입니다.";
            message.classList.add("error");
            return;
        }
        message.textContent = `${title} 과목을 추가했습니다.`;
        message.classList.remove("error");
        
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
        const title = e.target.dataset.title;
        const code = e.target.dataset.code;

        if (code === undefined) return;
        state.courses = state.courses.filter((c) => c.code !== code);
        
        message.textContent = `${title} 과목을 뺐습니다.`;
        message.classList.add("error");

        render();
    }
    
);
//
