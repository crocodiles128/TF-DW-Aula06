import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (request, response) => {
 response.send('Servidor funcionando');
});




app.get('/api/get', (req, res) => {
    res.query; 
    res.status(200).json({
        mensagem: "Info recebida",
        parametros: req.query
    });
    console.log(req.query);
});


app.post('/api/post', (req, res) => {
    const dadosRecebidos = req.body;

    console.log(dadosRecebidos);
    res.status(201).json({
        mensagem: "Dados recebidos com sucesso!",
        dados: dadosRecebidos
    });
});



app.listen(3000, () => {
 console.log('Servidor rodando na porta 3000');
});
