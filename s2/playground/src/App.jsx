import PlanBoard from "./day08/PlanBoard";
import PlanList from "./day08/PlanList";
import ShoppingList from "./day08/ShoppingList";

function App()
{
    console.log("App 그린다");
    return (
        <>
            <PlanList />
            <PlanBoard />
            <hr />
            <ShoppingList />
        </>
    )
}

export default App;