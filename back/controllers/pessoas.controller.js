import model from "../models/pessoas.model.js"
import {response} from "express"
import * as consts from "../console.constants.js"
import {sellFromId} from "./produtos.controller.js"
import {create as createPedido} from "./pedidos.controller.js"

function getAll(req, res) {
	model.findAll().then(function(result) {
		console.log(result.map((x) => x.dataValues))
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function getById(req, res) {
	model.findByPk(req.params.id).then(function(result) {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function create(req, res) {
	model.create({
		nome: req.body.nome,
		telefone: req.body.telefone,
		email: req.body.email,
		cidade: req.body.cidade,
		endereco: req.body.endereco,
		complemento: req.body.complemento,
		cep: req.body.cep,
	}).then(function(result) {
		console.log(result.dataValues)
		if(req.body.tipo == 'produto')
			sellFromId(req.body.id_produto, result.id, res)
		else if(req.body.tipo == 'pedido')
			createPedido(req, result.id, res)
	}).catch(function(error) {
		console.warn(error)
	})

}

export default {getAll, getById, create}
