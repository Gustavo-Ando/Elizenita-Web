import {animateNav} from "../scripts/helper.jsx"
import Loja from "./loja.jsx"

export default function Itens({authToken}) {
	animateNav(0)
	return(
		<Loja authToken={authToken}/>
	)
}
