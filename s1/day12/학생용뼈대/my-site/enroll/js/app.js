const MAX_CREDIT = 18;

const SAVE_KEY = "enrollCart";

const state =
{
    cart: JSON.parse(localStorage.getItem(SAVE_KEY) ?? "[]"),
};

let messageTimer;

const courseBody = document.querySelector("#course-body");

const cartList = document.querySelector("#cart-list");

const cartTotal = document.querySelector("#cart-total");

const message = document.querySelector("#message");

const sumCredits = (list) => list.reduce((sum, c) => sum + c.credit, 0);

const pickedCourses = () => courses.filter((c) => state.cart.includes(c.code));

const isFull = (c) => c.enrolled >= c.capacity;

const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify(state.cart));

function showMessage(text, kind)
{
    message.textContent = text;

    message.classList.remove("ok", "error");

    if (kind) message.classList.add(kind);

    clearTimeout(messageTimer);

    messageTimer = setTimeout
    (
        () =>
            {
                message.textContent = "";
            message.classList.remove("ok", "error");
        },
        1200
    );
}

function renderCourses()
{
    courseBody.innerHTML = courses
    .map
    (
        (c) =>
            {
                const inCart = state.cart.includes(c.code);

                const full = isFull(c);

                const btnText = inCart ? "담음" : full ? "마감" : "담기";

                const disabled = inCart || full ? "disabled" : "";

                return `
                <tr class="${full ? "full" : ""}">
                <td class="num">${c.title}</td>
                <td class="num">${c.credit}</td>
                <td class="num">${c.day} ${c.start}-${c.end}</td>
                <td class="num">${c.enrolled} / ${c.capacity}</td>
                <td class="num"><button data-code="${c.code}" ${disabled}>${btnText}</button></td>
                </tr>`;
            }
    )
    .join("");
}

function renderCart()
{
    const picked = pickedCourses();

    cartList.innerHTML = picked.length ? picked
    .map((c) => `<li>${c.title} (${c.credit}학점)<button data-code="${c.code}">빼기</button></li>`)
    .join("") : '<li class="empty">담은 과목이 없습니다</li>';

    const n = state.cart.length;

    cartTotal.textContent = `${n}과목 · ${sumCredits(picked)} / ${MAX_CREDIT} 학점`;
}

function render()
{
    renderCourses();
    renderCart();
}

cartList.addEventListener
(
    "click", (e) =>
    {
        const btn = e.target.closest("button[data-code]");

        if (!btn) return;

        const code = btn.dataset.code;

        const course = courses.find((c) => c.code === code);

        if (!code || !course) return;

        state.cart = state.cart.filter((x) => x !== code);

        save();

        showMessage(`${course.title}를 뺐습니다.`, "ok");

        render();
    }
);

courseBody.addEventListener
(
    "click", (e) =>
    {
        const btn = e.target.closest("button[data-code]");

        if (!btn) return;

        const code = btn.dataset.code;

        const course = courses.find((c) => c.code === code);

        if (!code || !course) return;

        if (isFull(course))
        {
            showMessage("마감된 과목입니다", "error");

            return;
        }

        if (state.cart.includes(code)) return;

        if (sumCredits(pickedCourses()) + course.credit > MAX_CREDIT)
            {
                showMessage("18학점을 넘을 수 없습니다", "error");

                return;
            }

        showMessage(`${course.title}를 담았습니다.`, "ok");

        state.cart = [...state.cart, code];

        save();

        render();
    }
);

render();