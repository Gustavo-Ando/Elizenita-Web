import {Model, DataTypes, Op} from "sequelize"
import sequelize from "./dbconfig.js"

class Usuario extends Model {
}

Usuario.init({
	nome: {type: DataTypes.TEXT, allowNull: false, primaryKey: true},
	password: {type: DataTypes.STRING(64), allowNull: false, primaryKey: true},
	token: {type: DataTypes.STRING(64), allowNull: false}
}, {sequelize: sequelize, modelName: 'usuarios', timestamps: false})

Usuario.login = function(nome, password){
	return Usuario.findOne({where: {nome: nome, password: password}})
}

Usuario.verifyToken = function(token){
	return Usuario.findOne({where: {token: token}})
}

export default Usuario
