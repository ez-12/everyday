function plansReducer(plans, action)
{
    console.log("reducer:", action.type);
    if (action.type === "added")
    {
        return [...plans, { id: action.id, content: action.content, done: false },];
    }
    if (action.type === "toggled")
    {
        return plans.map((p) => p.id === action.id ? { ...p, done: !p.done } : p,);
    }
    if (action.type === "removed")
    {
        return plans.filter((p) => p.id !== action.id);}
  return plans;
}

export default plansReducer;