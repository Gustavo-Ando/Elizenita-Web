import {Model, DataTypes} from "sequelize"
import sequelize from "./dbconfig.js"
import * as types from "./enum.const.js"
import Pessoa from "./pessoas.model.js"

class Pedido extends Model {}

Pedido.init({
	id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
	tipo: {type: types.ENUM_TIPO},
	preco: {type: DataTypes.FLOAT, allowNull: false},
	tamanho: {type: types.ENUM_TAMANHO},
	cor_primaria: {type: types.ENUM_COR},
	cor_secundaria: {type: types.ENUM_COR},
	observacao: {type: DataTypes.TEXT},
	status: {type: types.ENUM_STATUS_PEDIDO, allowNull: false},
	id_pessoa: {type: DataTypes.INTEGER, allowNull: false}
}, {sequelize: sequelize, modelName: 'pedidos', timestamps: false})

Pedido.belongsTo(Pessoa, {foreignKey: 'id_pessoa'})
Pessoa.hasOne(Pedido, {foreignKey: 'id_pessoa'})

export default Pedido
