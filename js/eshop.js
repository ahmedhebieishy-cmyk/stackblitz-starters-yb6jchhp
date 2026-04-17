import {title} from "./common.js";

export const eshop = {
	title : "eShop",
	icon  : `
	<svg id="eshop-icon" viewBox="10 15 240 240">
		<path class="in"  d="M 45.344828,86.896552 41.37931,213.10345 217.93103,214.65517 206.55172,88.275862 Z"/>
		<path class="out" d="M202.9,93l7.5,115.7H45.6L53.1,93H202.9 M216.1,79H39.9l-9.3,143.7h194.6L216.1,79L216.1,79L216.1,79z   M168.7,119.7V65.9c0-15.5-12.6-28.1-28.1-28.1h-25.3c-15.5,0-28.1,12.6-28.1,28.1v53.8c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V65.9  c0-7.8,6.3-14.1,14.1-14.1h25.3c7.8,0,14.1,6.3,14.1,14.1v53.8c0,0.6,0.4,1,1,1h12C168.3,120.7,168.7,120.2,168.7,119.7z"/>
	</svg>
	`,
	page : document.createElement('main')
}

const wrapper = eshop.page.appendChild(title("./img/ico/eshop.svg", "eShop", "Find more games to add to your library"));

/*
	Show Featured games
*/