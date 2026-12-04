// 수강신청 v1 (1단계 12일차): 이 파일을 직접 채운다
// data.js의 courses를 쓴다 (index.html에서 data.js를 먼저 불렀다)
console.log(courses);

const state =
{
    cart: []
}

const MAX_CREDIT = 18;

const courseBody = document.querySelector("#course-body")

function renderCourses()
{
    courseBody.innerHTML = courses
    .map
    (
        (c) =>
        {
            const inCart = state.cart.includes(c.code);

            return`
            <tr>
            <td class="num">${c.title}</td>
            <td class="num">${c.credit}</td>
            <td class="num">${c.day} ${c.start}-${c.end}</td>
            <td class="num">${c.capacity} / ${c.enrolled}</td>
            <td class="num"><button data-code="${c.code}" ${inCart ? "disabled" : ""}>${inCart ? "담음" : "담기"}</button></td>
            </tr>`
        }
            
    )
    .join("");
}

const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");

const sumCredits = (list) => list.reduce((sum, c) => sum + c.credit, 0);
const pickedCourses = () => courses.filter((c) => state.cart.includes(c.code));

function renderCart()
{
    const picked = pickedCourses()
    cartList.innerHTML = picked
    .map
    (
        (c) => picked.length ? `<li>${c.title} (${c.credit}학점)<button data-code="${c.code}">빼기</button></li>` : '<li class="empty">담은 과목이 없습니다</li>'  
    )
    .join("");

    const n = state.cart.length;

    cartTotal.textContent = n ? `${n}과목 · 총 ${sumCredits(picked)}학점` : "담은 과목이 없습니다.";
}

cartList.addEventListener
(
    "click", (e) =>
    {
        const code = e.target.dataset.code;
        const course = courses.find((c) => c.code === code);

        if (!code) return;

        state.cart = state.cart.filter((x) => x !== code);

        showMessage(`${course.title}를 뺐습니다.`, "ok");

        render();
    }
)

courseBody.addEventListener
(
    "click", (e) =>
    {
        const code = e.target.dataset.code;

        if (!code) return;

        const course = courses.find((c) => c.code === code);
        const isFull = course.enrolled >= course.capacity;

        if (isFull)
            {
                showMessage("정원이 가득 찼습니다.", "error")

                return;
            }
        if (state.cart.includes(code)) return;
        
        if (sumCredits(pickedCourses()) + course.credit > MAX_CREDIT)
        {
            showMessage("18학점을 넘을 수 없습니다", "error");
            return;
            
        };
        showMessage(`${course.title}를 담았습니다.`, "ok");

        state.cart = [...state.cart, code];

        render();
    }
)

const message = document.querySelector("#message");

function showMessage(text, kind)
{
    message.textContent = text;

    message.classList.remove("ok", "error");

    message.classList.add(kind);

    setTimeout
    (
        () =>
        {
            message.textContent = ""
        }, 500
    )
};

function render()
{
   renderCourses();
   renderCart(); 
}

render();