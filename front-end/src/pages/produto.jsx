import "./css/produto.css"
import { useParams, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { getData, updateData, capitalize, realFormat, urlFromData } from "../scripts/helper.jsx"

import ConfirmationDialog from "./confirmation-dialog.jsx"
import { display } from "./confirmation-dialog.jsx"

export default function Produto({setOldToken, authToken}){
	const { id } = useParams()
	
	const [token, setToken] = useState("Loading");
	useEffect(() => {
		async function getToken() {
			const token = authToken ? 
				await getData("/admin/produtos/" + id, authToken) :
				await getData("/produtos/" + id)
			token.imageUrl = urlFromData(token.imagem.data)
			setToken(token)
		}

		getToken()
	}, [])

	if(token == "Loading") return(<> </>)
	if(token == null) return(<h2> Item indisponível </h2>)

	function InfoPessoa({pessoa, status}){
		function changeStatus(newStatus) {
			function makeChange(){
				updateData("admin/produtos/" + id, {status: newStatus}, authToken).then(async function(res) {
					const ntoken = await getData("/admin/produtos/" + id, authToken)
					if(newStatus == "venda") {
						ntoken.previousImage = urlFromData(ntoken.imagem.data)
						setOldToken(ntoken)
					}
					ntoken.imageUrl = urlFromData(ntoken.imagem.data)
					setToken(ntoken)
				})
			}
			if(newStatus == "venda") display(makeChange)
			else makeChange()
		}

		return (<>
			<div className="produto-pessoa">
				<h1> Comprador </h1>
				<h2> {(
					status == "reservado" ? "Reservado por " :
					status == "pago" ? "Pago por " :
					status == "enviado" ? "Enviado para " :
					status == "recebido" ? "Recebido por " : ""
				) + pessoa.nome} </h2>
				<p> {pessoa.telefone} </p>
				<p> {pessoa.email} </p>
			</div>
			<div className="produto-endereco">
				<h1> Endereço </h1>
				<h2> {pessoa.cidade} </h2>
				<p> {pessoa.endereco} </p>
				{pessoa.complemento && <p> {pessoa.complemento} </p>}
				<p> {pessoa.cep} </p>
			</div>
			<div className="produto-timeline">
				<div className={"produto-timepoint" + (status == "venda" ? " produto-timepoint-active" : "")} onClick={() => changeStatus("venda")}>
					<i className="material-symbols-outlined">shopping_cart</i>
					<p>A venda</p>
				</div>
				<div className={"produto-timepoint" + (status == "reservado" ? " produto-timepoint-active" : "")} onClick={() => changeStatus("reservado")}>
					<i className="material-symbols-outlined">notifications_unread</i>
					<p>Reservado</p>
				</div>
				<div className={"produto-timepoint" + (status == "pago" ? " produto-timepoint-active" : "")} onClick={() => changeStatus("pago")}>
					<i className="material-symbols-outlined">paid</i>
					<p>Pago</p>
				</div>
				<div className={"produto-timepoint" + (status == "enviado" ? " produto-timepoint-active" : "")} onClick={() => changeStatus("enviado")}>
					<i className="material-symbols-outlined">delivery_truck_speed</i>
					<p>Enviado</p>
				</div>
				<div className={"produto-timepoint" + (status == "recebido" ? " produto-timepoint-active": "")} onClick={() => changeStatus("recebido")}>
					<i className="material-symbols-outlined">done_all</i>
					<p>Recebido</p>
				</div>
			</div>
		</>)
	}

	return (
		<>
		<ConfirmationDialog />
		<div className="produto-area">
			<div className="produto-general">
				<h1> {token.nome} </h1>
				<div className="image-segment">
					<div className="image"><img src={token.imageUrl}/> </div>
					<div className="image-circle"> </div>
					<div className="image-circle"> </div>
				</div>
			</div>
			<div className="produto-info">
				<div className="produto-buy">
					<h2 className="price"> {realFormat.format(token.preco)}</h2>
					{!authToken && <div className="produto-buy-button"> <p> <NavLink to="/info" state={{tipo: "produto", produto: {id: id, nome: token.nome, preco: token.preco}}}> Pedir item </NavLink></p> </div>}
				</div>
				<div className="produto-details">
					{ token.tipo ? <>
						<h2> Animal </h2> <p> {capitalize(token.tipo)} </p> </> :
						<></>
					}
					{ token.tamanho ? <>
						<h2> Tamanho </h2> <p> {capitalize(token.tamanho)} </p> </> :
						<></>
					}
					{ token.cor_primaria ? <>
						<h2> Cor </h2> <p> {capitalize(token.cor_primaria) + (token.cor_secundaria ? " e " + capitalize(token.cor_secundaria) : "")} </p> </> :
						<></>
					}
				</div>
				<p className="produto-description"> {token.descricao} </p>
			</div>
				{authToken && <InfoPessoa pessoa={token.pessoa} status={token.status}/>}
		</div>
		</>
	)
}
