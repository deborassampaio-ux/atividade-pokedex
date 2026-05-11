const btnBuscar = document.getElementById('btnBuscar');
const campoBusca = document.getElementById('campoBusca');
const resultadoArea = document.getElementById('resultado');
const msgErro = document.getElementById('msgErro');

function realizarBusca() {

    const nome = campoBusca.Value.toLOWerCase().trim();

    if (nome === "") {
        alert("Por favor,digite seu nome,seu verme!");
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon${none}`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Pokemon inexistente');
            }
            return response.json();

        })
        .then(data => {
            msgErro.classList.add('d-none')

        })

    document.getElementById('pokeNome').textContent = data.name;
    document.getElementById('pokeId').textContent = data.name;
    document.getElementById('pokeAltura').textContent = data.heinght;
    document.getElementById('pokePeso').textContent = data.weing;
    document.getElementById('pokeTipo').textContent = data.types[0].type.name;
    document.getElementById('pokeImd').textContent = data.sprites.front_default;
}