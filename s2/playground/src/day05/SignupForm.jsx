import { useState } from "react";

function SignupForm()
{
    const  [form, setForm] = useState({ name: "", email: "" });
    const [sent, setSent] = useState(false);

    function handleSubmit(e)
    {
        e.preventDefault();
        setSent(true);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="이름" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value})} />
            <input placeholder="이메일" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value})} />
            <button type="submit">신청</button>
                {
                    sent &&
                    (
                        <p>
                            신청 했습니다 : {form.name} ({form.email})
                        </p>
                    )
                }
        </form>
    )
}

export default SignupForm;