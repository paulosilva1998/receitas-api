const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Importa a conexão com o banco

// 1. Listar todas as receitas (GET)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM receitas');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar receitas', details: err });
    }
});

// 2. Buscar receita por ID (GET)
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM receitas WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Receita não encontrada' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar receita', details: err });
    }
});

// 3. Inserir nova receita (POST)
router.post('/', async (req, res) => {
    const { nome, descricao, ingredientes, modo_preparo, tempo_preparo, dificuldade } = req.body;
    const sql = 'INSERT INTO receitas (nome, descricao, ingredientes, modo_preparo, tempo_preparo, dificuldade) VALUES (?, ?, ?, ?, ?, ?)';
    
    try {
        const [result] = await db.query(sql, [nome, descricao, ingredientes, modo_preparo, tempo_preparo, dificuldade]);
        res.status(201).json({ id: result.insertId, message: 'Receita criada com sucesso!' });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao inserir receita', details: err });
    }
});

// 4. Atualizar receita (PUT)
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, descricao, ingredientes, modo_preparo, tempo_preparo, dificuldade } = req.body;
    const sql = 'UPDATE receitas SET nome=?, descricao=?, ingredientes=?, modo_preparo=?, tempo_preparo=?, dificuldade=? WHERE id=?';
    
    try {
        await db.query(sql, [nome, descricao, ingredientes, modo_preparo, tempo_preparo, dificuldade, id]);
        res.json({ message: 'Receita atualizada com sucesso!' });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao atualizar receita', details: err });
    }
});

// 5. Deletar receita (DELETE)
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM receitas WHERE id = ?', [id]);
        res.json({ message: 'Receita deletada com sucesso!' });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao deletar receita', details: err });
    }
});

module.exports = router;