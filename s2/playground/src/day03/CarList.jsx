import CarCard from "./CarCard.jsx";

function CarList({ cars })
{
    return (
        <ul>
            {
                cars
                .map
                (
                    (car) =>
                    (
                        <CarCard key={car.id} car={car} />
                    )
                )
            }
        </ul>
    );
};

export default CarList;