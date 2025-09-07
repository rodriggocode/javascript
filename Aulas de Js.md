### Variaveis
	 let
	 var
	 const
- Var:  E usada para declarar variáveis que podem mudar de valor e tem escopo global ou de função
   `for(var i = 0; i < 3; i++){var nomeVar = "rodrigo"; console.log(i dentro do for", i)} console.log("Nome var:" nomevar) `
   -- Aqui como tem o var, ele vai aparece no final o nome rodrigo, mas se eu mudar para let, ele nao aparece mais.
   -- entao pra let funcionar, ela tem que ser chamada dentro do bloco for ou qualquer outro bloco. 
   
- Let:  E usado para declarar variáveis que podem mudar de valor e o tipo. Ela tem o escopo de bloco
	`let name`
	
- Const: Uma variável que não muda seu valor, CPF, data de nascimento e no momento da declaração do const, eu já tenho que atribuir um valor pra ele. 
	`const cpf;`
### Tipos de dados
	string
	 int
	 float
	 boolean
	 null
	 undefind
- Se bem que em javascript não tem essa questão de tipagem
-  String: Serve para textos "dsfsdfsdfsdfsdfdsf" ou `aqui mais ${variavel}` 'sdfsdfsdfsdfsdf'
	-temos essas três formas de declarar um string dentro do js usando o console.log()
- Int: Servem para números inteiros 
	-`let idade = 10`
- Float: Servem para números reais, que são quebrados 1.50
	-`let salario = 9.600`
- Boolean: Serve para receber dois valores `true` que quer dizer verdadeiro, ou `false` que quer dizer falso
	-`let casado = false`
- Null: Um valor nulo, a variável não vai receber nada, eu ainda nao passei um valor pra ela. um valor vazio
	`let iscadado = null`
- Undefined: Quando ainda nao foi definido um valor
	`let telefone;`
