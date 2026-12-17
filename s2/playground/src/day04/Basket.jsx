import { useState } from "react";

const MENU = ["사과", "바나나", "포도",];

function Basket()
{
    console.log("Basket 그린다.");
    const [basket, setBasket] = useState([]);

    function handleAdd(fruit)
    {
        if (basket.includes(fruit));
        setBasket([...basket, fruit]);
    }

    function handleRemove(fruit)
    {
        setBasket(basket.filter((x) => x !== fruit));
    }

    const count = basket.length;

    return (
        <div>
            {
                MENU
                .map
                (
                    (f) =>
                    (
                        <button key={f} onClick={() => handleAdd(f)}>
                            {f} 담기
                        </button>
                    )
                )
            }
            <p>바구니에 {count}개</p>
            <ul>
                {
                    basket
                    .map
                    (
                        (f) =>
                        (
                            <li key={f}>
                                {f}{" "}
                                <button onClick={() => handleRemove(f)}>빼기</button>
                            </li>
                        )
                    )
                }
            </ul>
        </div>
    );
}

export default Basket;