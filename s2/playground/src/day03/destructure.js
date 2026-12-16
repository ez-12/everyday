const car = {id: 1, color: "red", brand: "람보르기니"};

const { brand } = car

console.log("1.", brand);

function show({ color })
{
    return color
};

console.log("2.", show(car));