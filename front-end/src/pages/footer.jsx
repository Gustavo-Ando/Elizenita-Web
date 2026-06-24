import "./css/footer.css"

// Return page
export default function Footer() {
	return (
		<footer>
			<ul>
				<li><ul>
					<li className="footer-header"> Row 1 </li>
					<li> Item 1 </li>
					<li> Item 2 </li>
				</ul></li>
				<li><ul>
					<li className="footer-header"> Row 2 </li>
					<li> Item 1 </li>
				</ul></li>
				<li><ul>
					<li className="footer-header"> Row 3 </li>
					<li> Item 1 </li>
					<li> Item 2 </li>
					<li> Item 3 </li>
				</ul></li>
			</ul>
		</footer>
	)
}
