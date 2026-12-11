  exports.handler = async function () {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Chave do TMDB não configurada na Netlify." }),
    };
  }

  try {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${encodeURIComponent(apiKey)}&language=pt-BR&page=1`;
    const resposta = await fetch(url);

    if (!resposta.ok) {
      return {
        statusCode: resposta.status,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: `Erro ao consultar o TMDB: ${resposta.status}` }),
      };
    }

    const dados = await resposta.json();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    };
  } catch (erro) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Falha interna na função." }),
    };
  }
};