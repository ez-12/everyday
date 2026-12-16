import CarInfo from "./day03/CarInfo.jsx";
import CarList from "./day03/CarList.jsx";
import Badge from "./day03/Badge.jsx";
import Price from "./day03/Price.jsx";
import Panel from "./day03/panel.jsx";
import Profile from "./day03/Profile.jsx";
import "./day03/destructure.js"
import Name from "./day03/name.jsx";
import NameList from "./day03/NameList.jsx";
import Notice from "./day03/Notice.jsx";
import NoticeMemo from "./day03/NoticeMemo.jsx";


export const cars =
[
    { id: 1, color: "red", brand: "람보르기니" },
    { id: 2, color: "gray", brand: "포르쉐" },
    { id: 3, color: "black", brand: "마쉐라티" },
];

const user = { name: "홍길동", age: 20 };

const  users=
[
    { id: 1, name: "김철수", age: 20 },
    { id: 2, name: "이영희", age: 21 },
    { id: 3, name: "박민수", age: 22 },
]

function App() 
{
  console.log("App 그린다");
  return(
    <>
      <Badge text="신규" />
      <br />
      <Price value={3000} />
      <br />
      <Price value={3000 * 2} />
      <br />
        <Profile user={user} />
      <CarInfo id={1} color="red" brand="람보르기니" />
      <CarInfo id={2} color="gray" brand="포르쉐" />
      <br />
      <Panel title="자동차 목록">
        <CarList cars={cars} />
      </Panel>
      <hr />
      <Name users={users} />
      <NameList users={users} />
      <Notice title="공지">
        <NoticeMemo />
      </Notice>
    </>
  );
}

export default App;