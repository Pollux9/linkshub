let links = [];
let names = [];
let images = [];

let list = document.getElementById("list");

loadStorage();

//funzione
function createLink() {
  let link = window.prompt("Insert URL");

  if (link != "" && link != null) {
    link = link.toLowerCase();
    let name = window.prompt("Insert Link Name");

    if (name != "" && name != null) {
      links.push(link);
      names.push(name);
      images.push("none");

      createCard(link, name);

      let myJsonLinks = JSON.stringify(links);
      let myJsonNames = JSON.stringify(names);
      let myJsonImages = JSON.stringify(images);

      updateStorage(myJsonLinks, myJsonNames, myJsonImages);
    }
  }
}

//funzione
function createCard(link, name) {

  let linksLength = links.length - 1;

  let card = document.createElement("div");
  list.appendChild(card);
  card.className = "card";

  let cardImage = document.createElement("div");
  card.appendChild(cardImage);
  cardImage.className = "cardImage";

  let cardImageInput = document.createElement("input");
  cardImage.appendChild(cardImageInput);
  cardImageInput.className = "cardImageInput";
  cardImageInput.setAttribute("type", "file");
  cardImageInput.addEventListener("change", function (){
    const reader = new FileReader();
    reader.addEventListener("load", function() {
      images[linksLength] = reader.result;
      addImage(linksLength, reader.result);

      let myJsonLinks = JSON.stringify(links);
      let myJsonNames = JSON.stringify(names);
      let myJsonImages = JSON.stringify(images);

      updateStorage(myJsonLinks, myJsonNames, myJsonImages);
    });
    reader.readAsDataURL(this.files[0]);
  });

  let cardNameContainer = document.createElement("div");
  card.appendChild(cardNameContainer);
  cardNameContainer.className = "cardNameContainer";

  let cardName = document.createElement("a");
  cardNameContainer.appendChild(cardName);
  cardName.className = "cardName";
  cardName.innerHTML = name;
  cardName.href = link;
  cardName.target = "_blank";

  let trashIcon = document.createElement("i");
  cardNameContainer.appendChild(trashIcon);
  trashIcon.className = "fi fi-rr-delete";
  trashIcon.setAttribute("onclick", `removeLink(${linksLength});`);
}

//funzione
function printInfo() {
  console.log(links);
  console.log(names);
  console.log(images);
}

//funzione
function removeLink(n) {
  let text = "Are you sure you want to delete the selected link?"
  if(confirm(text)){
    let cardToEliminate = document.getElementsByClassName("card")[n];
    cardToEliminate.remove();
    links.splice(n, 1);
    names.splice(n, 1);
    images.splice(n, 1);
    let cardDeleteIcon = document.getElementsByClassName("fi fi-rr-delete");
    for (let i = 0; i < cardDeleteIcon.length; i++) {
      cardDeleteIcon[i].setAttribute("onclick", `removeLink(${i});`);
    }

    let myJsonLinks = JSON.stringify(links);
    let myJsonNames = JSON.stringify(names);
    let myJsonImages = JSON.stringify(images);

    if (links.length == 0) {
          clearItems();
    } else {
          updateStorage(myJsonLinks, myJsonNames, myJsonImages);
    }
  }
}

//funzione
function loadStorage() {
  if (localStorage.length == 0) {
  } else {
    let parsedLinks = JSON.parse(localStorage.getItem("links"));
    let parsedNames = JSON.parse(localStorage.getItem("names"));
    let parsedImages = JSON.parse(localStorage.getItem("images"));
    links = parsedLinks;
    names = parsedNames;
    images = parsedImages;

    for (let i = 0; i < parsedLinks.length; i++) {
      createCard(parsedLinks[i], parsedNames[i]);
      if(images[i] != "none"){
        document.getElementsByClassName("cardImage")[i].style.background = `url(${images[i]})`;
        document.getElementsByClassName("cardImage")[i].style.backgroundSize = "cover";
        document.getElementsByClassName("cardImage")[i].style.backgroundPosition = "center";
      }
    }
  }
}

//funzione
function updateStorage(myJsonLinks, myJsonNames, myJsonImages) {
  if (localStorage.length == 0) {
    setItems(myJsonLinks, myJsonNames, myJsonImages);
  } else {
    clearItems();
    setItems(myJsonLinks, myJsonNames, myJsonImages);
  }
}

//funzione
function setItems(myJsonLinks, myJsonNames, myJsonImages) {
  localStorage.setItem("links", myJsonLinks);
  localStorage.setItem("names", myJsonNames);
  localStorage.setItem("images", myJsonImages);
}

//funzione
function clearItems() {
  localStorage.clear();
}

//funzione
function addImage(n, url){
  let backgroundDiv = document.getElementsByClassName("cardImage")[n];
  backgroundDiv.style.background = `url(${url})`;
  backgroundDiv.style.backgroundSize = "cover";
  backgroundDiv.style.backgroundPosition = "center";
}

function searchLink(){
  alert("Not yet available");
}