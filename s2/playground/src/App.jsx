import Rules from "./day02/Rules.jsx";
import Cond from "./day02/Cond.jsx";
import Lists from "./day02/Lists.jsx";
{/* */}
import FruitList from "./day02/FruitList.jsx";
import CarList from "./day02/CarList.jsx";
import Stock from "./day02/Stock.jsx";
import HighScores from "./day02/HighScores.jsx";
import TodoList from "./day02/TodoList.jsx";

function App() 
{
  console.log("App를 그린다.")
  return(
    <>
      <Rules />
      <hr />
      <Cond />
      <hr />
      <Lists />
      <hr />
      <FruitList />
      <hr />
      <CarList />
      <hr />
      <Stock />
      <hr />
      <HighScores />
      <hr />
      <TodoList />
    </>
  );
}

export default App;