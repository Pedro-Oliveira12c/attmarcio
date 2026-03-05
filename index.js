const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// Configuração da conexão com o banco de dados
const db = mysql.createConnection({
    host: 'benserverplex.ddns.net',
    user: 'alunos', // Altere se o seu usuário for diferente
    password: 'senhaAlunos', // Insira sua senha do banco
    database: 'web_03mc'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Conectado ao banco de dados web_03mc.');
});

// 1. Rota para mostrar os produtos cadastrados (GET)
app.get('/api/itens', (req, res) => {
    const sql = 'SELECT * FROM meus_cadastros_projeto';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. Rota para cadastrar os produtos (POST)
app.post('/api/itens', (req, res) => {
    const { nome, tipo, descricao } = req.body;
    const sql = 'INSERT INTO meus_cadastros_projeto (nome, tipo, descricao) VALUES (?, ?, ?)';
    db.query(sql, [nome, tipo, descricao], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).json({ mensagem: 'Item cadastrado com sucesso!', id: result.insertId });
    });
});

// 3. Rota para apagar um produto (DELETE)
app.delete('/api/itens/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM meus_cadastros_projeto WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ mensagem: 'Item apagado com sucesso!' });
    });
});

const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});