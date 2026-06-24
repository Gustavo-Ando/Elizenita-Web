import model from "../models/usuarios.model.js"
import {response} from "express"

function verifyToken(token) {
	return model.verifyToken(token).then((res) => {
		if(res) return true
		return false
	})
}

function login(req, res) {
	model.login(req.body.nome, req.body.password).then(function(result) {
		if(result == null) {
			console.group("Failed login: ")
			console.log("User: " + req.body.nome)
			console.log("Hash: " + req.body.password)
			console.groupEnd()
			res.status(201).json({})
		} else {
			console.log(result.nome + " logged in!")
			res.status(200).json(result)
		}
	}).catch(function(error) {
		console.warn(error)
		res.json(error).status(500)
	})
}

export default {login, verifyToken}
