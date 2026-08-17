function removeAIOverView(search) {
	if (!search) {
		return;
	}
	console.log(search);
	search.remove();
}

removeAIOverView(document.querySelector("div[data-aquarium]"));
const x = document.evaluate("//div[text()=\"AI Overview\"]", document).iterateNext();
console.log(x);