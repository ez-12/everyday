import PlanBoard from "./day08/PlanBoard";
import PlanList from "./day08/PlanList";

const PLANS = 
[
  {id: 1, content: "스터디", time: "토요일 2시", place: "도서관", done: false,},
  {id: 2, content: "치과", time: "수요일 5시", place: "학교 앞", done: true,},
  {id: 3, content: "영화 보기", time: "일요일 7시", place: "극장", done: false,},
];

function App()
{
    console.log("App 그린다");
    return (
        <>
            <PlanList PLANS={PLANS}/>
            <PlanBoard PLANS={PLANS}/>
        </>
    )
}

export default App;