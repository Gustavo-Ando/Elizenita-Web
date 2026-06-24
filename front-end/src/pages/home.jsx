import {animateNav} from "../scripts/helper.jsx"
import "./css/home.css"

// Return home page
export default function Home(){
	// Animate top bar to zero'th position
	animateNav(0)
	return (
		<div>
		<div className="segment">
			<div className="image-segment">
				<div className="image"> <img src="https://img.freepik.com/premium-vector/female-character-elderly-woman-people-profile-perfect-social-media-business-presentations-user-interface-ux-graphic-web-design-applications-interfaces-vector-illustration_501069-2269.jpg" /> </div>
				<div className="image-circle"> </div>
				<div className="image-circle"> </div>
			</div>
			<div className="text-segment">
				<h1>Elizenita</h1>
				<h2>Sobre mim</h2>
				<p>Olá! Sou a Elizenita, aprendi a fazer amigurumis vendo vídeos na internet e hoje faço eles no meu tempo livre.
Aqui é meu espaço para mostrá-los e vendê-los, seja bem vindo(a)!</p>
			</div>
		</div>
		
		<div className="segment">
			<div className="text-segment">
				<h1>Amigurumi</h1>
				<h2>Sobre a técnica</h2>
				<p>Amigurumi é uma técnica japonesa de crochê para fazer bichinhos e animaizinhos com enchimento.
Faço gatos, cachorros, galinhas, unicórnios e os mais diversos animais!</p>
			</div>
			<div className="image-segment">
				<div className="image"> <img src="https://maostiqueiras.com.br/wp-content/uploads/2018/04/27021607_1747324458663245_4231761893596780602_o.jpg" /> </div>
				<div className="image-circle"> </div>
				<div className="image-circle"> </div>
			</div>
		</div>
		
		<div className="segment">
			<div className="image-segment">
				<div className="image"><img src="https://gcampaner.com.br/wp-content/uploads/2020/03/loja_fisica_x_loja_online-gcampaner.jpg" /> </div>
				<div className="image-circle"> </div>
				<div className="image-circle"> </div>
			</div>
			<div className="text-segment">
				<h1>Loja</h1>
				<h2>Sobre meu site</h2>
				<p>A loja é uma exposição dos produtos que tenho já prontos. Se não encontrar o animalzinho no tamanho ou cor ideal, considere fazer um pedido personalizado!</p>
			</div>
		</div>
		</div>
	);
}
