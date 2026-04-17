import { games, posts, users} from "./data.js";
import {title} from "./common.js";

/*
	Communities will just show activity in different Miiverse communities as well as upcoming events.

	It will have what the Wii U Miiverse had except for the friends list, play journal, and developer activity feed.

*/

export const miiverse = {
	title : "Miiverse",
	icon  : `
	<svg id="miiverse-icon" viewBox="-11 -8 270 230">
		<path class="in" d="M 96.473276,17.935345 75.706034,52.29569 43.422414,48.519828 19.44569,67.776724 l 7.551724,43.044826 -18.1241381,41.72328 20.2008621,20.20086 3.02069,25.10948 90.054312,11.70517 91.75345,-13.02672 6.23017,-30.39569 19.0681,-11.32759 -25.86465,-45.87672 13.40431,-30.395689 -22.46638,-29.640517 -41.34569,2.45431 -10.95,-37.758621 -32.66121,-6.6077582 z"/>
		<path class="out" d="m 245.6,153.3 c 0,7.3 -2.5,12.9 -7.5,16.7 -5,3.8 -10.1,5.7 -15.4,5.7 4.4,9.3 4.2,17.2 -0.5,23.7 -4.7,6.4 -13.6,9.7 -26.8,9.7 h -33.3 c -1.9,6.7 -11.3,10 -28.2,10 h -23.1 c -16.6,0 -26,-3.3 -28.2,-10 h -32 c -13.3,0 -22.4,-3.3 -27.1,-9.8 -4.7,-6.5 -4.9,-14.5 -0.6,-24 -5.1,0 -10.2,-1.9 -15.3,-5.8 C 2.6,165.6 0,160.1 0,153 c 0,-8.2 3.5,-14.5 10.5,-18.9 2.9,-5 4.8,-8.2 5.6,-9.8 2.2,-4.4 4.2,-8.1 6,-11.2 C 15.7,104.6 12.6,94.5 12.6,83 12.6,70.3 16.5,59.6 24.2,51.1 32,42.6 41.8,38.3 53.6,38.3 60.4,38.3 66.7,39.9 72.5,43 74.7,30.6 80.4,20.3 89.7,12.2 99,4 109.9,0 122.3,0 c 12.7,0 23.8,4.2 33.2,12.6 9.4,8.4 15.1,19 17.1,31.9 5.9,-2.9 12.2,-4.4 18.9,-4.4 11.8,0 21.8,4.2 29.8,12.5 8.1,8.3 12.1,18.5 12.1,30.6 0,10.7 -3.3,20.2 -9.8,28.4 3.1,5.4 5.1,8.9 5.8,10.5 2,3.7 4.1,8 6.3,12.8 6.6,4.5 9.9,10.7 9.9,18.4 z M 63.8,194.6 c 5.3,0 7.9,-1.2 7.9,-3.5 0,-2.9 -1.8,-5.1 -5.4,-6.5 1.6,-7.3 2.7,-14.1 3.5,-20.5 -7.1,-3.7 -10.7,-9.5 -10.7,-17.2 0,-6.2 2.2,-11.1 6.6,-14.7 4.4,-3.6 8,-5.4 10.6,-5.4 l -9.1,-15.4 c -0.3,-0.3 -0.2,-0.7 0.2,-1.2 3.9,-2.6 6.9,-6.4 9.2,-11.4 C 78.9,93.8 80,88.6 80,83 80,74.5 77.6,67.3 72.7,61.4 67.8,55.6 61.4,52.7 53.5,52.7 c -7.9,0 -14.4,2.9 -19.3,8.7 -5,5.8 -7.5,13 -7.5,21.6 0,5.6 1.1,10.9 3.4,15.8 2.3,5 5.3,8.8 9.2,11.4 0.6,0.3 0.8,0.7 0.5,1.2 -2.3,3.4 -6,9.6 -10.9,18.4 l -8.2,15.1 c -4.2,1.1 -6.3,3.7 -6.3,7.9 0,2.2 0.8,4 2.4,5.6 1.6,1.6 3.6,2.3 5.9,2.3 2.2,0 4.1,-0.8 5.7,-2.3 1.6,-1.6 2.4,-3.4 2.4,-5.6 0,-1.7 -0.5,-3.3 -1.4,-4.7 l 8.4,-14.9 0.5,-0.5 c 0.3,0 0.4,0.3 0.2,0.9 -1.1,3.3 -1.6,6.8 -1.6,10.5 0,7.9 1.4,21.4 4.2,40.3 -1.4,0.5 -2.6,1.4 -3.7,2.7 -1.1,1.3 -1.6,2.6 -1.6,3.8 0,2.3 2.7,3.5 8.2,3.5 4.7,0 7,-1.2 7,-3.5 0,-2 -0.6,-3.7 -1.9,-4.9 l 0.2,-22.6 c 1.9,0.3 3.3,0.5 4.4,0.5 1.4,0 2.9,-0.2 4.4,-0.5 l 0.2,22.6 c -1.2,1.2 -1.9,2.9 -1.9,4.9 0.2,2.5 2.6,3.7 7.4,3.7 z M 157,154.8 c 2.2,2.1 4.8,3.1 7.9,3.1 3.1,0 5.8,-1 8,-3.1 2.2,-2.1 3.4,-4.6 3.4,-7.6 0,-5.3 -2.9,-8.8 -8.6,-10.5 -4.5,-9.8 -8.3,-17.7 -11.4,-23.8 -3.7,-7.1 -8.9,-15.1 -15.6,-24 -0.3,-0.6 -0.2,-1.1 0.2,-1.4 5.4,-3.6 9.8,-8.4 13,-14.6 3.3,-6.1 4.9,-12.8 4.9,-19.9 0,-11 -3.5,-20.2 -10.6,-27.6 C 141.1,18 132.5,14.3 122.2,14.3 112.1,14.3 103.5,18 96.4,25.4 89.5,32.9 86,42.1 86,53.1 c 0,7.3 1.6,14 4.8,20 3.2,6.1 7.5,10.9 12.9,14.4 0.5,0.3 0.5,0.8 0.2,1.4 -6.8,9 -11.9,17 -15.4,24 l -11.6,23.8 c -5.6,1.6 -8.4,5.1 -8.4,10.5 0,2.9 1.1,5.5 3.3,7.6 2.2,2.1 4.8,3.1 7.9,3.1 3.1,0 5.7,-1 7.9,-3.1 2.2,-2.1 3.3,-4.6 3.3,-7.6 0,-2.3 -0.6,-4.4 -1.9,-6.1 8.4,-15.8 12.7,-24 13,-24.5 0.5,-0.6 0.8,-0.9 0.9,-0.9 0.3,0.2 0.3,0.5 0,1.2 -2,6.2 -3,13 -3,20.3 0,2.5 0.5,8.2 1.5,17.1 1,8.9 2.1,17.3 3.1,25 l 1.6,11.7 c -2,0.8 -3.7,2.1 -5,3.8 -1.3,1.8 -2,3.5 -2,5 0,3.1 3.6,4.7 10.7,4.7 6.4,0 9.6,-1.6 9.6,-4.7 0,-2.6 -0.9,-4.8 -2.8,-6.5 V 163 c 1.9,0.5 3.7,0.7 5.6,0.7 1.9,0 3.7,-0.2 5.6,-0.7 v 30.3 c -1.9,1.7 -2.8,3.9 -2.8,6.5 0,3.1 3.3,4.7 9.8,4.7 7.1,0 10.7,-1.6 10.7,-4.7 0,-1.5 -0.7,-3.2 -2.1,-5 -1.4,-1.8 -3.1,-3.1 -5.1,-3.8 4.3,-30.3 6.5,-48.2 6.5,-53.8 0,-6.4 -1,-13.1 -3,-20.3 -0.3,-0.6 -0.3,-1 0,-1.2 0.3,0 0.5,0.3 0.7,0.9 l 13.3,24.5 c -1.4,1.6 -2.1,3.6 -2.1,6.1 0.1,3 1.2,5.5 3.3,7.6 z m 65.8,6.4 c 2.3,0 4.3,-0.8 6,-2.3 1.7,-1.5 2.4,-3.4 2.4,-5.6 0,-4 -2.1,-6.6 -6.3,-7.7 -3.1,-7 -5.7,-12.6 -7.9,-16.8 -3.4,-6.2 -7.1,-12.7 -11.2,-19.3 -0.2,-0.5 0,-0.9 0.5,-1.4 8.7,-5.7 13,-14.1 13,-24.9 0,-8.2 -2.6,-15.1 -7.9,-20.5 -5.3,-5.4 -11.9,-8.2 -19.8,-8.2 -7.8,0 -14.3,2.8 -19.7,8.3 -5.3,5.5 -8,12.3 -8,20.4 0,11 4.4,19.3 13.1,24.9 0.5,0.5 0.5,0.9 0.2,1.4 l -9.6,17 c 2.8,0 6.5,1.8 11.2,5.4 4.7,3.6 7,8.5 7,14.9 0,7.8 -3.7,13.6 -11.2,17.5 l 3.7,20.3 c -1.4,0.6 -2.6,1.6 -3.6,2.8 -1,1.2 -1.5,2.5 -1.5,3.7 0,2.3 2.6,3.5 7.9,3.5 4.7,0 7,-1.2 7,-3.5 0,-2.2 -0.6,-3.8 -1.9,-4.9 v -20.5 c 1.4,0.5 3,0.7 4.9,0.7 2,0 3.7,-0.2 5.1,-0.7 v 20.5 c -1.2,1.1 -1.9,2.7 -1.9,4.9 0,2.3 2.3,3.5 7,3.5 5.3,0 7.9,-1.2 7.9,-3.5 0,-1.2 -0.5,-2.5 -1.5,-3.7 -1,-1.2 -2.2,-2.2 -3.6,-2.8 3.1,-15.5 4.7,-27.6 4.7,-36.4 0,-1.7 -0.2,-3.8 -0.5,-6.2 -0.3,-2.4 -0.6,-4.4 -0.8,-6.1 -0.2,-1.6 -0.3,-2.5 -0.3,-2.7 v -0.7 c 0.3,0 0.5,0.2 0.7,0.5 l 8.2,15.6 c -1.1,1.7 -1.6,3.3 -1.6,4.7 0,2.2 0.9,4 2.6,5.6 1.5,1.6 3.5,2.3 5.7,2.3 z"/>
	</svg>
	`,
	page : document.createElement('main')
}

