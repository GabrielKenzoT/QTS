const express = require("express"); // Importando o express
const app = express(); // Iniciando o express

app.listen(8080, function (erro) {
    if (erro) {
        console.log("Ocorreu um erro.");
    } else {
        console.log("Servidor iniciado com sucesso!");
    }
})

app.set('view engine', 'ejs');
app.get("/", function (req, res) {
    res.render("index");
})
app.get("/perfil", function (req, res) {
    res.render("perfil");
})

app.get("/videos", function(req, res) {
    var videos = [
        {titulo: "Mundo Fictício", tempo: 33233},
        {titulo: "A revolta Computador", tempo: 40000},
        {titulo: "O mundo perdido", tempo: 28300},
        {titulo: "A vida de Staless", tempo: 37608}
    ];
    // Se a requisição pedir JSON (API/teste), devolve JSON
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(200).json(videos);
    }
    res.render('videos', { video: videos });
});


// Define o uso da pasta "public" para usos de arquivos estáticos
app.use(express.static("public"));

module.exports = app;