
// Function to create dialog and execute function on confirmation
export function display(onConfirm) {
	// Get dialog and add onClose
	const dialog = document.getElementById("confirmation-dialog")
	dialog.onclose = (event) => {
		if(event.target.returnValue == "confirm") onConfirm()
		// Set return to null (prevent confirming with ESC or back)
		event.target.returnValue = ""
	}
	// Show
	dialog.showModal()

}

// Dialog
export default function ConfirmationDialog() {
	// On confirm add return value
	function confirm(e) {
		e.preventDefault()
		e.target.form.parentElement.close("confirm")
	}
	
	// On cancel add return value
	function cancel(e) {
		e.preventDefault()
		e.target.form.parentElement.close("cancel")
	}

	// Return dialog
	return (
		<dialog id="confirmation-dialog" closedby="closerequest"><form method="dialog" id="confirmation-form">
			<div>
				<p>Certeze que deseja realizar essa ação?</p>
				<p>Essa ação não pode ser revertida.</p>
			</div>
			<button onClick={confirm}> Confirmar </button>
			<button onClick={cancel}> Cancelar </button>
		</form></dialog>
	)
}
