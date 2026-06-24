import { useParams, NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router'
import { useState, useEffect } from 'react';

import Produto from "./produto.jsx"
import ConfirmationDialog, { display } from "./confirmation-dialog.jsx"

import { getData, sendData, updateData, deleteData, MakeSelect, urlFromData } from "../scripts/helper.jsx"

import "./css/editar-produto.css"

export default function EditarProduto({authToken}){
	// Get id and navigate
	const { id } = useParams()
	const navigate = useNavigate();
	
	// Token for data and enums
	const [token, setToken] = useState("Loading");
	const [enums, setEnums] = useState("Loading");
	useEffect(() => {
		async function getToken() {
			// If there is id get token, else undefined
			const token = id != undefined ? await getData("/admin/produtos/" + id, authToken) : {}
			// If there is image, create url for this first image
			if(token.imagem) token.previousImage = urlFromData(token.imagem.data)
			setToken(token)

			// Get enums
			setEnums({
				animais: await getData("/enums/animais"),
				cores: await getData("/enums/cores"),
				tamanhos: await getData("/enums/tamanhos")
			})
		}
		getToken()
	}, [])


	// Function to verify elements changed (in order not to prompt on cancel or save on unchanged item)
	function hasChanged() {
		let has_changed = false
		// For each element verify change
		const doms_change = document.getElementsByClassName("verifyChange")
		for(let el of doms_change){
			if(el.tagName == "SELECT" ? el.getElementsByClassName("default-option")[0].value != el.value : el.value != el.defaultValue) {
				has_changed = true
				break
			}
		}
		// Verify new file
		if(document.getElementById("fimage").files[0]) has_changed = true

		return has_changed
	}

	// Function to send new data
	function sendEdit() {
		// Create form data
		const data = new FormData()
		function appendData(field, value) {if(value) data.append(field, value) }

		// Populate data
		appendData("nome", document.getElementById("fname").value)
		appendData("tipo", document.getElementById("ftipo").value)
		appendData("preco", document.getElementById("fprice").value)
		appendData("tamanho", document.getElementById("ftamanho").value)
		appendData("cor_primaria", document.getElementById("fcor1").value)
		appendData("cor_secundaria", document.getElementById("fcor2").value)
		appendData("descricao", document.getElementById("description").value)
		appendData("imagem", document.getElementById("fimage").files[0])

		// If no ID create new product
		if(!id) {
			sendData("/admin/produtos", data, authToken, true).then((red) => {
				navigate("/admin/itens")
			})
		} else {
		// Else update existing product
			updateData("/admin/produtos/"+id, data, authToken, true).then((red) => {
				navigate("/admin/itens")
			})
		}
	}

	// Function to handle saving
	function handleSave(){
		// Validate form
		const doms_req = document.getElementsByClassName("required")
		let is_valid = true
		for(let el of doms_req){
			el.addEventListener('input', (e) => {
				el.setCustomValidity("")
				if(!el.checkValidity()){
					el.setCustomValidity("Informação necessária")
				} else el.setCustomValidity("")
			})
			el.required = true
			is_valid &= el.checkValidity()
			if(!is_valid) return

			if(!token.previousImage && !document.getElementById("fimage").files[0]) return
		}

		// If changed, display popup and edit, otherwise quit
		if(hasChanged()) display(sendEdit)
		else navigate("/admin/itens")

	}

	// Function to handle cancel
	function handleCancel(){
		// If changed display popup and quit, else just quit
		if(hasChanged()) display(() => navigate("/admin/itens"))
		else navigate("/admin/itens")
	}

	// Function to handle Delete
	function handleDelete() {
		// Display popup, delete and quit
		display(() => {
			deleteData("/admin/produtos/" + id, authToken).then((res) => {
				navigate("/admin/itens")
			})
		})
	}

	// Handle image update to display it
	function handleImageUpdate(event) {
		if(event.target.files[0]) document.getElementById("image-preview").src = URL.createObjectURL(event.target.files[0])
	}
	
	// Remove flashes while loading
	if(token == "Loading" || enums == "Loading") return(<> </>)
	// Item doesn't exist
	if(token == null) return(<h2> Item indisponível </h2>)
	// If not for sale, show non-editable version
	if(Object.keys(token).length != 0 && token.status != "venda") return(<Produto setOldToken={setToken} authToken={authToken}/>)

	// Return Page
	return ( 
		<>
		<ConfirmationDialog/>
		<form className="produto-form"> <div className="produto-area"> 
			<div className="produto-general">
				<input type="text" id="fname" name="fname" placeholder="Nome..." size="1" defaultValue={token.nome} className="verifyChange required"/> 

				<div className="image-segment">
					<div className="image"><img id="image-preview" src={token.previousImage}/> </div>
					<div className="image-circle"> </div>
					<div className="image-circle"> </div>
				</div>

				<div className="image-upload">
					<label htmlFor="fimage" className="custom-file-upload">
						<div className="produto-buy-button"> <p>Escolher foto </p></div>
					</label>
					<input type = "file" id="fimage" name="fimage" accept="image/png, image/jpeg" onChange={handleImageUpdate}/>
				</div>

			</div>
			<div className="produto-info">

				<div className="produto-buy">
					<div className="price-form">
						<label htmlFor="fprice"><h2>R$</h2></label>
						<input type="number" id="fprice" name="fprice" placeholder="Preço..." step="0.01" min="0" size="6" defaultValue={token.preco} className="verifyChange required"/> 
					</div>
					<div className="produto-buy-button" onClick={handleSave}> <p> Salvar </p> </div>
				</div>

				<div className="produto-details">
					<h2> Animal </h2>
					<MakeSelect options={enums.animais} id="ftipo" req={true} defaultValue={token.tipo}/>
					<h2> Tamanho </h2>
					<MakeSelect options={enums.tamanhos} id="ftamanho" req={true} defaultValue={token.tamanho}/>
					<h2> Cor </h2>
					<div className="color-form">
						<MakeSelect options={enums.cores} id="fcor1" req={true} defaultValue={token.cor_primaria}/>
						<MakeSelect options={enums.cores} id="fcor2" req={false} defaultValue={token.cor_secundaria}/>
					</div>
				</div>

				<textarea id="description" name="description" placeholder="Descrição do item..." defaultValue={token.descricao} className="verifyChange"></textarea>

				<div className="produto-cancelation">
					<div className="produto-buy-button" onClick={handleCancel}> <p> Cancelar </p> </div>
					{id && <div className="produto-delete" onClick={handleDelete}> <i className="material-symbols-outlined"> delete </i> </div>}
				</div>

			</div>
		</div> </form>
		</>
	)
}
