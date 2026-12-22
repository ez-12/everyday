import { useState } from "react";

function ProfileForm()
{
    const [form, setForm] = useState({name: "", email: "", city: "서울", agree: false});

    function handleChange(e)
    {
        const { name, value, type, checked } = e.target;
        setForm
        (
            (prev) =>
            (
                {...prev, [name]: type ==="checkbox" ? checked : value}
            )
        );
    }

    return (
        <div>
            <input name="name" value={form.name} onChange={handleChange} placeholder="이름" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="메일" />
            <select name="city" value={form.city} onChange={handleChange} >
                <option>서울</option>
                <option>부산</option>
                <option>대구</option>
            </select>
            <label>
                <input type="checkbox" name="agree" value={form.agree} onChange={handleChange} />
                소식 받기
            </label>
            <p>
                {form.name} · {form.email} · {form.city} · 소식{" "}
                 {form.agree ? "받음" : "안 받음"}
            </p>
        </div>
    )
}

export default ProfileForm;