// =========================================================
// TMDB.JS — Mostra filmes populares vindos da API do TMDB
// =========================================================

const TMDB_CHAVE = "ecfd6058eb1b457c3e347fba4a3b1e18";
const TMDB_IMAGENS = "https://image.tmdb.org/t/p/w342"; // endereço base das imagens
const areaPopulares = document.querySelector("#populares");

async function carregarPopulares() {
    try {
        // fetch = "vai até esse endereço e traz a resposta"
        const resposta = await fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_CHAVE}&language=pt-BR&page=1`
        );

        if (!resposta.ok) {
            throw new Error("Erro " + resposta.status);
        }

        const dados = await resposta.json();
        areaPopulares.innerHTML = ""; // limpa o "Carregando..."

        dados.results.slice(0, 10).forEach(function (filme) {
            if (!filme.poster_path) return; // pula filmes sem pôster

            const cartao = document.createElement("article");
            cartao.className = "poster-card";

            const imagem = document.createElement("img");
            imagem.src = TMDB_IMAGENS + filme.poster_path;
            imagem.alt = "Pôster de " + filme.title;
            imagem.loading = "lazy";

            const titulo = document.createElement("h3");
            titulo.textContent = filme.title;

            const ano = document.createElement("small");
            ano.textContent = filme.release_date ? filme.release_date.slice(0, 4) : "";

            cartao.append(imagem, titulo, ano);
            areaPopulares.appendChild(cartao);
        });

    } catch (erro) {
        areaPopulares.textContent = "Não foi possível carregar os filmes agora.";
        console.error(erro);
    }
}

carregarPopulares();