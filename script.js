// variavel
let name = "Rodrigo Martins";
var age;
const cpf = "000.888.666.89";

function ola() {
  console.log("Ola");
}

ola();
console.log(cpf);
console.log(`Ola sr ${name}`);

const coffee = new Promise((resolve, reject) => {
  resolve({ message: "Joao quebrou a promessa" });
});
coffee
  .then((resolve) => {
    console.log("Concluido com sucesso!");
  })
  .catch((reject) => {
    console.log("erro", reject);
  });
console.log(coffee);

// asyn await
// todas as vezes que for Promise tem que ter .the, result, reject
// porque pode da certo ou retorna um erro
function getUserGithub() {
  fetch("https://api.github.com/users/rodriggocode")
    .then((result) => {
      result
        .json()
        .then((res) => console.log("result jason", res))
        .catch((e) => console.log("erros", e));
    })
    .catch((error) => {
      console.log("error", error);
    });
}
getUserGithub();

// ele veio pra acabar com essa parte de cima, mas ainda se usa o de cima tambem
async function getUsers() {
  try {
    // trans forma minha funcao assincrona
    const resultado = await fetch(
      "https://api.github.comfb/users/rodriggomartinsss",
    ); // await(espera) por que eu estou esperando ou aguardando uma resposta dessa api
    const resultJson = await resultado.json();
    //console.log("resultado", resultado);
    console.log(resultJson);
  } catch (error) {
    console.log("falaha no engano", error);
  }
}

getUsers();
