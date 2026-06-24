import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router'
import { waitForElm, waitForElms, sendData } from "../scripts/helper.jsx"
import { useState, useEffect } from 'react';

import "./css/info.css"


export default function Info(){
	const location = useLocation()
	const navigate = useNavigate();

	useEffect(() => {
		async function getToken() {
			if(location.state == null) navigate("/")
		}
		getToken()


		async function replace(){
			const dom_tel = await waitForElm("#ftel")
			dom_tel.oninput = (e) => {
				var x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
				e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
			}

			const dom_cep = await waitForElm("#fcep")
			dom_cep.oninput = (e) => {
				var x = e.target.value.replace(/\D/g, '').match(/(\d{0,5})(\d{0,3})/);
				e.target.value = !x[2] ? x[1] : x[1] + '-' + x[2];
			}

			const doms_input = await waitForElms("input[type=text], input[type=tel], input[type=email]")
			for(let el of doms_input){
				el.addEventListener('input', (e) => {
					el.setCustomValidity("")
					if(!el.checkValidity()){
						if(e.target.value == "") el.setCustomValidity("Informação necessária")
						else el.setCustomValidity("Informação inválida")
					} else el.setCustomValidity("")
				})
			}

		}
		replace()
	}, [])


	function doNothing(event){
		const doms_req = document.getElementsByClassName("required")
		for(let el of doms_req){
			el.required = true
		}

		const doms_input = document.querySelectorAll("input[type=text], input[type=tel], input[type=email]")
		var is_valid = true
		for(let el of doms_input) {
			is_valid &= el.checkValidity()

			el.setCustomValidity("")
			if(!el.checkValidity()){
				if(el.value == "") el.setCustomValidity("Informação necessária")
				else el.setCustomValidity("Informação inválida")
			} else el.setCustomValidity("")
		}

		if(is_valid){
			// Send data
			if(location.state.tipo == "produto") {sendData("/pessoas", {
				nome: document.getElementById("fname").value,
				telefone: document.getElementById("ftel").value,
				email: document.getElementById("femail").value,
				cidade: document.getElementById("fcidade").value,
				endereco: document.getElementById("fendereco").value,
				complemento: document.getElementById("fcomplemento").value,
				cep: document.getElementById("fcep").value,
				tipo: "produto",
				id_produto: location.state.produto.id
			}).then((res) => {
				navigate("/chat", {state: {tipo: "produto", 
					produto: { nome: location.state.produto.nome, preco: location.state.produto.preco}, 
					pessoa: {
						nome: document.getElementById("fname").value,
						cidade: document.getElementById("fcidade").value,
						endereco: document.getElementById("fendereco").value,
						complemento: document.getElementById("fcomplemento").value,
						cep: document.getElementById("fcep").value
					}
				}})
			})} else if(location.state.tipo == "pedido") {sendData("/pessoas", {
				nome: document.getElementById("fname").value,
				telefone: document.getElementById("ftel").value,
				email: document.getElementById("femail").value,
				cidade: document.getElementById("fcidade").value,
				endereco: document.getElementById("fendereco").value,
				complemento: document.getElementById("fcomplemento").value,
				cep: document.getElementById("fcep").value,
				tipo: "pedido",
				animal: location.state.pedido.animal,
				cor_primaria: location.state.pedido.cor_primaria,
				cor_secundaria: location.state.pedido.cor_secundaria,
				tamanho: location.state.pedido.tamanho,
				observacao: location.state.pedido.observacao,
			}).then((res) => {
				navigate("/chat", {state: {tipo: "pedido", 
					pedido: { 
						animal: location.state.pedido.animal, 
						cor_primaria: location.state.pedido.cor_primaria, 
						cor_secundaria: location.state.pedido.cor_secundaria, 
						tamanho: location.state.pedido.tamanho,
						observacao: location.state.pedido.observacao
					}, 
					pessoa: {
						nome: document.getElementById("fname").value,
						cidade: document.getElementById("fcidade").value,
						endereco: document.getElementById("fendereco").value,
						complemento: document.getElementById("fcomplemento").value,
						cep: document.getElementById("fcep").value
					}
				}})
			})}			

		}

		event.preventDefault()
	}

	return(
		<div className="info-area">
			<form onSubmit={doNothing}>
				<h1> Informações de contato</h1>
				<label htmlFor="fname"> <h2>Nome Completo</h2> </label>
				<input type="text" id="fname" name="fname" size="1" placeholder="Nome..." className="required"/>
				<label htmlFor="ftel"> <h2>Telefone (Whatsapp)</h2> </label>
				<input type="tel" id="ftel" name="ftel" size="1" placeholder="Telefone..." pattern="\([0-9]{2}\) [0-9]{5}-[0-9]{4}" className="required"/>
				<label htmlFor="femail"> <h2>Email</h2> </label>
				<input type="email" id="femail" name="femail" size="1" placeholder="Email..." className="required"/>

				<h1> Endereço</h1>
				<label htmlFor="fcidade"> <h2>Cidade</h2> </label>
				<input type="text" id="fcidade" name="fcidade" size="1" placeholder="Cidade..." className="required"/>
				<label htmlFor="fendereco"> <h2>Endereço</h2> </label>
				<input type="text" id="fendereco" name="fendereco" size="1" placeholder="Endereço..." className="required"/>
				<label htmlFor="fcomplemento"> <h2>Complemento (Opcional)</h2> </label>
				<input type="text" id="fcomplemento" name="fcomplemento" size="1" placeholder="Complemento..."/>
				<label htmlFor="fcep"> <h2>CEP</h2> </label>
				<input type="text" id="fcep" name="fcep" size="1" placeholder="CEP..." pattern="[0-9]{5}-[0-9]{3}"className="required"/>

				<input type="submit" value="Enviar"/>
			</form>
		</div>
	)
}
