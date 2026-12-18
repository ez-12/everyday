import Challenge from "./day05/Challenge"
import NameInput from "./day05/NameInput";
import Options from "./day05/Options";
import SignupForm from "./day05/SignupForm";

function App()
{
  console.log("App 그린다");
  return (
    <>
    <NameInput />
    <Options />
    <SignupForm />
    <hr />
    <Challenge />
    </>
  );
}

export default App;