const searchBtn = document.querySelector('#searchBar button');
const searchInput = document.getElementById('searchName');
const pokemonImg = document.getElementById('pokemonImg');

async function fetchPokemon(nameOrId) {
  const name = nameOrId.toLowerCase().trim();

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!res.ok) throw new Error('Pokémon not found');
    const data = await res.json();

    // Sprite — prefer the official artwork, fall back to default
    const sprite =
      data.sprites.other['official-artwork'].front_default ||
      data.sprites.front_default;

    pokemonImg.src = sprite;
    pokemonImg.alt = data.name;

    console.log('Name:',    data.name);
    console.log('ID:',      data.id);
    console.log('Height:',  data.height);
    console.log('Weight:',  data.weight);
    console.log('Types:',   data.types.map(t => t.type.name));
    console.log('Stats:',   data.stats.map(s => `${s.stat.name}: ${s.base_stat}`));

  } catch (err) {
    console.error(err.message);
    pokemonImg.src = '';
    pokemonImg.alt = 'Not found';
  }
}

searchBtn.addEventListener('click', () => {
  if (searchInput.value) fetchPokemon(searchInput.value);
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && searchInput.value) fetchPokemon(searchInput.value);
});