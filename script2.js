const formCadastro = document.getElementById("Alunoes");
const apiURL = "http://localhost:5072/api/Alunoes";
const apiURLTurmas = "http://localhost:5072/api/Turmas";
const divCards = document.getElementById("cards");

async function buscarAlunoes() {
  try {
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();
    divCards.innerHTML = "";

    dados.forEach((dados) => {
      //criar eleentos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<h2>${dados.nome}</h2>
                        <p>Id: ${dados.id}</p>
                        <p>TurmaId: ${dados.nomeTurma}</p>`;

      divCards.appendChild(card);
    });

    async function buscarTurma() {
      try {
        const response = await fetch(apiURLTurmas);
        if (!response.ok) throw new Error("Falha ao carregar as turmas");

        const Turma = await response.json();

        console.log("Turma encontrada", dados);

        const selectTurma = document.getElementById("Turma");
        Turma.forEach((dado) => {
          const option = document.createElement("option");
          option.value = dado.id;
          option.textContent = dado.nome;
          console.log(option)
          selectTurma.appendChild(option);
        });
      } catch (error) {
        console.error(error);
      }
    }
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}
async function cadastrarAlunoes(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const matricula = document.getElementById("matricula").value;
  const turmaId = document.getElementById("turmaId").value;
  try {
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nome,
        matricula: matricula,
        turmaId: turmaId,
      }),
    });
    console.log("Resposta da API:", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar a Aluno");
    }
    //const dados = await resposta.json();
    //console.log("Turma cadastrada com sucesso:", dados);
    formCadastro.reset();
    await buscarAlunoes();
  } catch (error) {
    console.log("Erro ao cadastrar a Turma:", error);
  }
}
formCadastro.addEventListener("submit", cadastrarAlunoes);
buscarAlunoes();
buscarTurma();
