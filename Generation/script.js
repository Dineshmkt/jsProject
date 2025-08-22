// const accessKey = "f4c3OeKyRIsKhSMsMiQhbS4NDcv6I3VhXv5KMgeaDxY"
// const searchForm = document.getElementById("search-form");
// const searchBox = document.getElementById("search-box");
// const searchResult = document.getElementById("search-result");
// const showMoreBtn = document.getElementById("show-more-btn");

// let Keyword ="";
// let page =1;

// async  function searchImages(){
//     Keyword= searchBox.value;
//     const url =`https://api.unsplash.com/search/collections?page=${page}&query=${Keyword}&client_id=${accessKey}`;
 
//     const response = await fetch (url);
//    const data = await response.json();
//   const results= data.results;
//   results.map((result)=>{
//     const image = document.createElement("img");
//     image.src = result.urls.small;
//     const imageLink = document.createElement("a");
//     imageLink.href= result.links.html;
//     imageLink.target ="_blank";

//     imageLink.appendChild(image);

//     searchResult.appendChild(imageLink)
//   })
// }

// searchForm.addEventListener("submit",(e)=>{
//     e.preventDefault();
//     page =1;
//     searchImages();
// })





const accessKey = "f4c3OeKyRIsKhSMsMiQhbS4NDcv6I3VhXv5KMgeaDxY";
const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

let Keyword = "";
let page = 1;

async function searchImages() {
    Keyword = searchBox.value;
    const url = `https://api.unsplash.com/search/collections?page=${page}&query=${Keyword}&client_id=${accessKey}`;
    
    try {
        
        const response = await fetch(url);
        const data = await response.json();

        if (!Array.isArray(data.results)) {
            console.error("Unexpected API response format:", data);
            return;
        }

        if (page === 1) {
            searchResult.innerHTML = ""; // Clear previous results for new searches
        }

        data.results.map((result) => {
            if (!result?.urls?.small || !result?.links?.html) {
                console.warn("Missing properties in result:", result);
                return;
            }

            const image = document.createElement("img");
            image.src = result.cover_photo.urls.small;

            const imageLink = document.createElement("a");
            imageLink.href = result.links.html;
            imageLink.target = "_blank";

            imageLink.appendChild(image);
            searchResult.appendChild(imageLink);
        });
    } catch (error) {
        console.error("Error fetching images:", error);
    }
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImages();
});

showMoreBtn.addEventListener("click", () => {
    page++;
    searchImages();
});


