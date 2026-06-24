import {Model, DataTypes, Op} from "sequelize"
import sequelize from "./dbconfig.js"
import * as types from "./enum.const.js"

class Pessoa extends Model {
}

Pessoa.init({
	id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
	nome: {type: DataTypes.TEXT, allowNull: false},
	telefone: {type: DataTypes.TEXT, allowNull: false},
	email: {type: DataTypes.TEXT, allowNull: false},
	cidade: {type: DataTypes.TEXT, allowNull: false},
	endereco: {type: DataTypes.TEXT, allowNull: false},
	complemento: {type: DataTypes.TEXT},
	cep: {type: DataTypes.TEXT, allowNull: false}
}, {sequelize: sequelize, modelName: 'pessoas', timestamps: false})

export default Pessoa
