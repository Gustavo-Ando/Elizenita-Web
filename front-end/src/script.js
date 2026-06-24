window.onload = function() {
	const items = document.getElementsByClassName("item");
	for(let item of items) {
		item.onclick = function () {
			location.href = "./buy.html";	
		};
	}
	
	const buys = document.getElementsByClassName("buy-button");
	for(let buy of buys) {
		buy.onclick = function () {
			var currentIndex = window.getComputedStyle(document.body).getPropertyValue('--page-index');
			window.location = "./personal.html#index=" + currentIndex;	
		};
	}

	var hash = window.location.hash;
    if (hash.length > 0) {
		var index = hash.replace('#index=','');
		document.documentElement.style.setProperty('--page-index', index);
    }  

}
