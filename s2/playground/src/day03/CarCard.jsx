function CarCard({ car })
{
    return (
        <li>
            {car.id}. {car.brand} ({car.color})
        </li>
    );
}

export default CarCard;