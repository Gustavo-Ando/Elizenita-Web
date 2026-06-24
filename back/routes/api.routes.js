import express from "express"
import * as consts from "../console.constants.js"

import produtosController from "../controllers/produtos.controller.js"
import pessoasController from "../controllers/pessoas.controller.js"
import pedidosController from "../controllers/pedidos.controller.js"
import enumsController from "../controllers/enums.controller.js"
import usuariosController from "../controllers/usuarios.controller.js"

const router = express.Router()

router.all(/.*/, (req, res, next) => {
	console.group(
		consts.START_BOLD + req.method + consts.END_BOLD +
		" request on " +
		consts.START_UNDERLINE + req.path + consts.END_UNDERLINE +
		" from " +
		consts.START_UNDERLINE + req.ip + consts.END_UNDERLINE
	)
	res.on('finish', () => {console.log(""); console.groupEnd()})
	next()
})

router.get("/produtos", produtosController.getAll)
router.get("/produtos/:id", produtosController.getById)

router.get("/pessoas", pessoasController.getAll)
router.get("/pessoas/:id", pessoasController.getById)
router.post("/pessoas", pessoasController.create)

router.get("/enums/animais", enumsController.getAnimais)
router.get("/enums/cores", enumsController.getCores)
router.get("/enums/tamanhos", enumsController.getTamanhos)

router.post("/login", usuariosController.login)

router.all("/admin/*rest", (req, res, next) => {
	const authToken = req.header("Authorization").split(" ")[1]
	usuariosController.verifyToken(authToken).then((res) => {
		if(res) {
			console.log("Token " + authToken + " verified!")
			next()
		} else {
			console.log("Token " + authToken + " rejected!")
		}
	})
})

router.get("/admin/produtos", produtosController.getAllAdmin)
router.get("/admin/produtos/:id", produtosController.getByIdAdmin)
router.delete("/admin/produtos/:id", produtosController.deleteAdmin)
router.put("/admin/produtos/:id", produtosController.updateAdmin)
router.post("/admin/produtos", produtosController.createAdmin)

router.get("/admin/pedidos", pedidosController.getAllAdmin)
router.put("/admin/pedidos/:id", pedidosController.updateAdmin)
router.delete("/admin/pedidos/:id", pedidosController.deleteAdmin)

export default router
