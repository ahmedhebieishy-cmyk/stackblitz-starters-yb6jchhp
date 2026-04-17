import { title } from "./common.js";
import { games } from "./data.js";
import { communities } from "./data.js";

export const news = {
	title : "News",
	icon  : `
	<svg id="news-icon" viewBox="-30 -40 280 280">
		<path class="in" d="m 14.241379,16.555603 4.450431,147.932327 70.672845,8.72285 22.786205,16.73362 30.44095,-22.43018 66.92183,-3.35485 L 206.32198,20.471982 100.93578,9.0788793 Z"/>
		<path class="out" d="M 0.03189697,3.7763159 H 222.17909 c -0.14894,36.8881171 -0.0862,126.2649241 -0.0711,172.0956141 h -88.308 c -4.37376,3.81382 -16.729,22.51202 -22.7,30.62807 -8.49583,-10.70071 -15.590633,-20.48554 -22.862929,-30.62807 H -0.00480137 c 0,-58.90819 0.03669834,-113.54783 0.03669834,-172.0956141 z M 200.92149,21.2 H 21.237359 c 0,0 -0.180832,91.67073 0.07821,137.5 h 69.057238 c 3.829394,0 3.845956,0.42085 7.427193,4.4 l 13.3,16.8 c 5.4,-7.3 9.8,-12.9 13,-16.8 3.68835,-3.88247 3.01444,-4.4 6.24254,-4.4 h 70.89755 c -0.0747,-9.80181 -0.23341,-132.427112 -0.3186,-137.5 z M 179.9,60.8 v -5.4 c 0,-1.4 -0.5,-2.6 -1.5,-3.6 -1,-1 -2.3,-1.5 -3.8,-1.5 h -127 c -1.4,0 -2.6,0.5 -3.6,1.5 -1,1 -1.5,2.2 -1.5,3.6 v 5.4 c 0,1.4 0.5,2.6 1.5,3.7 1,1.1 2.2,1.6 3.6,1.6 h 127 c 1.6,0 2.8,-0.5 3.8,-1.6 1,-1 1.5,-2.3 1.5,-3.7 z m 0,31.7 v -5.1 c 0,-1.5 -0.5,-2.8 -1.5,-3.8 -1,-1 -2.3,-1.5 -3.8,-1.5 h -127 c -1.4,0 -2.6,0.5 -3.6,1.5 -1,1 -1.5,2.3 -1.5,3.8 v 5.1 c 0,1.6 0.5,2.8 1.5,3.8 1,1 2.2,1.5 3.6,1.5 h 127 c 1.6,0 2.8,-0.5 3.8,-1.5 1,-1 1.5,-2.2 1.5,-3.8 z m 0,31.7 v -5.1 c 0,-1.6 -0.5,-2.8 -1.5,-3.8 -1,-1 -2.3,-1.5 -3.8,-1.5 h -127 c -1.4,0 -2.6,0.5 -3.6,1.5 -1,1 -1.5,2.3 -1.5,3.8 v 5.1 c 0,1.6 0.5,2.8 1.5,3.8 1,1 2.2,1.5 3.6,1.5 h 127 c 1.6,0 2.8,-0.5 3.8,-1.5 1,-1 1.5,-2.2 1.5,-3.8 z"/>
	</svg>`,
	page : document.createElement('main')
}

const wrapper = news.page.appendChild(title("./img/ico/news_sharp.svg", "News Feed", "Stay up to date on game news"));
wrapper.className = "wrap";

const recent_section = wrapper.appendChild(document.createElement('section'));
recent_section.id = "recent_news";
const header = recent_section.appendChild(document.createElement('header'));
header.innerHTML = 'Featured';

const articles = recent_section.appendChild(document.createElement('ul'));

const notifications = [
	{
		title : "New System Update Available!",
		community : 0,
		time : 34534,
		attachment : {
			type : 'image',
			url  : "./img/news/update.jpg"
		}
	}
];

for (const post of notifications) {

	const container = articles.appendChild(document.createElement('li'));
	container.className = 'article';

	const pic = container.appendChild(document.createElement('div'));
	pic.style.backgroundImage = `url(${post.attachment.url})`;

	const headline   = container.appendChild(document.createElement('h3'));
	const attachment = headline.appendChild(document.createElement('img'));
	attachment.src = `./img/communities/${communities[post.community].icon}`;
	headline.innerHTML += post.title;
}