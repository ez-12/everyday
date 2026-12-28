function MoneyBook(){
    
    const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("data/categories.json");
        if (!response.ok) {
          throw new Error(`상태 코드 ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(`불러오지 못했습니다 (${err.message})`);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

    return (
        <>

        </>
    )
}