import {response} from "express"
import * as consts from "../console.constants.js"
import * as types from "../models/enum.const.js"

function getAnimais(req, res) {
	res.json(types.ENUM_TIPO.values).status(200)
}

function getCores(req, res) {
	res.json(types.ENUM_COR.values).status(200)
}

function getTamanhos(req, res) {
	res.json(types.ENUM_TAMANHO.values).status(200)
}

export default {getAnimais, getCores, getTamanhos}
