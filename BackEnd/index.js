const express = require('express')
const app = express()

const hostname = 'localhost'
const port = 3000

require('dotenv').config()
const cors = require('cors')
const conn = require('./db/conn.js')

const produtoController = require('./controller/produto.controller.js')
const compraController = require('./controller/compra.controller.js')
const usuarioController = require('./controller/usuario.controller.js')

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())

app.post('/compra', compraController.cadastrarCompra)
app.get('/compra', compraController.listarCompra)
app.get('/compra/:id', compraController.buscarPorId)
app.put('/compra/:id', compraController.atualizarCompra)
app.delete('/compra/:id', compraController.apagarCompra)
app.post('/produto', produtoController.cadastrarProduto)
app.get('/produto', produtoController.listarProduto)
app.get('/produto/:id', produtoController.buscarPorId)
app.put('/produto/:id', produtoController.atualizarProduto)
app.delete('/produto/:id', produtoController.apagarProduto)
app.post('/usuario', usuarioController.cadastrarUsuario)
app.get('/usuario', usuarioController.listarUsuario)
app.get('/usuario/:id', usuarioController.buscarPorId)
app.put('/usuario/:id', usuarioController.atualizarUsuario)
app.delete('/usuario/:id', usuarioController.apagarUsuario)

app.get('/', (req, res) => {
    res.status(200).json({message: 'aplicação rodando!'})
})

conn.sync()
    .then(() => {
        app.listen(port, hostname, () => {
            console.log(`servidor rodando em http://${hostname}:${port}`)
        })
    })
    .catch((err) => {
        console.error('não foi possivel rodar o servidor!', err)
    })