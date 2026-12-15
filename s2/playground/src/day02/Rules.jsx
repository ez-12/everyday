function Rules()
{
    return(
        <>
            <h2>JSX 규칙</h2>
            <p className="note">class 대신 className</p>
            <label htmlFor="nick">별명</label>
            <input id="nick" placeholder="닫는 태그는 />" />
            <br />
            {/* 주석 */}
        </>
    );
}

export default Rules;