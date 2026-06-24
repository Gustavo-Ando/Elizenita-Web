import {animateNav} from "../scripts/helper.jsx"
import {NavLink} from "react-router-dom"
import "./css/loja.css"
import {getData, waitForElm, realFormat, urlFromData} from "../scripts/helper.jsx"
import { useState, useEffect } from 'react';

function MakeList({produtos, authToken}){
	var num = 0
	if(produtos != null) num = produtos.length

	if(num == 0) return (<h2> Nenhum item disponível </h2>)

	const items = []
	for(let i = 0; i < num; i++) {
		items.push(<MakeItem key={produtos[i].id} item={produtos[i]} authToken={authToken}/>)
	}

	return (
		<div className="loja-grid">
		{items}
		</div>
	)
}

function MakeItem({item, authToken}) {
	return (
		<NavLink to={
				(authToken ? "/admin/produto/" : "/produto/") + item.id
			} className="item">
			<img className="item-img" src={urlFromData(item.imagem.data)}/>
			<div className="item-top">
				<h1 className="item-title"> {item.nome} </h1>
				{authToken && <i className="material-symbols-outlined"> {
					item.status == "venda" ? "edit" :
					item.status == "reservado" ? "notifications_unread" :
					item.status == "pago" ? "paid" :
					item.status == "enviado" ? "delivery_truck_speed" :
					item.status == "recebido" ? "done_all" : "error"
				}</i>}
			</div>
			<h2 className="item-price"> {realFormat.format(item.preco)}</h2>
			<p className="item-description"> {item.descricao} </p>
		</NavLink>
	)
}

function doNothing(event){
	event.preventDefault()
}

export default function Loja({authToken}){
	
	const [token, setToken] = useState("Loading");
	useEffect(() => {
		async function getToken() {
			const token = authToken ? 
				await getData("/admin/produtos", authToken) :
				await getData("/produtos")
			setToken(token)
		}
		async function updateSearch() {
			const search = await waitForElm("#fsearch")
			search.oninput = async function(event) {
				const token = authToken ?
					await getData("/admin/produtos?search="+event.target.value, authToken) :
					await getData("/produtos?search="+event.target.value)
				setToken(token)
			}
		}
		updateSearch()
		getToken()
	}, [])


	if(token == "Loading" && !authToken) animateNav(1)

	if(token == "Loading") return (<div> </div>)
	return (
		<div>
			<div className="search">
			<form onSubmit={doNothing}>
				<input type="text" id="fsearch" name="fsearch" placeholder="Buscar..."/>
			</form>
			{authToken && <NavLink to="/admin/produto"> <div className="add-button"> <i className="material-symbols-outlined">add</i></div></NavLink>}
			</div>
		
			<MakeList produtos={token} authToken={authToken}/>
		</div>
	);
}
