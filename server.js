const express = require('express');
const app = express();
const receitasRoutes = require('./routes/receitas'); // Importa as rotas que criamos

// Middleware para permitir que o Express entenda JSON no corpo das requisições (body)
app.use(express.json());

// Definindo a rota base para receitas
// Isso significa que todas as rotas em receitas.js começarão com /receitas
app.use('/receitas', receitasRoutes);

// Rota de teste simples para verificar se o servidor está online
app.get('/', (req, res) => {
    res.send('API de Receitas Rodando com Sucesso! 🚀');
});

// Configuração da porta
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`==========================================`);
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Pressione Ctrl + C para parar o servidor`);
    console.log(`==========================================`);
});