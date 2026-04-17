import {title} from "./common.js";

export const controllers = {
	title : "Controllers",
	icon  : `
	<div id="controls-icon">
		<svg viewBox="-20 -20 256 256">
			<g transform="scale(0.85)">
				<g id="controller" transform="rotate(-45,145.65382,79.875398)">
					<path class="in"   d="M 173.24138,44.137931 44.358621,177.21379 92.248276,220.02759 121.15862,217.15862 220.24828,115.2 219.58621,84.965517 173.24138,43.034483 Z"/>
					<path class="out"  d="m 176.8,48.9 25,25 c 14.9,14.9 14.9,39 0,53.9 l -73.9,73.9 c -14.9,14.9 -39,14.9 -53.9,0 0,0 0,0 0,0 L 49,176.7 176.8,48.9 m 0,-19.4 c -0.3,0 -0.5,0.1 -0.7,0.3 L 29.8,176.1 c -0.4,0.4 -0.4,1 0,1.4 L 64,211.6 c 20.4,20.4 53.4,20.4 73.7,0 0,0 0,0 0,0 l 73.9,-73.9 c 20.4,-20.4 20.4,-53.4 0,-73.7 0,0 0,0 0,0 L 177.4,29.8 c -0.1,-0.2 -0.4,-0.3 -0.6,-0.3 z m -46.6,129.2 v -0.5 c 0,-9.6 -7.8,-17.3 -17.3,-17.3 h -0.5 c -9.6,0 -17.3,7.8 -17.3,17.3 v 0.5 c 0,9.6 7.8,17.3 17.3,17.3 h 0.5 c 9.5,0.1 17.3,-7.7 17.3,-17.3 z m 20,-49.3 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m 25.1,0 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m -25.1,25.1 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m 25.1,0 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z"/>
				</g>
				<g transform="rotate(180,133.81144,126.41372) translate(20)">
					<g id="controller" transform="rotate(-45,145.65382,79.875398)">
						<path class="in"   d="M 173.24138,44.137931 44.358621,177.21379 92.248276,220.02759 121.15862,217.15862 220.24828,115.2 219.58621,84.965517 173.24138,43.034483 Z"/>
						<path class="out"  d="m 176.8,48.9 25,25 c 14.9,14.9 14.9,39 0,53.9 l -73.9,73.9 c -14.9,14.9 -39,14.9 -53.9,0 0,0 0,0 0,0 L 49,176.7 176.8,48.9 m 0,-19.4 c -0.3,0 -0.5,0.1 -0.7,0.3 L 29.8,176.1 c -0.4,0.4 -0.4,1 0,1.4 L 64,211.6 c 20.4,20.4 53.4,20.4 73.7,0 0,0 0,0 0,0 l 73.9,-73.9 c 20.4,-20.4 20.4,-53.4 0,-73.7 0,0 0,0 0,0 L 177.4,29.8 c -0.1,-0.2 -0.4,-0.3 -0.6,-0.3 z m -46.6,129.2 v -0.5 c 0,-9.6 -7.8,-17.3 -17.3,-17.3 h -0.5 c -9.6,0 -17.3,7.8 -17.3,17.3 v 0.5 c 0,9.6 7.8,17.3 17.3,17.3 h 0.5 c 9.5,0.1 17.3,-7.7 17.3,-17.3 z m 20,-49.3 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m 25.1,0 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m -25.1,25.1 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z m 25.1,0 v 0 c 5,0 9,-4 9,-9 v 0 0 c 0,-5 -4,-9 -9,-9 v 0 0 c -5,0 -9,4 -9,9 v 0 0 c 0,4.9 4,9 9,9 z"/>
					</g>
				</g>
			</g>
		</svg>
		<ul><li></li><li></li><li></li><li></li></ul>
	</div>
	`,
	page : document.createElement('main')
}

const wrapper = controllers.page.appendChild(title("./img/ico/controls_status.svg", "Controllers", "Change your controller figuration"));

const status = wrapper.appendChild(document.createElement("img"));
status.id = 'Switch';
status.src = "./img/switch.svg";

status.onclick = function() {
	document.body.classList.toggle('vertical-layout');
	document.body.classList.toggle('horizontal-layout');
}

const toggle = wrapper.appendChild(document.createElement("p"));
toggle.innerHTML = "Click the Switch to toggle the interface between horizontal and vertical layouts.";