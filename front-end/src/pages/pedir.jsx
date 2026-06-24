import {animateNav, getData, waitForElm, waitForElms, MakeSelect} from "../scripts/helper.jsx"
import { useNavigate } from 'react-router'
import { useState, useEffect } from 'react';

import "./css/pedir.css"

export default function Pedir(){
	const navigate = useNavigate();

	const [token, setToken] = useState("Loading");
	useEffect(() => {
		async function setup(){
			const doms_input = await waitForElms("select")
			for(let el of doms_input){
				el.addEventListener('input', (e) => {
					el.setCustomValidity("")
					if(!el.checkValidity()){
						el.setCustomValidity("Informação necessária")
					} else el.setCustomValidity("")
				})
			}

			const dom_button = await waitForElm(".pedir-buy")
			dom_button.addEventListener('click', function validate(e){
				const doms_req = document.getElementsByClassName("required")
				let is_valid = true
				for(let el of doms_req){
					el.required = true
					is_valid &= el.checkValidity()
				}

				if(is_valid) navigate("/info", {state: {tipo:"pedido", pedido: {
					animal: document.getElementById("fanimal").value,
					cor_primaria: document.getElementById("fcor1").value,
					cor_secundaria: document.getElementById("fcor2").value,
					tamanho: document.getElementById("ftamanho").value,
					observacao: document.getElementById("fobs").value
				}}})
			})
			
			const dom_tipo = await waitForElm("#fanimal")
			const dom_img = await waitForElm("#image")
			dom_img.onerror = () => {
				dom_img.src = "https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png"
			}
			dom_tipo.addEventListener('change', function validate(e){
				dom_img.src = "/pedidos/" + e.target.value + ".jpeg"

			})
		}
		setup()
		
		async function getToken() {
			const t1 = await getData("/enums/animais")
			const t2 = await getData("/enums/cores")
			const t3 = await getData("/enums/tamanhos")
			setToken({animais: t1, cores: t2, tamanhos: t3})
		}
		getToken()

	}, [])
	
	if(token == "Loading") animateNav(2)

	return (
		<div className="pedir-area">
			<div className="pedir-info">
				<div className="pedir-details">
					<form>
						<label htmlFor="fanimal"><h2> Animal </h2></label>
						<MakeSelect options={token ? token.animais : []} id="fanimal" req={true}/>

						<label htmlFor="fcor1"><h2> Cor primária </h2></label>
						<MakeSelect options={token ? token.cores : []} id="fcor1" req={true}/>

						<label htmlFor="fcor2"><h2> Cor secundária </h2></label>
						<MakeSelect options={token ? token.cores : []} id="fcor2" req={false}/>
						
						<label htmlFor="ftamanho"><h2> Tamanho </h2></label>
						<MakeSelect options={token ? token.tamanhos : []} id="ftamanho" req={true}/>
					</form>
				</div>
			</div>
			<div className="pedir-general">
				<h1> Pedido </h1>
				<div className="image-segment">
					<div className="image"> <img id="image" src="/" /> </div>
					<div className="image-circle"> </div>
					<div className="image-circle"> </div>
				</div>
				<div className="pedir-buy">
					<h2 className="price"> R$ 59,99</h2>
					<div className="buy-button"> <p> Pedir item </p> </div>
				</div>
			</div>
			<div className="pedir-obs">
				<h2>Observações</h2>
				<textarea id="fobs" placeholder="Observações..."></textarea>
			</div>
		</div>
	);
}
