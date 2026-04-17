export function create_user_pic(user) {
	const container = document.createElement('div');
	container.className = "userpic";

	const userPic = container.appendChild(document.createElement("img"));
	userPic.src = `img/mii/${user.avatar}.png`;
	return container;
}

export function title(icon, name, desc) {
	const wrapper = document.createElement("div");
	wrapper.className = "wrap";

	const title = wrapper.appendChild(document.createElement("h1"));
	title.className = "title";
	const logo = title.appendChild(document.createElement("img"));
	logo.src = icon;
	title.innerHTML += name;

	const description = wrapper.appendChild(document.createElement("h2"));
	description.className = "description";
	description.innerHTML = desc;

	return wrapper;
}
