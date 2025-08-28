const Usuario = require('./Usuario')
const Produto = require('./Produto')
const Compra = require('./Compra')

Produto.hasMany(Compra,{
    ForeignKey: 'idProduto',
    as: 'comprasProduto',
    onDelete:'CASCADE'
})

Usuario.hasMany(Compra,{
    ForeignKey: 'idUsuario',
    as: 'comprasUsuario',
    onDelete:'CASCADE'
})

Compra.belongsTo(Produto,{
    ForeignKey: 'idProduto',
    as: 'produtoCompra',
    allowNull:false
})
Compra.belongsTo(Usuario,{
    ForeignKey: 'idUsuario',
    as: 'usuarioCompra',
    allowNull:false
})

module.exports = {Usuario, Produto, Compra}