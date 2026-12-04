console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean("0"));
console.log(Boolean([]));
//
const codeInput = document.querySelector("#code-input");
const lookupMsg = document.querySelector("#lookup-msg");

codeInput.addEventListener
(
    "input", (e) =>
    {
        const code = e.target.value.trim();
        console.log(`code: "${code}" →`, Boolean(code));
        if (code)
        {
            const found = courses.find((c) => c.code === code);
            lookupMsg.textContent = found?.title ?? "없는 과목 코드입니다";
        }
        else
        {
            lookupMsg.textContent = "과목 코드를 입력하세요";
        }
    }
);

const courses =
[
  { code: "CS101", title: "웹 프로그래밍 기초", credit: 3, capacity: 30, enrolled: 28 },
  { code: "DB201", title: "데이터베이스", credit: 3, capacity: 25, enrolled: 10 },
  { code: "CS102", title: "자바 입문", credit: 3, capacity: 30, enrolled: 30 },
  { code: "GE101", title: "글쓰기", credit: 2, capacity: 40, enrolled: 12 },
];

const state = {cart: [],};

console.log("과목 수:", courses.length);
console.log("담은 수:", state.cart.length);
//
const courseBody = document.querySelector("#course-body");
 
function renderCourses()
{
    courseBody.innerHTML = courses
    .map
    (
        (c) =>
        {
            const label = state.cart.includes(c.code) ? "담음" : "담기";
            return`
            <tr>
            <td>${c.code}</td>
            <td>${c.title}</td>
            <td>${c.credit}</td>
            <td>${c.enrolled}/${c.capacity}</td>
            <td><button data-code="${c.code}">${label}</button></td>
            </tr>`;
        }
    )
    .join("");
}

const cartList = document.querySelector("#cart-list");
const cartInfo = document.querySelector("#cart-info");

function renderCart()
{
    const picked = courses.filter((c) => state.cart.includes(c.code));
    cartList.innerHTML = picked
    .map((c) => `<li>${c.code} ${c.title} (${c.credit}학점)</li>`)
    .join("");

    const total = picked.reduce((sum, c) => sum + c.credit, 0);

    const n = state.cart.length;
    cartInfo.textContent = n ? 
    `${n}과목 · 총 ${total}학점` : "담은 과목이 없습니다";
}

function render()
{
  renderCourses();
  renderCart();
}

const toast = document.querySelector("#toast");

courseBody.addEventListener
(
    "click", (e) =>
    {
        const code = e.target.dataset.code;

        if (!code) return;

        const course = courses.find((c) => c.code === code);
        const isFull = course.enrolled >= course.capacity;
        console.log("마감?", isFull && "마감");
        isFull && console.log(`${course.title}: 마감된 과목입니다`);
        if (isFull) return;

        if (state.cart.includes(code)) return;

        state.cart = [...state.cart, code];

        render();

        toast.textContent = `${course.title}를 담았습니다.`;
        setTimeout
        (
            () =>
                {
                    toast.textContent = "";
                },
                2000
        );
    }
);

const greeting = document.querySelector("#greeting");
const nameInput = document.querySelector("#name-input");
const nameBtn = document.querySelector("#name-btn");

function showGreeting()
{
    const savedName = localStorage.getItem("userName");
    
    if (!savedName)
    {
        greeting.textContent = "안녕하세요, 손님";
    }
    else
    {
        greeting.textContent = `안녕하세요, ${savedName}`
    }
}

const saveLog = document.querySelector("#save-log");
function addLog(text)
{
    const li = document.createElement("li");
    li.textContent = text;
    saveLog.append(li);
}

nameBtn.addEventListener
(
    "click", () =>
    {
        const name = nameInput.value.trim();
        saveLog.innerHTML = "";
        addLog("1. 저장을 요청했습니다.");
        setTimeout
        (
            () =>
            {
                localStorage.setItem("userName", name);
                showGreeting();
                addLog("2. 1초 뒤 : 저장되었습니다.");
            },
            1000
        );
        addLog("3. 다음 줄 : 기다리지 않고 바로 실행된다.");

        setTimeout
        (
            () => 
                {
                    addLog("4. 0초 뒤: 함수가 끝난 다음");
                }, 
                0
        );
        addLog("5. 함수의 마지막 줄");
    }
);



showGreeting();

render();