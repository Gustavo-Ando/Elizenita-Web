import model from "../models/pedidos.model.js"
import modelPessoa from "../models/pessoas.model.js"
import {response} from "express"
import * as consts from "../console.constants.js"

function getAllAdmin(req, res) {
	model.findAll({include: [{model: modelPessoa}]}).then(function(result) {
		console.log(result.map((x) => x.dataValues))
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function updateAdmin(req, res) {
	model.findByPk(req.params.id).then(function(result) {
		return result.update({
			status: req.status
		})
	}).then( (result) => {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function deleteAdmin(req, res) {
	model.findByPk(req.params.id).then(function(result) {
		return result.destroy()
	}).then( (result) => {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

export function create(req, id_pessoa, res) {
	model.create({
		tipo: req.body.animal,
		preco: 0,
		tamanho: req.body.tamanho,
		cor_primaria: req.body.cor_primaria,
		cor_secundaria: req.body.cor_secundaria == "" ? null : req.body.cor_secundaria,
		observacao: req.body.observacao == "" ? null : req.body.observacao,
		status: 'novo',
		id_pessoa: id_pessoa
	}).then(function(result) {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		res.json(error).status(500)
		console.warn(error)
	})

}

export default {getAllAdmin, updateAdmin, deleteAdmin, create}
