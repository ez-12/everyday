import { useEffect, useRef, useState } from "react";
import useLocalStorage from "../useLocalStorage";

function Club()
{
    const [form, setForm] = useState({name: "", call: "", email: "", birthday: "", address: "", major: "", memo: "", field: "개발",  agree: false});
    const [members, setMembers] = useLocalStorage("members", []);
    const [nextId, setNextId] = useLocalStorage("memberId", 1);
    const [messages, setMessages] = useState("");
    const [warning, setWarning] = useState(false);
    const [query, setQuery] = useState("");
    const nameRef = useRef(null);
    const callRef = useRef(null);
    const emailRef = useRef(null);
    const birthdayRef = useRef(null);
    const addressRef = useRef(null);
    const countRef = useRef(0);
    const lastRef = useRef(0);

    const refs = {name: nameRef, call: callRef, email: emailRef, birthday: birthdayRef, address: addressRef};
    const required = [{key: "name"}, {key: "call"}, {key: "email"}, {key: "birthday"}, {key: "address"}]
    const result = members.filter((c) => c.name.includes(query.trim()));


    function handleChange(e)
    {
        const { name, value, type, checked } = e.target;
        setForm
        (
           (prev) =>
           (
                {...prev, [name]: type ==="checkbox" ? checked : value}
           )
        )
    }

    function handleSubmit(e)
    {
        e.preventDefault();
        const req = required.find((f) => !form[f.key].trim());
        const now = Date.now();
        if (now -lastRef.current < 500)
        {
            countRef.current += 1;
        }
        else
        {
            countRef.current = 1;
        }
        lastRef.current = now;
        setWarning(countRef.current >= 5);
        if (warning)
        {
            setMessages("너무 빠르게 눌렀습니다. 천천히 눌러 주세요");
            return;
        }
        if (req)
        {
            setMessages("칸을 채우세요");
            refs[req.key].current.focus();
            return;
        }

        setMembers
        (
            (prev) =>
            (
                [...prev, {...form, id: nextId}]
            )
        );

        setNextId((prev) => prev + 1);
        setForm({name: "", call: "", email: "", birthday: "", address: "", major: "", memo: "", field: "개발",  agree: false});
        setMessages("");
    }

    return(
        <div>
        <form onSubmit={handleSubmit}>
            <p>필수 :{" "}
            <input ref={nameRef} name="name" value={form.name} onChange={handleChange} placeholder="이름"/>
            <input ref={callRef} name="call" value={form.call} onChange={handleChange} placeholder="전화번호"/>
            <input ref={emailRef} name="email" value={form.email} onChange={handleChange} placeholder="메일"/>
            <input ref={birthdayRef} name="birthday" value={form.birthday} onChange={handleChange} placeholder="생년월일"/>
            <input ref={addressRef} name="address" value={form.address} onChange={handleChange} placeholder="주소"/>
            </p>
            <p>선택 :{" "}
            <input name="major" value={form.major} onChange={handleChange} placeholder="학과"/>
            <input name="memo" value={form.memo} onChange={handleChange} placeholder="한 줄 소개"/>
            <select name="field" value={form.field} onChange={handleChange}>
                <option>개발</option>
                <option>디자인</option>
                <option>기획</option>
            </select>
            <label>
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange}/>
                소식 받기
            </label>
            <button type="submit" onSubmit={handleSubmit}>등록</button>
            </p>
        </form>
            {messages && <p>{messages}</p>}
        <input value={query} onChange={(c) => setQuery(c.target.value)} placeholder="이름으로 찾기"/>
        <p>
            {result.length}명 / 전체 {members.length}명
        </p>
        <ul>
            {
                result
                .map
                (
                    (c) =>
                    (
                        <li key={c.id}>이름 : {c.name} ({c.call}) 메일 : {c.email} [{c.field}] 생일 : {c.birthday} 주소 : {c.address} 학과 : {c.major} 소개 : {c.memo ? c.memo : "-"} {c.agree ? "(소식 받음)" : ""}</li>
                    )
                )
            }
        </ul>
        </div>
    )
}

export default Club;