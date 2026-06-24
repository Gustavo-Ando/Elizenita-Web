import "./css/login.css"
import { useNavigate } from "react-router-dom";
import {sendData} from "../scripts/helper.jsx"

function getHash(str, algo = "SHA-256") {
	const strBuf = new TextEncoder().encode(str);
	return crypto.subtle.digest(algo, strBuf) .then((hash) => {
		return new Uint8Array(hash).toHex()
	});
}

export default function Login({setAuthToken}) {
	const navigate = useNavigate()

	function handleLogin(event){
		event.preventDefault()
		let name = document.getElementById("fname")
		let password = document.getElementById("fpassword")
		getHash(password.value).then((result) => {
			return sendData("/login", {nome: name.value, password: result})
		}) .then((result) => {
			if(Object.keys(result).length != 0){
				setAuthToken(result.token)
				navigate("/admin/itens")
			} else {
				name.className = "invalid"
				password.className = "invalid"
			}
		})
	}

	function handleInput(event) {
		let name = document.getElementById("fname")
		let password = document.getElementById("fpassword")
		name.className = ""
		password.className = ""
	}

	return(
		<div className="login-area">
			<h1> Administração </h1>

			<form id="login-form" onSubmit={handleLogin}>
				<input onInput={handleInput} type="text" id="fname" name="fname" placeholder="Nome de usuário..."/>
				<input onInput={handleInput} type="password" id="fpassword" name="fpassword" placeholder="Senha..."/>
				<input type="submit" value="Login" id="login"/>
			</form>
		</div>
	)
}
