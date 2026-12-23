import PlanBoard from "./day08/PlanBoard";
import PlanList from "./day08/PlanList";
import Shopping from "./day08/shopping";



function App()
{
    console.log("App 그린다");
    return (
        <>
            <PlanList />
            <PlanBoard />
            <hr />
            <Shopping />
        </>
    )
}

export default App;