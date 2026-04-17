
import { games } from "./data.js"
import { title } from "./common.js"

/*
	The Play Journal would show screenshots, play session history, and achievements
*/


export const journal = {
	title : "Journal",
	icon  : `
<svg id="journal-icon" viewBox="6 187 124.99656 107.53448">
	<path class="out" d="m 24.906569,198.86379 h 86.576051 v 20.7262 l -32.135265,24.98404 -0.213844,8.49221 8.735883,0.47366 23.869256,-18.02339 -0.25603,48.8628 H 24.906569 Z"/>
	<path class="in" d="m 30.898746,204.88061 h 73.414904 l 0.21852,12.19296 -31.870136,25.0435 0.21196,15.42001 17.194433,2.42471 14.117173,-10.94465 0.12802,28.57726 H 30.898746 Z"/>
	<g class="out">
		<path d="m 48.114081,231.76423 h 39.685347 l -2.057864,6.56637 -37.627483,0.0905 z"/>
		<rect width="41.861633" height="6.9129333" x="48.114079" y="215"/>
		<circle cx="37.232613" cy="221.39484" r="5" />
		<circle cx="37.232613" cy="240.08536" r="5" />
		<circle cx="37.232613" cy="260.18405" r="5"/>
		<rect  width="10.881466" height="6" x="27.247271" y="236"/>
		<rect  width="10.881466" height="6" x="26.735201" y="257"/>
		<rect  width="10.881466" height="6" x="26.991236" y="219"/>
	</g>
</svg>`,
	page : document.createElement('main')
}

const recentGames = games.toSorted((a,b)=> {
	return a.lastPlayed - b.lastPlayed
});

const wrapper = journal.page.appendChild(title("./img/ico/journal.svg", "Play Journal", "Look back at your play journey"));

const recent_section = wrapper.appendChild(document.createElement('section'));
recent_section.id = "recent_played";
const header = recent_section.appendChild(document.createElement('header'));
header.innerHTML = 'Recently Played';

const recent_section_list = recent_section.appendChild(document.createElement('ul'));

for (let i = 0; i < 6; i++) {
	const game = recent_section_list.appendChild(document.createElement('li'));

	const img = game.appendChild(document.createElement('img'));
	img.src = `img/library/${recentGames[i].icon}`;

	const lastPlayed = game.appendChild(document.createElement('p'));
	lastPlayed.innerHTML = `${recentGames[i].duration} hours`;
}

const screenshots_section = wrapper.appendChild(document.createElement('section'));
screenshots_section.id = "recent_screenshots";
const screenshot_header = screenshots_section.appendChild(document.createElement('header'));
screenshot_header.innerHTML = 'Recent Screenshots';

const recent_screenshot_section_list = screenshots_section.appendChild(document.createElement('ul'));

for (let i = 0; i < 5; i++) {
	const li = recent_screenshot_section_list.appendChild(document.createElement('li'));

	const img = li.appendChild(document.createElement('img'));
	img.src = `./img/screenshots/shot${i}.jpg`;
}

