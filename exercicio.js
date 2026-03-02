const idade = 17

const basico = idade >= 18?  'Maior de idade' : 'Menor de idade'

console.log(basico);

// ---------------------------------------------
console.log("--------------------------------------------");
// ---------------------------------------------

const numero = 7

const resultado = numero %2 ==0 ? 'é par' : 'é impar'

console.log(numero);

// ---------------------------------------------
console.log("--------------------------------------------");
// ---------------------------------------------

const nota = 6.5

const situacao = nota >= 7 ? 'Aprovado' : nota >= 5 ? "Recuperacao" : 'Reprovado'
console.log(situacao);

// ---------------------------------------------
console.log("--------------------------------------------");
// ---------------------------------------------

const valorCompra = 120;

const valorFinal = valorCompra >= 100 ? valorCompra * 0.9 : valorCompra

console.log(valorFinal);

// ---------------------------------------------
console.log("--------------------------------------------");
// ---------------------------------------------
 
const logado = true
const mensagem = logado ?  'Bem-Vindo!': 'Faça login para continuar'

console.log(mensagem);

// --------------------------------------------- 
console.log("--------------------------------------------");
// ---------------------------------------------

const usuarios = [
{ nome: "Ana", ativo: true },
{ nome: "Carlos", ativo: false },
{ nome: "Bruna", ativo: true }
];

const formatado = usuarios.map(usuario => {
    return usuario.ativo ? `${usuario.nome} - Ativco` : `${usuario.nome} - Inativo` 
})

console.log(formatado);
