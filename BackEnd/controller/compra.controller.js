const Compra = require('../model/Compra')

const cadastrarCompra = async(req,res)=>{
    const dados = req.body
    try{
        const valores = await Compra.create(dados)
        res.status(201).json({message:"cadastro das compras realizada com sucesso"})
    }
    catch(err){
        console.error("Não foi possivel cadastrar as Compras",err)
        res.status(500).json({message:"Não foi possivel cadastrar as Compras"})
    }
}


const listarCompra = async (req, res) => {
    try {
        const valores = await Compra.findAll()
        res.status(200).json(valores)
    } catch (err) {
        console.error("Não foi possível listar as Compras", err)
        res.status(500).json({ message: "Não foi possível listar as Compras" })
    }
}

const atualizarCompra = async (req,res)=>{
    const id = req.params.id
    const valores = req.body
    try{
        let dados = await Compra.findByPk(id)
        if(dados){
            await Compra.update(valores, {where: { idCompra: id}})
            dados = await Compra.findByPk(id)
            res.status(200).json(dados)
        }else{
            res.status(404).json({message: 'Compra não encontrada!'})
        }
    }catch(err){
        console.error('Erro ao atualizar!',err)
        res.status(500).json({message: 'Erro ao atualizar!'})
    }
}

const apagarCompra = async (req, res) => {
  const id = req.params.id
  try {
    const dados = await Compra.findByPk(id, {
    }) 
    if (dados) {
      await Compra.destroy({ where: {idCompra:id } })
      res.status(201).json({ message: 'Dados excluídos com sucesso!' })
    } else {
      res.status(404).json({ message: 'Compra não encontrado!' })
    }
  } catch (err) {
    console.error('Erro ao apagar os dados!', err) 
    res.status(500).json({ message: 'Erro ao apagar os dados!' })
  }
}

const buscarPorId = async (req, res) => {
    const id = req.params.id
    try {
        const compra = await Compra.findByPk(id)
        if (compra) {
            res.status(200).json(compra)
        } else {
            res.status(404).json({ message: 'Compra não encontrada!' })
        }
    } catch (err) {
        console.error('Erro ao buscar compra por ID!', err) 
        res.status(500).json({ message: 'Erro ao buscar compra por ID!' })
    }
}

module.exports = {cadastrarCompra, listarCompra, atualizarCompra, apagarCompra, buscarPorId}