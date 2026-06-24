import {Model, DataTypes, Op} from "sequelize"
import sequelize from "./dbconfig.js"
import * as types from "./enum.const.js"
import Pessoa from "./pessoas.model.js"

class Produto extends Model { }

Produto.init({
	id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
	nome: {type: DataTypes.STRING(255), allowNull: false},
	tipo: {type: types.ENUM_TIPO},
	preco: {type: DataTypes.FLOAT, allowNull: false},
	tamanho: {type: types.ENUM_TAMANHO},
	cor_primaria: {type: types.ENUM_COR},
	cor_secundaria: {type: types.ENUM_COR},
	descricao: {type: DataTypes.TEXT},
	imagem: {type: DataTypes.BLOB},
	status: {type: types.ENUM_STATUS_PRODUTO, allowNull: false},
	id_pessoa: {type: DataTypes.INTEGER}
}, {sequelize: sequelize, modelName: 'produtos', timestamps: false})

Produto.getFromSearch = function(search, admin = false) {
	if(admin){
		if(search == undefined || search == '') 
			return Produto.findAll({ })
		else return Produto.findAll({
			where: { 
				having:  sequelize.where(
					sequelize.fn('to_tsvector', sequelize.col('nome')),
					Op.match,
					sequelize.fn('to_tsquery', search + ':*')
				)
			}
		})
	} else {
		if(search == undefined || search == '') 
			return Produto.findAll({
				where: {
					status: 'venda'
				}
			})
		else return Produto.findAll({
			where: { 
				having:  sequelize.where(
					sequelize.fn('to_tsvector', sequelize.col('nome')),
					Op.match,
					sequelize.fn('to_tsquery', search + ':*')
				),
				status: 'venda'
			}
		})
	}

}

Produto.getById = function(id) {
	return Produto.findOne({
		where: {
			id: id,
			status: 'venda'
		}
	})
}

Produto.belongsTo(Pessoa, {
	foreignKey: "id_pessoa"
})
Pessoa.hasOne(Produto, {
	foreignKey: 'id_pessoa',
})

export default Produto
