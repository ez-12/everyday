import { useState } from "react"

function NameInput()
{
    console.log("NameInput 그린다");

    const [name, setName] = useState("");
    
    function handleChange(e)
    {
        setName(e.target.value);
    }
    
    return (
        <div>
            <input value={name} onChange={handleChange} />
            <p>안녕하세요, {name}님</p>
        </div>
    )
}

export default NameInput;