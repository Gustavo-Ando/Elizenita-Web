import axios from "axios"

export function urlFromData(data){
	let imageArray = new Uint8Array(data)
	let imageBlob = new Blob([imageArray], {type: 'image/jpeg'});
	return URL.createObjectURL(imageBlob)
}

export function waitForElm(selector) {
    return new Promise(resolve => {
        if (document.querySelector(selector)) {
            return resolve(document.querySelector(selector));
        }

        const observer = new MutationObserver(mutations => {
            if (document.querySelector(selector)) {
                observer.disconnect();
                resolve(document.querySelector(selector));
            }
        });

        // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

export function waitForElms(selector) {
    return new Promise(resolve => {
        if (document.querySelectorAll(selector)) {
            return resolve(document.querySelectorAll(selector));
        }

        const observer = new MutationObserver(mutations => {
            if (document.querySelectorAll(selector)) {
                observer.disconnect();
                resolve(document.querySelectorAll(selector));
            }
        });

        // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

export function animateNav(index) {
	waitForElm("#nav-selector").then((el) => {
		document.documentElement.style.setProperty("--next-page-index", index);
		el.style.animation = 'none';
		el.offsetHeight; /* trigger reflow */
			el.style.animation = 'anim 0.2s forwards ease';
		el.onanimationend =  () => {
			document.documentElement.style.setProperty("--page-index", index);
		}
	})
}

export async function getData(url, authToken) {
    return await fetch("/api" + url, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
			"Authorization": "Basic " + authToken
        },
    }).then((result) => {
		if(result.ok) return result.json()
		else throw result.status;
	}).then((result) => {
		return result;
	}).catch((error) => {
		console.error(error)
	})
}

export async function sendData(url, data, authToken, form_data=false) {
	let promise
	if(form_data) { promise = axios.post("/api" + url, 
		data,
		{ headers: {
			"Content-Type" : "multipart/form-data",
			"Authorization": "Basic " + authToken
		}}
	)} else { promise = fetch("/api" + url, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Authorization": "Basic " + authToken
		},
		body: JSON.stringify(data),
	})}

	return await promise.then((result) => {
		if(result.ok) return result.json()
		else return result.status;
	}).then((result) => {
		return result;
	}).catch((error) => {
		console.error(error)
	})

}

export async function updateData(url, data, authToken, form_data=false) {
	let promise
	if(form_data) { promise = axios.put("/api" + url, 
		data,
		{ headers: {
			"Content-Type" : "multipart/form-data",
			"Authorization": "Basic " + authToken
		}}
	)} else { promise = fetch("/api" + url, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json",
			"Authorization": "Basic " + authToken
		},
		body: JSON.stringify(data),
	})}

	return await promise.then((result) => {
		if(result.ok) return result.json()
		else return result.status;
	}).then((result) => {
		return result;
	}).catch((error) => {
		console.error(error)
	})

}

export async function deleteData(url, authToken) {
	return await fetch("/api" + url, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
			"Authorization": "Basic " + authToken
		},
	}).then((result) => {
		if(result.ok) return result.json()
		else return result.status;
	}).then((result) => {
		return result;
	}).catch((error) => {
		console.error(error)
	})

}

export function capitalize(val){
	if(!val) return ""
	return val.charAt(0).toUpperCase() + val.slice(1)
}

export function MakeSelect({options, id, req, defaultValue=""}) {
	const items = []
	if(options) for(let op of options){
		items.push(<option key={op} value={op} className={defaultValue == op ? "default-option" : ""}>{capitalize(op)}</option>)
	}

	if(req) {return (
	<select id={id} name={id} defaultValue={defaultValue} className="verifyChange required">
		<option value="" disabled hidden className={defaultValue == null ? "default-option" : ""}> Selecione um item</option>
		{items}	
	</select>
	)} else return (
	<select id={id} name={id} defaultValue={defaultValue} className="verifyChange">
		<option value="" className={defaultValue == null ? "default-option" : ""}> Selecione um item</option>
		{items}	
	</select>
	)
}

export const realFormat = new Intl.NumberFormat("pt-br", {style: "currency", currency: "BRL"})
