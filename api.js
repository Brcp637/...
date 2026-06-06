const API = "https://pokeapi.co/api/v2/pokemon";

export async function getCharacters() {
	try {
		const responses= await fetch(API);
		const data = await res.json();
		return data.result
	} catch (error) {
		console.error(error);
		return null;
	}
}