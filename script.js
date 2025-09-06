
function changeText() {
    document.getElementById("myParagraph").innerText = "Gaming helps me relax, have fun, and challenge myself and I can alse meet new people.";
}


function addListItem() {
    let ul = document.getElementById("myList");
    let li = document.createElement("li");
    li.innerText = "New Favorite Game";
    ul.appendChild(li);
}


function removeElement() {
    let ul = document.getElementById("myList");
    if (ul.lastElementChild) {
        ul.removeChild(ul.lastElementChild);
    }
}
