export function CarInfo()
{
    const car =
    { 
        id: 1,
        color: "red",
        breand: "람보르기니",
    };
    return(
        <div>
            <p>ID : {car.id}</p>
            <p>색상 : {car.color}</p>
            <p>브랜드 : {car.breand}</p>
        </div>
    );
}