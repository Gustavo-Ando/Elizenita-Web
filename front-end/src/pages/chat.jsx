import "./css/chat.css"
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router'
import { useEffect } from 'react';
import { realFormat } from "../scripts/helper.jsx"

export default function Chat(){
	// Get location and navigation
	const location = useLocation()
	const navigate = useNavigate();
	
	// Make sure there is a previous state (from which the message will be created)
	useEffect(() => {
		async function getToken() {
			if(location.state == null) navigate("/")
		}
		getToken()
	}, [])


	// Create Whatsapp Link
	function gotoWhatsapp(){
		const number = "5519995377942"
		let text

		// Text if bought a product
		if(location.state.tipo == "produto") text =
			'Olá, meu nome é ' + location.state.pessoa.nome + '!\n' +
			'Gostaria de comprar seu amigurumi *' + location.state.produto.nome + '* cujo preço é ' + realFormat.format(location.state.produto.preco) + '.\n' +
			'Agradeço!'
		// Text if made a request
		else if(location.state.tipo == "pedido") text =
			'Olá, meu nome é ' + location.state.pessoa.nome + '!\n' +
			'Gostaria de fazer um pedido de um amigurumi de *' + location.state.pedido.animal + '* ' + location.state.pedido.cor_primaria + (location.state.pedido.cor_secundaria? ' e ' + location.state.pedido.cor_secundaria : '') + ' de tamanho ' + location.state.pedido.tamanho + '.\n' +
			(location.state.pedido.observacao ? '*OBS*: ' + location.state.pedido.observacao + '\n' : '') +
			'Agradeço!'

		// Append personal data to text
		text += '\n\n' +
			'Cidade: ' + location.state.pessoa.cidade + '\n' +
			'Endereço: ' + location.state.pessoa.endereco + '\n' +
			(location.state.pessoa.complemento ? 'Complemento: ' + location.state.pessoa.complemento + '\n' : '') +
			'CEP: ' + location.state.pessoa.cep

		// Replace whitespace and goto page
		text = text.replaceAll(" ", "%20").replaceAll("\n", "%0A")
		window.open("https://wa.me/" + number + "?text=" + text, '_blank').focus()
	}
	
	// Make sure there is a state
	if(location.state == null) return(<> </>)

	// Return page
	if(location.state.tipo == "produto") { return(
		<div>
			<h1> Sucesso! </h1>
			<h2> {location.state.produto.nome} foi reservado </h2>

			<p className="chat-texto"> Para finalizar, basta entrar em contato com a Elizenita para realizar o pagamento.</p><p className="chat-texto"> Basta apertar no botão abaixo! </p>

			<div onClick={gotoWhatsapp} id="chat-button"><div></div> <p> Whatsapp </p> </div>
		</div>
	)} else if(location.state.tipo == "pedido") { return(
		<div>
			<h1> Sucesso! </h1>
			<h2> Seu pedido foi realizado </h2>

			<p className="chat-texto"> Para finalizar, basta entrar em contato com a Elizenita para realizar o pagamento. </p> <p className="chat-texto">Basta apertar no botão abaixo! </p>

			<div onClick={gotoWhatsapp} id="chat-button"> <div></div> <p> Whatsapp </p> </div>
		</div>
	)}

}
