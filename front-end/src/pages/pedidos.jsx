import { animateNav, waitForElms, getData, deleteData } from "../scripts/helper.jsx"
import { useState, useEffect } from 'react';

import "./css/pedidos.css"

function capital(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

function ListPedidos({setToken, token, authToken}) {
	var num = 0
	if(token != null) num = token.length

	if(num == 0) return (<h2> Nenhum pedido </h2>)

	const items = []
	for(let i = 0; i < num; i++) {
		items.push(<Pedido key={token[i].id} setToken={setToken} token={token[i]} authToken={authToken}/>)
	}

	return (
		<div className="area-pedidos">
		{items}
		</div>
	)
}

function Pedido({setToken, token, authToken}) {
	async function del() {
		await deleteData("/admin/pedidos/" + token.id, authToken)

		const token1 = await getData("/admin/pedidos", authToken)
		setToken(token1)
	}

	return(
		<div className="request">
			<div className="general">
				<div className="request-info">
					<h1> {token.pessoa.nome} </h1>
					<h2> R$ 59,99 </h2>
				</div>

				<div className="item-info">
					<h1> {capital(token.tipo)} </h1>
					<h2> {capital(token.tamanho)} </h2>
					<p> {capital(token.cor_primaria) + (token.cor_secundaria ? " e " + capital(token.cor_secundaria) : "")} </p>
				</div>

				<div className="status-info">
					<h1> {capital(token.status)} </h1>
					<i className="material-symbols-outlined"> notifications_unread </i>
				</div>
			</div>

			<div className="details obs">
				{token.observacao && <h2> Observações </h2>}
				{token.observacao && <p> {token.observacao} </p>}
			</div>

			<div className="details contact">
				<h1> Contato </h1>
				<h2> Telefone </h2>
				<p> {token.pessoa.telefone} </p>
				<h2> Email </h2>
				<p> {token.pessoa.email} </p>
				<h2> Endereço </h2>
				<p> {token.pessoa.cidade} </p>
				<p> {token.pessoa.endereco} </p>
				<p> {token.pessoa.complemento} </p>
				<p> CEP: {token.pessoa.cep}</p>
			</div>
			<i className="material-symbols-outlined" onClick={del}> delete </i>
		</div>
	)

}

export default function Pedidos({authToken}) {
	const [token, setToken] = useState("Loading");
	useEffect(() => {
		async function getToken() {
			const token = await getData("/admin/pedidos", authToken)
			setToken(token)
		}

		async function f() {
			const pedidos = await waitForElms(".request");
			for(let pedido of pedidos) {
				pedido.onclick = function () {
					const details = pedido.getElementsByClassName("details");
					for(let detail of details) {
						if(detail.style.display == 'block')
							detail.style.display = 'none';
						else
							detail.style.display = 'block';
					}
				};
			}
		}
		f()
		if(token == "Loading") getToken()
	}, [token]);

	animateNav(1)
	if(token == "Loading") return(<> </>)
	return(
		<ListPedidos setToken={setToken} token={token} authToken={authToken}/>
	)
}