const wrapper = miiverse.page.appendChild(title("./img/ico/miiverse_no_face.svg", "Communities", "Share your love for games with the Miiverse"));

const new_section = wrapper.appendChild(document.createElement('section'));
new_section.id = "new_communities";
const new_header = new_section.appendChild(document.createElement('header'));
new_header.innerHTML = 'New Communities';

const recent_section_list = new_section.appendChild(document.createElement('ul'));
for (let i = 0; i < 4; i++) {
	const game = recent_section_list.appendChild(document.createElement('li'));
	game.className = "community-card";

	const img = game.appendChild(document.createElement('img'));
	img.src = `img/library/${games[i].icon}`;

	const title = game.appendChild(document.createElement('h3'));
	title.innerHTML = games[i].title;
}

const favorite_section = wrapper.appendChild(document.createElement('section'));
favorite_section.id = "fav_communities";

const fav_header = favorite_section.appendChild(document.createElement('header'));
fav_header.innerHTML = 'Favorite Communities';

const fav_section_list = favorite_section.appendChild(document.createElement('ul'));

for (const post of posts ) {
	post_bubble(post);
}

function post_bubble(post) {
	const post_container = fav_section_list.appendChild(document.createElement('li'));
	post_container.className = "post";

	const header = post_container.appendChild(document.createElement('header'));

	const user = users[post.user];
	header.innerHTML += user.name;

	const bubble = post_container.appendChild(document.createElement('div'));
	bubble.className = 'bubble';

	const community = bubble.appendChild(document.createElement('div'));
	community.className = "community";

	const game = games[post.game];
	const game_icon = community.appendChild(document.createElement('img'));
	game_icon.src = `img/library/${game.icon}`;
	community.innerHTML += game.title;

	const message = bubble.appendChild(document.createElement('div'));
	message.className = 'content';

	if (post.text != "") {
		const p = message.appendChild(document.createElement('p'));
		p.innerHTML = post.text;
	}
	if (post.attachment != null) {
		const attachment = message.appendChild(document.createElement('div'));
		attachment.className = "attachment";
		const img = attachment.appendChild(document.createElement('img'));
		img.src = `img/miiverse/${post.attachment}`;
	}
}
