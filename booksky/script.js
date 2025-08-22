//selecting popupbox popup overlay button
var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup")

addpopupbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})
//select the cancel button
var cancelpopup=document.getElementById("cancel-popup")
cancelpopup.addEventListener("click" ,function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//select the  container,add-book,book-title-input,book-author-input,book-author-input,book-desscription-input
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktittleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdesscriptioninput=document.getElementById("book-desscription-input")

addbook.addEventListener("click", function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktittleinput.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <p>${bookdesscriptioninput.value}</p>
    <button onclick="deletebook(event)">DELETED</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event){
    event.target.parentElement.remove()
}
