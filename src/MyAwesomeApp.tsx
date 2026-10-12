import { useState, type CSSProperties } from "react";
import { getFastAPI } from "./fastAPI.service";

const nombre = "Guillermo";
const apellido = "Cardona";

const favGames = ["Halo", "APEX", "Terraria"];

const objeto = {
	att1: "Valor 1",
	att2: "Valor 2",
	att3: "Valor 3",
};

const myStyles: CSSProperties = {
	backgroundColor: "grey",
	borderRadius: 20,
	padding: 10,
};

export function MyAwesomeApp() {
	const [data, setData] = useState(null);
	const [query, setQuery] = useState("query");

	const fetchData = async () => {
		const result = await getFastAPI(parseInt(query), query);
		setData(result);
	};
	const updateData = async (e) => {
		setData(e.target.value);
		setQuery(e.target.value);
	};

	return (
		<>
			<h1>{nombre}</h1>
			<h3>{apellido}</h3>
			<h3>{favGames.join(", ")}</h3>
			<div style={myStyles}>
				<h1>Values</h1>
				<h2>{objeto.att1}</h2>
				<h2>{objeto.att2}</h2>
				<h2>{objeto.att3}</h2>
			</div>

			<h1>Consume FastAPI</h1>
			<h2>Item 1</h2>
			<input onChange={updateData} placeholder="Value 1" />
			<button onClick={fetchData}>Fetch Data</button>
			{data && (
				<div>
					<h4>Fetched Data:</h4>
					<p>{JSON.stringify(data)}</p>
				</div>
			)}
		</>
	);
}
