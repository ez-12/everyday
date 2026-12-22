import "./chat.css"
import ChatBox from "./day07/ChatBox";
import ClickGuard from "./day07/ClickGuard";
import Club from "./day07/Club";
import NameMemo from "./day07/NameMemo";
import ProfileForm from "./day07/ProfileForm";
import SearchBox from "./day07/SearchBox";

function App()
{
    console.log("App 그린다");
    return (
        <>
            <ChatBox />
            <ClickGuard />
            <NameMemo />
            <SearchBox />
            <ProfileForm />
            <hr />
            <Club />
        </>
    )
}

export default App;