function removeAIOverView(search) {
	if (!search) {
		return;
	}
	console.log(search);
	search.remove();
}

function findTop(mxContent) {
	if (!mxContent) {
		return;
	}
	let parent = mxContent.parentElement;
	while (parent && parent.parentElement && parent.parentElement.id != "rcnt") {
		parent = parent.parentElement;
	}
	return parent;
}

//removes standard ai overview and in-results overview,
removeAIOverView(document.querySelector("div[data-aquarium]"));

const mxContent = document.querySelector("div#m-x-content");
//removes standard ai overview, in results overview,
//awkwardly terminates question overview
// removeAIOverView(mxContent);

//removes higher level for question-style ai overviews, removes properly
const mxAncestor = findTop(mxContent);
removeAIOverView(mxAncestor);


// const s = document.querySelectorAll("div[role='heading'");
// console.log(s)
// const e = document.querySelectorAll("div[data-active='input-plate-active']");
// console.log(e)
// const x = document.evaluate("//div[text()=\"AI Overview\"]", document).iterateNext();
// console.log(typeof x);