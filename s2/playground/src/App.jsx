import { useState } from "react";
import Countdown from "./day06/Countdown";
import MemoBox from "./day06/MemoBox";
import TitleCounter from "./day06/TitleCounter";
import UserLoader from "./day06/UserLoader";
import ReLoader from "./day06/ReLoader";
import Notices from "./day06/Notices";

function App()
{
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [readIds, setReadIds] = useState
  (
    () =>
    {
      const saved = localStorage.getItem("notices");
      return saved ? JSON.parse(saved) : [];
    }
  );

  function handleReset()
   {
      setReloadKey((prev) => prev + 1);
      setLoading(true);
      setError("");
      setReadIds([]);
   }

   function handleSelect(id)
    {
      setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }

  return (
    <>
    <TitleCounter />
    <UserLoader />
    <Countdown />
    <MemoBox />
    <hr />
    <ReLoader onReset={handleReset} setNotices={setNotices} setLoading={setLoading} setError={setError} reloadKey={reloadKey} loading={loading} error={error} setSeconds={setSeconds} seconds={seconds} />
    <Notices notices={notices} onSelected={handleSelect} readIds={readIds}/>
    </>
  );
}

export default App;