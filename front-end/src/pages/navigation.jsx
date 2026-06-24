import { NavLink, Routes, Route } from "react-router-dom";
import {Outlet} from "react-router"
import { useState } from "react"

import Footer from "./footer.jsx"

import Home from "./home.jsx"
import Loja from "./loja.jsx"
import Pedir from "./pedir.jsx"
import Produto from "./produto.jsx"
import Info from "./info.jsx"
import Chat from "./chat.jsx"

import Login from "./login.jsx"
import Itens from "./itens.jsx"
import Pedidos from "./pedidos.jsx"
import EditarProduto from "./editar-produto.jsx"

import "./css/navigation.css"

function Theme({type}) {
	if(type == "admin") {
		document.documentElement.style.setProperty("--dark-accent", "#6458D8");
		document.documentElement.style.setProperty("--accent", "#8C92E6");
		document.documentElement.style.setProperty("--light-accent", "#C4DBED");
		document.documentElement.style.setProperty("--pale-accent", "#F2F6FF");
		document.documentElement.style.setProperty("--page-count", 2);
	} else if(type == "user") {
		document.documentElement.style.setProperty("--dark-accent", "#CC442C");
		document.documentElement.style.setProperty("--accent", "#DA8653");
		document.documentElement.style.setProperty("--light-accent", "#F3BA92");
		document.documentElement.style.setProperty("--pale-accent", "#FFECD7");
		document.documentElement.style.setProperty("--page-count", 3);
	}
	return(<></>)

}

export function Navigation({type}) {
	if(type == "admin") { return (
		<div>
			<Theme type={type}/>
			<nav>
				<ul className="navigation">
					<li><NavLink to="/admin/itens">Itens</NavLink></li>
					<li><NavLink to="/admin/pedidos">Pedidos</NavLink></li>
				</ul>
				<div id="nav-selector"></div>
			</nav>
			<Outlet />
			<Footer />
		</div>
	)} else if(type == "user") {return (
		<div>
			<Theme type={type}/>
			<nav>
				<ul className="navigation">
					<li><NavLink to="/">Home</NavLink></li>
					<li><NavLink to="/loja">Loja</NavLink></li>
					<li><NavLink to="/pedir">Pedir</NavLink></li>
				</ul>
				<div id="nav-selector"></div>
			</nav>
			<Outlet />
			<Footer />
		</div>
	)}
}

export function MyRoutes() {
	const [authToken, setAuthToken] = useState("");

	function handleSetAuthToken(token) {
		setAuthToken(token);
	}

	return (
		<Routes>
			<Route element={<Navigation type="user"/>}>
				<Route index element={<Home />} />
				<Route path="/loja" element={<Loja />} />
				<Route path="/pedir" element={<Pedir />} />
				<Route path="/produto/:id" element={<Produto />} />
				<Route path="/info" element={<Info />} />
				<Route path="/chat" element={<Chat />} />
			</Route>

			{authToken ? 
				<Route path="/admin" element={<Navigation type="admin"/>}>
					<Route path="itens" element={<Itens authToken={authToken}/>} />
					<Route path="pedidos" element={<Pedidos authToken={authToken}/>} />
					<Route path="produto/:id" element={<EditarProduto authToken={authToken}/>} />
					<Route path="produto" element={<EditarProduto authToken={authToken}/>} />

				</Route> :
				<Route path="/admin/*" element={<><Theme type="admin"/> <Login setAuthToken={handleSetAuthToken}/></>} />
			}
		</Routes>
	);
}
