//4º passo: criar o método PUT
// Agora o usuário poderá atualizar um pedido existente
const http = require('http');
const url= require('url');


let pedidos = [
    {
        id: 1,
        cliente: 'Yasmim',
        produto: 'Hamburguer',
        status: 'Pendente'
    }
]
const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/JSON');

    const urlCompleta = url.parse(req.url, true);
    
    const rota = urlCompleta.pathname;
    const metodo = req.method;

    // MÉTODO GET
    if (rota === '/pedidos' && metodo === 'GET') {
        res.end(JSON.stringify({
            mensagem: 'Lista de pedidos',
            dados: pedidos
        }));
        return;
    }

    // MÉTODO POST
    if(rota === '/pedidos' && metodo === 'POST'){
        let body = '';


        req.on('data', parte => {
            body += parte;
        });

        req.on('end', () => {
            const novoPedido = JSON.parse(body);
            pedidos.push(novoPedido);

            res.statusCode = 201;
            res.end(JSON.stringify({
                mensagem: 'Pedido criado com sucesso',
                dados: novoPedido
            }));
        });
        return;
    }

    // MÉTODO PUT

    res.statusCode = 404;
    res.end(JSON.stringify({
        mensagem: 'Rota não encontrada'
    }));
});
server.listen(3000, () => {
    console.log('Server running in http://localhost:3000');
});