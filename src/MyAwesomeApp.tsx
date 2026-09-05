import type { CSSProperties } from "react";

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
		</>
	);
}