- Conversão
	 `let numero = 1;
     `let stringNumero = String(numero`
     `let stringNumero = "123"`
     `let stringNumeroNumero = Number(stringNumero);`
     `let stringNumero = (10).toString();`
- array -> Uma lista de dados do mesmo tipo
   `let frutas = ['manga', 'abacate', 'caju']`
- Objeto: Recebe vários valores e tipos
   `let pessoa{nome: "rodrigo", idade: 31, altur: 1.70, casado: true}`
--- existe também array de objetos aqui no javascript 
### Operadores
-  + somar
-  - subtração
-  * multiplicação 
-  / divisão ou resto 
-  ++ incremento  soma mais um `let count = 0; count ++;`
-  -- decremento  tira  menos um `let count = 10; count --;`
-  ** raiz quadrada 
-  += mais igual
-  -= menos igual

### Fluxo de Controle
- if (se) 
   `if(idade > 10){}// se idade for maior que 10 acontece algo`
- else (senao)
  `else{se nao for vai acontecer outr coisa`
- else if (senao se) 
  ` else if(idade == 17){quase perto da maior idade}`
- operador ternario
  `console.log(1 == "1" ? "igual" : "diferente)?`
```js
if(idade > 18){
	console.log('Maior de Idade');
}else if(idade == 17){
	console.log('Quase maior de idade');
}else{
	console.log('Menor de Idade');
}
```

Switch(Escolha)
```js
	let idade = 25
	switch(idade){
		case 12:
			console.log('nao');
			break;
		case 13:
		    console.log('nao tmb');
		    break;
		case 25:
		    console.log('Certou');
		    break;
		default:
			console.log('Option invalid!');
	}
```

### Estrutura de Repetição
- For (Para) -> ele vai percorrer o bloco de código, ate que chegue no resultado definido que true ou false
- While(Enquanto) -> Enquanto a condição não for satisfeita, ele vai executar o bloco de código. 
- Do While -> Aqui primeiro ele verifica a condicao e depois executa o bloco de codigo. 
- For...In -> mais usado para percorrer arrays 

```js
	for(let i = 0; i < 5; i ++){
		console.log(`Iteracao ${i}`);
	}
	// enquanto tal coisa...
	let i = 0;
	while(true){
		console.log("Execute loop")
		i++;
	}
```

### ForEach and Map
- Os dois recebem um função de callback, que recebe uma função de valor no primeiro parâmetro, e um index no segundo.
- so que o map recebe((value, index) =>);
- o ForEach((value)=>);  percorre por cada um e quando nao tem um valor, ele retorna undefined e o map retonar as mesma coisa.
- o map cria um novo array e retorna alguma coisa,  mesmo que tenha um undefined ele retorna um array
- o forEach, a gente usa para percorrer 
```js
const myArrayMap = [1, 2, 3, 5];

const myArrayForEach = [
	{id: 1, nome: "Alexia Kattah"},
	{id: 2, nome: "Rodrigo Martins"},
	{id: 3}
];
const result = myArrayMap.map((value, index) => value * 2);
console.log('resultado: ', result);

const result2 = myArrayForEach.forEach((value) => console.log(value.name));
```

### Operadores Logicos
- && (AND) (E) -> aqui os dois lados tem que ser verdadeiro = true. quero uma caneta VERMELHA E UMA AZUL. ENTÃO EU TENHO QUE COMPRAR AS DUAS, SÓ UMA OU OUTRA NÃO DA CERTO
- || (OR) (OU) -> ou um o outro tem que ser verdadeiro = true EU QUERO UMA CANETA AZUL OU UMA VERMELHA, AQUI SE EU COMPRAR UMA E NÃO TIVER A OUTRA, EU ACEITO PQ ATENDEU UMA DAS CONDIÇÕES
-  ! (NOT) (NÃO) ->  AQUI ELE CONVERTE, O QUE E VERDADEIRO ELE RESPONDE COMO FALSO, O QUE E FALSO ELE RESPONDE COMO VERDADEIRO.
-  == compara os valore sao iguais
-  === compara os valores e se sao do mesmo tipo.
```JS
if(idade > 18 && titulo = true){
	console.log('Pode votar')
}
```
### Operadores de Comparacao
- = (Atribuicao)
- == (Igualdade)
- != (Desigualdade) diferente aqui se nao me engano que ele converte ali onde ta o NOT
-  >  (Maior que)
-  >= (Maior ou Igual)
- < (Menor que)
- <= (Menor ou Igual)

### Funções
-- Funções sao blocos de códigos reutilizados em outras parte do código, basta chamar ela colocando o nome seguido de ()
-- As funções pode retornar ou não alguma coisa, e elas podem ter ou não parâmetros, parâmetros quando for declarada variáveis dentro dos() soma(n1, n2) e quando for chamar a função soma(10, 2) passo os valores.
-- Outra coisa, no javascript tem quase 10000 forma de escrever funções, função normal, arrow function, função anonima, função assíncrona.
```js
	// void-(vazio) quando a funcao nao retorna nada
	// return = quando a funcao retona algo
	function verificaseEMaiorDeIdade(idade){
		return idade >= 18;
	}
	
	// arrow function
	const name = () =>{
	}
	
	let somar = (a, b) => {
		let result = a + b;
		return resul;
	}
```

### Requisições
-  JSON.parse() -> Recebe uma string de um json `'{"name": "rodrigo", "idade": 31}'`
		evai transformar em um json real `{name:"rodrigo", idade:31}`
- ```javascritp
	  let pessoa = JSON.parse('{"nome": "rodrigo", "idade": 31}');
  ```
- JSON.stringify() -> Ela e o inverso da função parse, aqui eu passo um json e ele transforma em string
     `JSON.stringify({nome: "rodrigo", idade: 31})`
	    ele retorna uma string
- Callbacks  -> E uma função js que eu vou criar, e mandar essa função para uma outra execução que geralmente assíncrona, e um função que eu crio pra "pegar informações" e quando terminar, ela vai passar pra outra que esta esperando esses dados/informações.
	 ```js
		 function alertar(){
		 }
		 setTimeout(alertar, 2000); // aqui ele vai esperar esse tempo dois segundo, e depois dos dois segundos, ele vai mandar a informacao que ta dentro da funcao
	 ```
- Promises -> promessa quando eu faco uma função assíncrona, ele fica esperando uma promessa ou seja, as informações. então quando tudo estiver completo, ele ira cumprir a promessa liberando os dados. Eu posso ter o resultado, nunca ter um resultado, ou daqui algum tempo vou ter um resultado ou ele vai da uma falha no engano
	- pendente-> ainda to aguardando | resolve -> resolvido, reject -> rejeitada(nao deu certo)
	```Js
	const coffee = new Promise((resolve, reject) => {
		resolve({ message: "Joao concluiu a promess"})
		// se aqui for reject cai no .catch
		// resolve cai no .then
	})
	coffe.catch(()=>{
		console.log("Error")
	}) // retorna um callback de um reject, quando da errado
	coffe.finaly(()=>{
		console.log()
	}) // mostra a promise de qualquer jeito
	coffe.then((resolve) => {
		console.log("Resolvido");
	}).catch((reject) =>{
		console.log("se der um erro", reject);
	  });// a promise concluida
	```
### Async Await
```js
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
  try { // tem que ta dentro de um bloco try catch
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
```