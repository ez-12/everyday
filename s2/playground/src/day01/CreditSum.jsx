import { wep, db, writing } from "./credits.js";

function CreditSum()
{
    return <p>세 과목 학점 합계 : {wep + db + writing}학점</p>;
};

export default CreditSum;