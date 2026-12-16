function Panel({ title, children })
{
    return (
        <search>
            <h2>{title}</h2>
            {children}
        </search>
    )
}

export default Panel;