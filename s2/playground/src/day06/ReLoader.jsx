import { useEffect } from "react";

function ReLoader({ reloadKey, loading, error, onReset, seconds, setSeconds, setLoading, setNotices, setError })
{
    useEffect
    (
        () =>
        {
            async function load()
            {
                try
                {
                    const response = await fetch("data/notices.json");

                    if (!response.ok)
                    {
                        throw new Error(`상태 코드 ${response.status}`);
                    }
                    
                    const data = await response.json();

                    setNotices(data);
                    setSeconds(0);
                }
                catch (err)
                {
                    setError(`불러오지 못했습니다 (${err.message})`);
                }
                finally
                {
                    setLoading(false)
                }
            }
            load();
        }, [reloadKey]
    );

    useEffect
    (
        () =>
        {
            if (loading) return;

            const id = setInterval
            (
                () =>
                {
                    setSeconds((prev) => prev + 1);
                }, 1000
            );

            return () => clearInterval(id);
        }, [loading, reloadKey]
    )

    if (loading) return <p>불러오는 중...</p>
    if (error) return <p>{error}</p>

   return (
    <div>
    <p><button onClick={onReset}>다시 불러오기</button>불러온지{seconds}초</p>
    </div>
   )
}

export default ReLoader;