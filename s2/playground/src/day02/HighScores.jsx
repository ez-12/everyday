const scores = [95, 72, 88, 60]

function HighScores()
{
    return(
        <ul>
            {
                scores
                .filter
                (
                    (u) => u >= 80
                )
                .map
                (
                    (u) =>
                        <li key={u}>{u}</li>
                )
            }
        </ul>
    );
}

export default HighScores;