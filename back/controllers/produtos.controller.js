import model from "../models/produtos.model.js"
import modelPessoa from "../models/pessoas.model.js"
import {response} from "express"
import * as consts from "../console.constants.js"
import {Blob} from "buffer"
import * as fs from "fs"

import formidable from "formidable"

function getAll(req, res) {
	model.getFromSearch(req.query.search).then(function(result) {
		console.log(result.map((x) => x.dataValues))
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function getAllAdmin(req, res) {
	model.getFromSearch(req.query.search, true).then(function(result) {
		console.log(result.map((x) => x.dataValues))
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function getById(req, res) {
	model.getById(req.params.id).then(function(result) {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function getByIdAdmin(req, res) {
	model.findByPk(req.params.id).then(function(result) {
		if(result.dataValues.status != "venda") {
			modelPessoa.findByPk(result.dataValues.id_pessoa).then(function(result_pessoa) {
				result.dataValues.pessoa = result_pessoa.dataValues
				console.log(result.dataValues)
				res.json(result).status(200)
			}).catch(function(error) {return error})
		} else {
			console.log(result.dataValues)
			res.json(result).status(200)
		}
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

export function sellFromId(id_produto, id_pessoa, res) {
	model.getById(id_produto).then(function(result) {
		result.status = 'reservado'
		result.id_pessoa = id_pessoa
		return result.save()
	}).then(function(result) {
		console.log(result.dataValues)
		res.json(result).status(200)
	}).catch(function(error) {
		res.json(error).status(500)
		console.warn(error)
	})
}

function createAdmin(req, res) {
	const form = formidable({ multiples: true });
	form.parse(req, (err, fields, files) => {
		if(err) console.log(err);
		const first = (a) => a ? a[0] : undefined
		const buffer = fs.readFileSync(first(files.imagem).filepath)
		model.create({
			nome: first(fields.nome),
			tipo: first(fields.tipo),
			preco: first(fields.preco),
			tamanho: first(fields.tamanho),
			cor_primaria: first(fields.cor_primaria),
			cor_secundaria: first(fields.cor_secundaria),
			descricao: first(fields.descricao),
			imagem: buffer,
			status: 'venda',
			pessoa: null
		}).then(function(result) {
			console.log(result.dataValues)
			res.json(result).status(200)
		}).catch(function(error) {
			console.warn(error)
			res.json(error).status(500)
		})
	});

}

function deleteAdmin(req, res) {
	model.findByPk(req.params.id).then(function(result) {
		console.log(result.dataValues)
		return result.destroy()
	}).then(function(result) {
		res.json(result).status(200)
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

function updateAdmin(req, res) {

	if(req.is('multipart/form-data')) {
		const form = formidable({ multiples: true });
		form.parse(req, (err, fields, files) => {
			console.log(fields)
			if(err) console.log(err);
			const first = (a) => a ? a[0] : undefined
			const buffer = first(files.imagem) ? fs.readFileSync(first(files.imagem).filepath) : undefined
			model.findByPk(req.params.id).then(function(result) {
				return result.update({
					nome: first(fields.nome),
					tipo: first(fields.tipo),
					preco: first(fields.preco),
					tamanho: first(fields.tamanho),
					cor_primaria: first(fields.cor_primaria),
					cor_secundaria: first(fields.cor_secundaria),
					descricao: first(fields.descricao),
					imagem: buffer,
					status: first(fields.status),
					pessoa: null
				})
			}).then(function(result) {
				console.log(result.dataValues)
				res.json(result).status(200)
			}).catch(function(error) {
				console.warn(error)
				res.json(error).status(500)
			})
		})
	} else {
		model.findByPk(req.params.id).then(function(result) {
			return result.update({
				nome: req.body.nome,
				tipo: req.body.tipo,
				preco: req.body.preco,
				tamanho: req.body.tamanho,
				cor_primaria: req.body.cor_primaria,
				cor_secundaria: req.body.cor_secundaria,
				descricao: req.body.descricao,
				status: req.body.status,
				pessoa: null
			})
		}).then(function(result) {
			console.log(result.dataValues)
			res.json(result).status(200)
		}).catch(function(error) {
			console.warn(error)
			res.json(error).status(500)
		})
	}
}

export default {getAll, getById, sellFromId, getAllAdmin, getByIdAdmin, createAdmin, deleteAdmin, updateAdmin}
