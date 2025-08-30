import './App.css';
import { useEffect, useState } from 'react';

function App() {
    const [pokemon, setPokemon] = useState([]);
    const URL = 'https://pokeapi.co/api/v2/pokemon?limit=20';

    useEffect(() => {
        fetch(URL)
            .then((res) => res.json())
            .then((data) => {
                setPokemon(data.results)
                console.log(data);
            })
            .catch((error) => console.error('Error fetching Pokemon:', error));
    }, []);

    const getPokemonImage = (id) => {
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    };

    return (
        <div className="App">
            <div className="pokemon-cards-container">
                {pokemon.map((poke, index) => (
                    <div key={poke.name} className="pokemon-card">
                        <img
                            src={getPokemonImage(index + 1)}
                            alt={poke.name}
                            className="pokemon-image"
                        />
                        <h3>{poke.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
