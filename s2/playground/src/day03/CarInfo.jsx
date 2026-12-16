function CarInfo({ id, color, brand })
{
    console.log("CarInfo 그린다", id);
    return (
        <>
            <p>ID : {id}</p>
            <p>색상 : {color}</p>
            <p>브랜드 : {brand}</p>
        </>
    );
}

export default CarInfo;