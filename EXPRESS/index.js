//iniciar o express

const express = require("express");
const app = express();

//importação ejs
app.set("view engine", "ejs");

//Define pasta public para arquivos estaticos
app.use(express.static('public'))

//criação de rota

// app.get("/", function(req, res){
//     res.send("<h1>Bem vindo ao site QTS</h1>");
// })

// //criação de rosta
// app.get("/perfil", function(req, res){
//     res.send("<h1>Bem vindo a tela de usuario </h1>");
// })

app.get("/", function(req, res){
    res.render("index");
});

//criação de rota
app.get("/perfil", function(req, res){
    res.render("perfil");
});

//rota produtos com parametros
app.get("/produtos/:produto", function(req,res){
    produto = req.params.produto
    res.render("produtos",{
        produto:produto
    });
});

//criar rota pedidos com array produtos
app.get("/pedidos", function(req, res){
    var produtos = [
        {nome: 'Computador', preco: 4000},
        {nome: 'Tablet', preco: 2500},
        {nome: 'Iphone', preco: 4000},
        {nome: 'Mouse', preco: 300}
    ]
    res.render("pedidos", {
        produtos: produtos
    });
    //Devolve o status 200 para fazer o teste de integração
    res.status(200).json(pedidos);
});

module.exports = app;


//iniciar servidor
app.listen(8080, function(erro){
    if(erro){
        console.log("Ocorreu um erro!");
    }
    else{
        console.log("Servidor iniciado com sucesso!");
    }
});