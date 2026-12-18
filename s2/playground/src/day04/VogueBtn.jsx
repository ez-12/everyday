import { useState } from "react";

function VogueBtn()
{
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);

    function likeClick()
    {
        setLikes((prev) => prev + 1);
    }
    function likeClick3()
    {
        setLikes((prev) => prev + 1);
        setLikes((prev) => prev + 1);
        setLikes((prev) => prev + 1);
    }
    function likeClickM()
    {
        if (likes > 0)
        setLikes((prev) => prev - 1)
    }
    function dislikesClick()
    {
        
        setDislikes((prev) => prev + 1);
    }
    function reset()
    {
        setLikes(0);
        setDislikes(0);
    }
    return (
        <>
            <button onClick={likeClick}>좋아요({likes})</button>
            <button onClick={likeClick3}>+3</button>
            <button onClick={likeClickM}>-1</button>
            <button onClick={dislikesClick}>싫어요({dislikes})</button>
            <button onClick={reset}>초기화</button>
            {likes > 10 && <>인기 글!</>}
        </>
    )
}

export default Btn;