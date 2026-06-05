const express = require("express"); 
const app = express();
const cors = require('cors');//permite que qualquer site ou domínio acesse a sua API.
app.use(cors());//faz com que o app use o cors.
let lista = require('./produto.json');          
app.use(express.json()); 
const fs = require('fs'); 

//os : avisam ao Express que a palavra id não é um texto fixo, mas sim uma "caixa vazia"
    app.post('/produtos', (req, res) => {//req == requisições (pedidos do cliente)  res == respostas (retornos do servidor)
        const {nome, id, preco, categoria, estoque} = req.body //capturara e organizar os dados que o cliente enviou.

        const novoProduto = {
            nome,
            id,
            preco,
            categoria,
            estoque
        };
    lista.produtos.push(novoProduto)//salvar o novoProduto na memoria
    const dadosFormatados = JSON.stringify(lista, null, 2);
    fs.writeFileSync('produto.json', dadosFormatados);
    
    res.status(201).json(novoProduto)//201 (Created) novoProduto imrpimir para o usuario
    });


app.delete('/produtos/:id', (req, res) => {
    const mapearId = Number(req.params.id);//O Express armazena parâmetros da URL em req.params
    const excluirId = lista.produtos.findIndex(produto => produto.id === mapearId);//findIndex so vai parar quando o produto.is for igual a const mapearId
//O método findIndex() do JavaScript retorna o índice do primeiro elemento de um array que satisfizer uma condição de teste fornecida

        if(excluirId > -1){

        const produtoRemovido = lista.produtos[excluirId];

        // 2. Remove o produto da lista
        lista.produtos.splice(excluirId, 1);
        
        const dadosFormatados = JSON.stringify(lista, null, 2);
        fs.writeFileSync('produto.json', dadosFormatados);

            res.status(200).json({ mensagem: "Produto removido com sucesso!",
            produto: produtoRemovido
            });
        }
        else {
            res.status(404).json({ mensagem: "Produto não encontrado!" });
        }
});


app.listen(3000,() => {
    console.log("Servidor funcionando")
    console.log("http://localhost:3000/")
});



/* GET: Você lê as informações de uma ficha.
POST: Você cria uma ficha nova e coloca no arquivo.
PUT: Você substitui uma ficha antiga por uma inteiramente nova.
DELETE: Você joga no lixo uma ficha do arquivo.
FETCH: É o mensageiro que leva o seu pedido de mexer na ficha até o arquivo. */