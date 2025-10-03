// Agenda de Contatos Pessoal

const express = require("express");
const app = express();
const port = 3000;

// Usa o 'let' para que seja possível modificar o array 
let arrContato = [
    {id: 1, nome: "Luiza", email: "lu@email.com", telefone: 912404798},
    {id: 2, nome: "Laura", email: "la@email.com", telefone: 919943798},
    {id: 3, nome: "Letícia", email: "le@email.com", telefone: 99374798},
    {id: 4, nome: "Vitória", email: "Vih@email.com", telefone: 8756343798},
];

// Variável para controlar o próximo ID a ser atribuído
let proximoid = 5;

// "Ensina" o Express a ler e interpretar o formato JSON no corpo das requisições.
app.use(express.json());

// --- ROTAS GET ---

// Get lista todos os contatos
app.get("/contatos", (req, res) => {
    res.status(200).json(arrContato);
});

// !!! CORREÇÃO DE ORDEM !!!
// A rota específica (/buscar) deve vir ANTES da rota genérica (/:id)

// GET /contatos/buscar?nome=termo - implementa uma busca que retorna todos os contatos cujo nome contenha o termo pesquisado.
// Esse código é uma máquina de filtragem. Ela pega uma palavra-chave, examina uma coleção inteira de itens, e cria uma nova coleção apenas com os itens que correspondem àquela palavra-chave.
app.get("/contatos/buscar", (req, res) => {
    const termoBusca = req.query.nome;

    if (!termoBusca) {
        return res.status(400).json({ erro: "É necessário fornecer um termo de busca no nome." });
    }

    // Filtra o array de contatos, convertendo ambos os nomes para minúsculas para uma busca case-insensitive
    const resultado = arrContato.filter(c => 
        c.nome.toLowerCase().includes(termoBusca.toLowerCase())
    );
    
    res.status(200).json(resultado);
});


// Get para buscar um contato por ID
app.get("/contatos/:id", (req, res) => {
    // Pega o número variável que o usuário digita na URL para dizer qual contato específico ele quer ver.
    const id = parseInt(req.params.id); // o parseInt converte a string para número

    // Essa linha procura o contato com o ID correspondente
    const contato = arrContato.find(c => c.id === id);

    if (!contato) {
        // Retorna 404 Not Found se o contato não for encontrado
        return res.status(404).json({ erro: "Contato não encontrado." });
    }

    // Retorna 200 OK com o contato encontrado
    res.status(200).json(contato);
});


// --- OUTRAS ROTAS ---

// Rota para adicionar um novo contato = POST
app.post("/contatos", (req, res) => {
    const { nome, email, telefone } = req.body;

    // Validação simples dos dados de entrada
    if (!nome || !email || !telefone) {
        return res.status(400).json({ erro: "Nome, email e telefone são obrigatórios." });
    }

    const novoContato = { id: proximoid, nome, email, telefone };
    
    // Incrementa o ID para o próximo
    proximoid++;
    arrContato.push(novoContato);

    // Retorna 201 Created - com o novo contato
    res.status(201).json(novoContato);
});


// Atualizar um contato por ID
// O código encontra a posição de um contato pelo ID dele, cria um novo contato com as informações atualizadas e o coloca no lugar do antigo, substituindo-o completamente.
app.put("/contatos/:id", (req, res) => {
    const id = parseInt(req.params.id);  // transforma o id da URL (string) em número
    const { nome, email, telefone } = req.body;
    const index = arrContato.findIndex(c => c.id === id); // essa linha procura o contato com o ID correspondente

    if (index === -1) {
        // Retorna "404 Not Found" se o contato não for encontrado
        return res.status(404).json({ erro: "Contato não encontrado." });
    }
    
    // Atualiza os dados do contato
    const contatoAtualizado = { id, nome, email, telefone };
    arrContato[index] = contatoAtualizado;

    // Retorna "200 OK" com o contato atualizado
    res.status(200).json(contatoAtualizado);
});

// Deletar um contato por ID 
app.delete("/contatos/:id", (req, res) => {
    const id = parseInt(req.params.id); // primeiro pega o id que a gente tem que remover
    const index = arrContato.findIndex(c => c.id === id); //procura onde está o contato com esse ID

    // se o index for -1, significa que não encontrou o contato (não encontrou o ID exato)
    if (index === -1) {
        return res.status(404).json({ erro: "Contato não encontrado." });
    }
    
    // Remove o contato do array
    arrContato.splice(index, 1); // splice é a ferramenta que "corta" um item para fora da sua lista. Você diz para ela onde cortar (index) e quantos itens cortar (1).

    // Retorna 204 No Content, indicando sucesso sem corpo na resposta
    res.status(204).send();
});


// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});