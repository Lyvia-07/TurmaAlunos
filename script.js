
//codigo padrão fetch

const formCadastro = document.getElementById("informacoes")
const apiURL = "http://localhost:5072/api/Turmas";
const divCards = document.getElementById("cards")

async function buscarTurma() {
    try{
        const resposta = await fetch(apiURL);
        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
    
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";

         dados.forEach(dados => {
        //criar eleentos HTML para exibir os dados 
       let card = document.createElement("div");
       card.classList.add("card")
       card.innerHTML = `<h2>${dados.nome}</h2>
                        <p>AnoLetivo: ${dados.anoLetivo}</p>
                        <p>Id: ${dados.id} anos</p>`;                                       
                        
        divCards.appendChild(card);

        
    });

} catch (error){
    console.log("Erro ao buscar os dados:", error);
}}
async function cadastrarTurma(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const anoLetivo = document.getElementById("anoLetivo").value;
   try{
    const resposta = await fetch(apiURL, {
        method: "POST",
        headers:{
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            nome: nome,
            anoLetivo: anoLetivo
        })
       });
       console.log("Resposta da API:", resposta);
       if(!resposta.ok){
        throw new Error ("Erro ao cadastrar a Turma");
       }
       //const dados = await resposta.json();
       //console.log("Turma cadastrada com sucesso:", dados);
       formCadastro.reset();
       await buscarTurma();
    
   } catch(error){
    console.log("Erro ao cadastrar a Turma:", error);
   }

}
formCadastro.addEventListener("submit", cadastrarTurma);
buscarTurma();