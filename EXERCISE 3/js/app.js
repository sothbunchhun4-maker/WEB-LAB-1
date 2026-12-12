   const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  let color=randomColor();
  let card=document.createElement("div");
  card.className="card";
  card.style.backgroundColor=color;
   
   
  // 2 - Set card text
  let text=document.createElement("p");
  text.innerText="Hello";
  card.appendChild(text);
  
  // 3 - Set card footer
   let footer=document.createElement("div");
   footer.className="card-footer";
   card.appendChild(footer);

  //  4 - Manage footer button
  let removeBtn=document.createElement("button");
  removeBtn.innerText="Remove Card";
  removeBtn.onclick=function(){
    card.remove();
  };
  footer.appendChild(removeBtn);
   

  // 5 - Add card to containers
 let container=document.querySelector(".container");
 container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);