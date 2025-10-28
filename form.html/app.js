function handleFormSubmit(event){
  event.preventDefault()
  console.log(event);
  const name = event.target[0].value;
  const phNo= event.target[1].value;
  const gender = event.target[2].value;


const a = document.getElementById("form-entries");

const div = document.createElement("div");

div.innerHTML=`
<h1>${name}</h1>
<h2>${phNo}</h2>
<h2>${gender}</h2>`
a.appendChild(div)

}