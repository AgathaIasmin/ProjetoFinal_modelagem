const Produto = require('../model/Produto')

const cadastrarProduto = async(req,res)=>{
    const dados = req.body
    try{
        const valores = await Produto.create(dados)
        res.status(201).json(valores)
    }
    catch(err){
        console.error("não foi possivel cadastrar o produto",err)
        res.status(500).json({message:"não foi possivel cadastrar o produto"})
    }
}

const listarProduto = async (req, res) => {
    try {
        const valores = await Produto.findAll()
        res.status(200).json(valores)
    } catch (err) {
        console.error("não foi possível listar os Produto", err)
        res.status(500).json({ message: "não foi possível listar os Produtos" })
    }
}

const atualizarProduto = async (req, res) => {
    const { id } = req.params 
    const novosDados = req.body 

    try {
        const [numLinhasAfetadas] = await Produto.update(novosDados, {
            where: { idProduto: id }
        }) 

        if (numLinhasAfetadas > 0) {
            // Se a atualização foi bem-sucedida, buscamos o produto atualizado para retornar
            const produtoAtualizado = await Produto.findByPk(id) 
            res.status(200).json(produtoAtualizado) 
        } else {
            res.status(404).json({ message: 'Produto não encontrado ou nenhum dado alterado!' }) 
        }
    } catch (err) {
        console.error('Erro ao atualizar os dados!', err) 
        res.status(500).json({ message: 'Erro ao atualizar os dados!' }) 
    }
}

const apagarProduto = async (req, res) => {
  const id = req.params.id
  try {
    const dados = await Produto.findByPk(id, {
    })
    if (dados) {
      await Produto.destroy({ where: {idProduto:id } })
      res.status(201).json({ message: 'Dados excluídos com sucesso!' })
    } else {
      res.status(404).json({ message: 'Produto não encontrado!' })
    }
  } catch (err) {
    console.error('Erro ao apagar os dados!', err) 
    res.status(500).json({ message: 'Erro ao apagar os dados!' })
  }
}

const buscarPorId = async (req, res) => {
    const id = req.params.id
    try {
        const produto = await Produto.findByPk(id)
        if (produto) {
            res.status(200).json(produto)
        } else {
            res.status(404).json({ message: 'Produto não encontrado!' })
        }
    } catch (err) {
        console.error('Erro ao buscar produto por ID!', err) 
        res.status(500).json({ message: 'Erro ao buscar produto por ID!' })
    }
}

module.exports = {cadastrarProduto, listarProduto, atualizarProduto, apagarProduto, buscarPorId}