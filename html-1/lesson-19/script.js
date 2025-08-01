function changeById() {
    let title = document.getElementById("title");
    title.textContent = "c помощью getId";
    title.style.color = "red";
}

function changeByClass() {
    let text = document.getElementsByClassName("text")
    text[0].textContent = "первый класс изменен";
    text[1].style.color = "green";
}