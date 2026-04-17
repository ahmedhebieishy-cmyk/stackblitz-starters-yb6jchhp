import { games } from "./data.js";

export const library = {
	title : "Games",
	icon  : `
		<svg id="games-icon" viewBox="-20 -30 260 260">
		<rect class="out" width="131.91931" height="169.68245" x="14.601755" y="13.846492" />
		<g class="in">
			<rect width="17.622807" height="147.55646" x="27.692984" y="25.660027"/>
			<rect width="17.622807" height="147.55646" x="56.392986" y="25.660027"/>
			<rect width="17.622807" height="147.55646" x="85.848251" y="25.902319"/>
			<rect width="17.622807" height="147.55646" x="114.8" y="25.175438" />
		</g>
		<rect class="out" width="39.273697" height="169.68245" x="171.00676" y="-20.448244" transform="rotate(10.788234)" />
		<rect class="in"  width="17.622807" height="147.55646" x="182.08395" y="-8.8959284" transform="rotate(10.788234)" />
		</svg>
	`,
	page : document.createElement('main')
}

const pages = library.page.appendChild(document.createElement("div"));
pages.id = "gamelist"
pages.index = 0;

const pagination = library.page.appendChild(document.createElement("ol"));
pagination.className = 'pagination';

const page_size = 5 * 3;
const max_pages = Math.ceil(games.length / page_size);

for(let p = 0, offset = 0; p < max_pages; p++) {

	const current_page = pages.appendChild(document.createElement("ul"));
	pagination.appendChild(document.createElement('li'));

	for (let c = 0; c < 15; c++) {

		const cell = current_page.appendChild(document.createElement("li"));
		const g = c + offset;

		if (g < games.length) {
			const icon = cell.appendChild(document.createElement('img'));
			icon.src = `img/library/${games[g].icon}`;
		}
	}
	offset += 15;
}

snap_to_page();

function snap_to_page(scroll_distance = 0) {

	let test_function = null;
	let test_position = scroll_distance;

	const viewport = pages.getBoundingClientRect();
	if (window.getComputedStyle(pages).writingMode === "horizontal-tb") {
		test_position += viewport.height / 2 + viewport.y;
		test_function = function (rect) {
			return (rect.height / 2 + rect.y) - test_position;
		}
	} else {
		test_position += viewport.width  / 2 + viewport.x;
		test_function = function (rect) {
			return (rect.width / 2 + rect.x) - test_position;
		}
	}

	const scroll_direction = Number(scroll_distance > 0) - Number(scroll_distance < 0);
	let active  = pages.index;
	let closest = Infinity;

	for(let p = 0; p < pages.children.length; p++) {

		const vector = test_function(pages.children[p].getBoundingClientRect());
		const dir = Number(vector > 0) - Number(vector < 0);
		const distance = Math.abs(vector);

		if (dir === scroll_direction && distance < closest) {
			closest = distance;
			active  = p;
		}
	}
	pages.children[pages.index].classList.remove('selected');
	pagination.children[pages.index].classList.remove('selected');

	pages.index = active;

	pages.children[pages.index].classList.add('selected');
	pagination.children[pages.index].classList.add('selected');

	pages.children[pages.index].scrollIntoView({
		block : "center",
		inline : "center",
		behavior : "smooth"
	});
}

pages.onwheel = function(e) {
	snap_to_page(e.deltaX + e.deltaY);
}
