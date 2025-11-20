const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(bodyParser.json());

let tvs = {}; 

app.post('/api/ping', (req, res) => {
    const { id, nome, conteudo } = req.body;
    tvs[id] = { id, nome, conteudo, lastSeen: Date.now(), status: 'online' };
    res.json({ command: 'continue' });
});

app.get('/api/status', (req, res) => {
    const now = Date.now();
    const listaTvs = Object.values(tvs).map(tv => {
        if (now - tv.lastSeen > 60000) tv.status = 'offline';
        else tv.status = 'online';
        return tv;
    });
    res.json(listaTvs);
});

app.get('/player', (req, res) => res.sendFile(path.join(__dirname, 'player.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'dashboard.html')));

// Configuração de Porta Dinâmica (CHAVE para a Nuvem)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));