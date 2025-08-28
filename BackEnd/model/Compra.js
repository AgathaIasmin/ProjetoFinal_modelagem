const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Compra = db.define('compra',{
    idCompra:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    idProduto:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        references:{
            key:'idProduto',
            model:'produtos'
        }
    },
    idUsuario:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        references:{
            key:'idUsuario',
            model:'usuarios'
        }
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dataCompra: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    precoUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    descontoAplicado: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    precoFinal: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    formaPagamento: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false
    }
},{
    tableName:'compras',
    timestamps:false
})

module.exports = Compra
