//alert("hello js");
let cl = console.log;

const showModal = document.getElementById("showModal");
const backDrop = document.getElementById("backDrop");
const myModal = document.getElementById("myModal");
const addMovie = document.getElementById("addMovie");
const title = document.getElementById("title");
const imgurl = document.getElementById("imgurl");
const rating = document.getElementById("rating");
const info = document.getElementById("info");
const myCloseBtns = Array.from(document.querySelectorAll(".myClose"));
let movieArray = [];

const showModalHandler =(e) =>{
	//toggleShowClass(backDrop, "show");
	//toggleShowClass(myModal, "show");
	//backDrop.classList.add("show");
	//myModal.classList.add("show");
	//backDrop.classList.toggle("show");
	//myModal.classList.toggle("show");
	toggleShowClass();
};

const onCloseHandler =(eve) =>{
	//backDrop.classList.remove("show");
	//myModal.classList.remove("show");
	//backDrop.classList.toggle("show");
	//myModal.classList.toggle("show");
	//toggleShowClass(backDrop, "show");
	//toggleShowClass(myModal, "show");
	toggleShowClass();
};
//function toggleShowClass(ele, nameOfClass){
	//ele.classList.toggle(nameOfClass)
//}

const addMovieHandler = (eve) =>{
	let movieObj = {
		title : title.value,
		imgurl : imgurl.value,
		rating : rating.value,
	}
	movieArray.push(movieObj);
	let result = '';
	movieArray.forEach(obj => {
		result +=`
		      <div class="col-md-4">
				  <div class="card">
				    <div class="card-body">
					  <h5>${obj.title}</h5>
					  <img src="${obj.imgurl}" alt="">
					  <p>${obj.rating}</p>
					</div>
				  </div>
				</div>
		`;
	});
	info.innerHTML = result;
	title.value = '';
	imgurl.value = '';
	rating.value = '';
	toggleShowClass();
}
function toggleShowClass(){
	backDrop.classList.toggle("show");
	myModal.classList.toggle("show");
}



showModal.addEventListener("click", showModalHandler);
addMovie.addEventListener("click", addMovieHandler);

myCloseBtns.forEach(btn => {
	btn.addEventListener("click", onCloseHandler);
})