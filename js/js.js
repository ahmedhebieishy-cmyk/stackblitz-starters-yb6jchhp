"use strict";

import { users, games } from "./js/data.js"
import { create_user_pic } from "./js/common.js"

import { journal } from "./js/journal.js"
import { library } from "./js/games.js"
import { settings } from "./js/settings.js"
import { controllers } from "./js/controllers.js"
import { eshop } from "./js/eshop.js"
import { miiverse } from "./js/miiverse.js"
import { news } from "./js/news.js"

document.body.className = "horizontal-layout";
document.documentElement.setAttribute('theme-type', 'light');

setTheme('default', false);

const applets = [
	//library,
	journal,
	miiverse,
	news,
	eshop,
	controllers,
	settings,
];

const home_menu = document.body.appendChild(document.createElement("div"));
home_menu.id = "home-menu";

const pages = home_menu.appendChild(document.createElement("div"));
pages.id = "gamelist"
pages.index = 0;

const pagination = home_menu.appendChild(document.createElement("ol"));
pagination.className = 'pagination';

const applet_previews = document.body.appendChild(document.createElement('ul'));
applet_previews.id = "pages";

const navbar = document.body.appendChild(document.createElement('nav'));
navbar.id = "navbar";
navbar.onpointerenter = function() {
	applet_previews.classList.add('show_preview');
}
navbar.onpointerleave = function() {
	applet_previews.classList.remove('show_preview');
}

const user = document.body.appendChild(document.createElement('div'));
user.id = "currentUser";
user.appendChild(create_user_pic(users[0]));

const applets_container = navbar.appendChild(document.createElement("div"));
applets_container.id = "applets"

const system_area = navbar.appendChild(document.createElement("div"));
system_area.id = "system-area";

const time = system_area.appendChild(document.createElement("time"));

for (const applet of applets) {

	const launcher = applets_container.appendChild(document.createElement('a'));
	launcher.innerHTML = applet.icon;

	const page = applet_previews.appendChild(document.createElement('li'));
	page.id = applet.title;
	page.appendChild(applet.page);

	launcher.onpointerenter = function() {
		page.classList.add('selected');
	}
	launcher.onpointerleave = function() {
		page.classList.remove('selected');
	}
}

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
updateClock();
setInterval(updateClock, 1000 * 60);

function updateClock() {
	const date = new Date();
	const str = `${date.getHours() % 13}:${date.getMinutes().toString().padStart(2, '0')} ${date.getHours() >= 12 ? 'P':'A'}M`;
	time.innerHTML = str;
}

async function setTheme(url, compressed = false) {

	url = `./themes/${url}.css`;

	//const response = (compressed) ? await compressed() : await uncompressed();
	const response = await uncompressed();

	if (document.adoptedStyleSheets.length < 1)
		document.adoptedStyleSheets.push(new CSSStyleSheet());

	document.adoptedStyleSheets[0].replaceSync(await response.text());

	async function compressed() {
		const response = await fetch(url + '.gz');
		return new Response(response.body.pipeThrough(new DecompressionStream("gzip")));
	}
	async function uncompressed() {
		return await fetch(url);
	}
}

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