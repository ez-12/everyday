function Cond()
{
    const isOpen = true;
    const credit = 21;
    const max = 18;
    const cartCount = 2;

    return (
        <>
            <h2>조건에 따라 그리기</h2>
            <p>{isOpen ? "신청 중입니다" : "아직 신청 전입니다"}</p>
            {credit > max && <p>{max}학점을 넘었습니다</p>}
            {cartCount > 0 && <p>담은 과목 {cartCount}개</p>}
        </>
    )
}

export default Cond;