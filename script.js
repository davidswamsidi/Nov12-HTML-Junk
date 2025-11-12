// 1. Get the elements from the HTML
const modal = document.getElementById("myModal");
const btn = document.getElementById("openPopupBtn");
const span = document.getElementsByClassName("close-btn")[0];

// 2. When the user clicks the button, open the modal 
btn.onclick = function() {
  modal.style.display = "flex";
}

// 3. When the user clicks on (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// 4. When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}