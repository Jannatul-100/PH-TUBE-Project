console.log('video added')

// for time setting
function getTimeString(time) {
    // time is in seconds

    const year = parseInt(time / (365 * 24 * 3600));
    time %= (365 * 24 * 3600);

    const month = parseInt(time / (30 * 24 * 3600));
    time %= (30 * 24 * 3600);

    const day = parseInt(time / (24 * 3600));
    time %= (24 * 3600);

    const hour = parseInt(time / 3600);
    time %= 3600;

    const minute = parseInt(time / 60);
    const second = time % 60;

    if (year > 0) {
        return `${year} year ${month} month ${hour} hour ${minute} minute ${second} second ago`;
    } else if (month > 0) {
        return `${month} month ${day} day ${hour} hour ${minute} minute ${second} second ago`;
    } else if (day > 0) {
        return `${day} day ${hour} hour ${minute} minute ${second} second ago`;
    } else if (hour > 0) {
        return `${hour} hour ${minute} minute ${second} second ago`;
    } else if (minute > 0) {
        return `${minute} minute ${second} second ago`;
    } else {
        return `${second} second ago`;
    }
}

//sort by views function
function parseViews(views) {
    if (!views) return 0;
    views = views.toUpperCase();

    if (views.includes("K")) {
        return parseFloat(views) * 1000;
    } 
    else {
        return parseFloat(views);
    }
}

function sortByViews() {
    const sorted = [...allVideos].sort((a, b) => parseViews(b.others.views) - parseViews(a.others.views));
        
    removeActiveBtn();
    const activeBtn = document.getElementById('sort-views-btn');
    activeBtn.classList.add("active");

    displayVideos(sorted); // re-render
}
//end here sort


// 1 - fetch, load and show categories on html
// create loadCategories
const loadCategories = () => {
    // console.log('loadCategories created');
    //fetch the data
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then((res) => res.json())
        .then((data) => displayCategories(data.categories))
        .catch((error) => console.log(error));

};

// create loadVideos
const loadVideos = (searchText= "") => {

    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
        .then((res) => res.json())
        .then((data) => displayVideos(data.videos))
        .catch((error) => console.log(error));

};

//remove active button red to normal
const removeActiveBtn = () =>{
    const button = document.querySelectorAll(".category-btn, #sort-views-btn, #btn-all");
    for(let btn of button){
        btn.classList.remove("active");
    }

}

//for category button like music, comedy, drawing
const loadCategoryVideos = (id) =>{
    // alert(id);
    
    //fetch for category videos
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            //remove active class all btn if clicked
            removeActiveBtn();
            //id class active hoy
            const activeBtn = document.getElementById(`btn-${id}`);
            activeBtn.classList.add("active");
            displayVideos(data.category);
        })
        .catch((error) => console.log(error));

}

//for all button
function loadAllVideos() {
    removeActiveBtn(); // remove active from others
    const activeBtn = document.getElementById("btn-all");
    activeBtn.classList.add("active"); // highlight All button
    loadVideos(); // load all videos
}

//load details for video
const loadDetails = async (videoId) =>{
    console.log(videoId)
    const url =`https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
    const res = await fetch(url);
    const data = await res.json();
    displayDetails(data.video);

}

//display details in modal
const displayDetails = (video) =>{
    console.log(video);
    const detailsContainer = document.getElementById("modal-content");

    detailsContainer.innerHTML =
    `
    <img class="h-full w-full object-cover" src = ${video.thumbnail} />
    <p class="mt-3"> ${video.description} </p>
    `

    // document.getElementById("customModal").showModal();
    document.getElementById("showModalData").click();

}

// const cardDemo = {
//     category_id: "1001",
//     video_id: "aaaa",
//     thumbnail: "https://i.ibb.co/L1b6xSq/shape.jpg",
//     title: "Shape of You",
//     authors: [
//         {
//             profile_picture: "https://i.ibb.co/D9wWRM6/olivia.jpg",
//             profile_name: "Olivia Mitchell",
//             verified: ""
//         }
//     ],
//     others: {
//         views: "100K",
//         posted_date: "16278"
//     },
//     description: "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
// };


//create displayVideos, where all videos shows
const displayVideos = (videos) => {
    allVideos = videos; // store latest videos here
    const videoContainer = document.getElementById("videos");
    videoContainer.innerHTML = "";
    
    if(videos.length === 0){
        videoContainer.classList.remove("grid");
        videoContainer.innerHTML = 
        `
        <div class="min-h-[600px] flex flex-col gap-6 justify-center items-center">
            <img src="assets/Icon.png" alt="">
            <h2 class="text-center text-2xl font-bold"> Oops!! Sorry, There is no content here </h2>
        </div>
        `;
        return;  
    }
    else{
        videoContainer.classList.add("grid");
    }

    videos.forEach(video => {
        console.log(video);
        
        //create card
        const card = document.createElement("div");
        card.classList = "card bg-base-100";
        card.innerHTML = 
        `
            <figure class="h-[200px] relative">
                <img
                src=${video.thumbnail}
                class = "h-full w-full object-cover"
                alt="" />
                ${
                    video.others.posted_date?.length === 0 ? '' : `<span class="absolute right-2 bottom-2 bg-black text-white text-sm rounded p-1">${getTimeString(video.others.posted_date)}</span>`
                }
                
            </figure>
            <div class="px-0 py-4 flex gap-2">
                <div>
                    <img class="w-10 h-10 rounded-full object-cover" src=${video.authors[0].profile_picture} />
                </div>
                <div>
                    <h2 class="font-bold text-lg"> ${video.title} </h2>
                    <div class="flex items-center gap-2">
                        <p class="text-gray-400"> ${video.authors[0].profile_name}  </P>
                        ${video.authors[0].verified ? `<img class="w-5" src="https://img.icons8.com/?size=96&id=D9RtvkuOe31p&format=png" />` : ''}                    
                    </div>
                    <p class="text-gray-400"> ${video.others.views} views</P>
                    <p> <button onclick="loadDetails('${video.video_id}')" class="btn btn-sm btn-error mt-1"> Details </button> </p>
                </div>
            </div>
        `;

        videoContainer.append(card);
    });
};

// create displayCategories where videos button in all, music, comedy, drawing button
const displayCategories = (categories) => {

    const categoryContainer = document.getElementById("categories");
    categoryContainer.innerHTML = ""; // clear old buttons

    // Add "All" button at the start
    const allBtn = document.createElement("div");
    allBtn.innerHTML = `
        <button id="btn-all" onclick="loadAllVideos()" class="btn category-btn active">
        All
        </button>
    `;
    categoryContainer.append(allBtn);

    categories.forEach((item) => {
        console.log(item);

        //create a button
        const buttonContainer = document.createElement("div");
        buttonContainer.innerHTML = `
         <button id="btn-${item.category_id}" onclick="loadCategoryVideos(${item.category_id})" class="btn category-btn">
         ${item.category}
         </button>
        `;
 
        //add button to category container
        categoryContainer.append(buttonContainer);
      
    });
};

document.getElementById("search-input").addEventListener("keyup", (event)=>{
    loadVideos(event.target.value);
});

document.getElementById("sort-views-btn").addEventListener("click", sortByViews);

loadCategories();
loadVideos();
