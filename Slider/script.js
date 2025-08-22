let scrollContainer = document.querySelector(".gallery");
let backbtn= document.getElementById("backBtn");
let nextbtn= document.getElementById("nextBtn");

scrollContainer.addEventListener("wheel",(evt)=>{
    // evt.preventDefault();
    // scrollContainer.style.scrollBehavior = "auto";
    // scrollContainer.scrollLeft += evt.deltaY * 0.5;

    if (Math.abs(evt.deltaY) > Math.abs(evt.deltaX)) {
        return;  // Don't prevent default for vertical scroll
    }

    evt.preventDefault();  // Prevent default scroll behavior for horizontal scroll

    // Set scroll behavior to "auto" to prevent smooth scroll
    scrollContainer.style.scrollBehavior = "auto";  

    // Move scroll horizontally based on vertical wheel scroll
    scrollContainer.scrollLeft += evt.deltaY * 0.5;
    
});

nextbtn.addEventListener("click" , ()=>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft += 900;
});

backbtn.addEventListener("click" , ()=>{
    scrollContainer.style.scrollBehavior = "smooth";
    scrollContainer.scrollLeft -= 900;
});