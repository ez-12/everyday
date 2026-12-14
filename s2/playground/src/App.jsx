import { course, days, teacher } from "./day01/data.js";
import Hello, { Bye } from "./day01/Hello.jsx";
import MyName from "./day01/MyName.jsx";
import { CarInfo } from "./day01/CarInfo.jsx";
import { A, B } from "./day01/Letters.jsx"
import CreditSum from "./day01/CreditSum.jsx";
function App() 
{
  console.log("App 그린다");
  const name = "홍길동";
  const credit = 3 + 3 + 2;
 
  return(
    <div>
      <h1>{name}의 React 연습장</h1>
      <p>담은 학점: {credit}학점</p>
      <p>한 과목 더 담으면: {credit + 3}학점</p>
      <Hello />
      <Hello />
      <Hello />
      <p>강사 : {teacher}</p>
      <p>{course.title} ({course.credit}학점)</p>
      <p>수업 요일: {days.join(", ")}</p>
      <Bye />
      <hr></hr>
      <MyName />
      <CarInfo />
      <A />
      <B />
      <CreditSum />
    </div>
  );
}
 
export default App;