export const getFastAPI = async (item: number, q?: string) => {
  const res = await fetch(`http://localhost:8000/items/${item}?q=${q}`);
  const data = await res.json();
  return data;
}