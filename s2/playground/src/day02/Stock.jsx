const stock = 0;
const isNew = true;

function Stock()
{
    return(
        <p>
            {isNew && <b>[NEW]{stock > 0 ? `${stock}개` : "품절"}</b>}
        </p>
    )
}

export default Stock;