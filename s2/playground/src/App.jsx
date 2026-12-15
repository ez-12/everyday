import Rules from "./day02/Rules.jsx";
import Cond from "./day02/Cond.jsx";
import Lists from "./day02/Lists.jsx";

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
    </>
  );
}

export default App;