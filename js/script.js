
// Chaqirish 
let elList = document.querySelector(".list")
let elListPost = document.querySelector(".list-post")
let elListComment = document.querySelector(".list-comment")
let elListAlboms = document.querySelector(".list-alboms")
let elListPhotos = document.querySelector(".list-photos")

// Chaqirish 


// Loading..
elList.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
`
// Loading..


// Render User Part
function RenderUser(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItem = document.createElement("li")
        list.appendChild(elItem)
        elItem.outerHTML = `
        <li class="w-[400px] bg-blue-600 text-white p-4 rounded-2xl text-[18px] shadow-xl">
        <div class=" bg-] rounded-t-[10px] mb-[20px]">
            <h2 class="p-2 w-[60px] mb-[10px]"><span class="font-bold text-[20px] ">🆔</span>${element.id}</h2>
            <h2 class="flex justify-between border-b border-white/20 mb-2">
                <span class="font-semibold">Name</span>
                <span class="text-white/90">${element.name}</span>
            </h2>
            <h2 class="flex justify-between border-b border-white/20 mb-2">
                <span class="font-semibold">Username</span>
                <span class="text-white/90">${element.username}</span>
            </h2>
            <h2 class="flex justify-between border-b border-white/20 mb-2">
                <span class="font-semibold">Email</span>
                <span class="text-white/90">${element.email}</span>
            </h2>
        </div>
        <div class="flex flex-col gap-[10px] text-sm mb-[20px]">
            <span class="text-center font-bold bg-white/20 px-2 py-1 rounded">Address</span>
            <span class="bg-white/20 px-2 py-1 rounded">🏠 ${element.address.street}</span>
            <span class="bg-white/20 px-2 py-1 rounded">🏢 ${element.address.suite}</span>
            <span class="bg-white/20 px-2 py-1 rounded">🌆 ${element.address.city}</span>
        </div>
        <div class="flex flex-col gap-[10px] text-sm mb-[20px]">
            <span class="text-center font-bold bg-white/20 px-2 py-1 rounded">Company</span>
            <span class="bg-white/20 px-2 py-1 rounded">Name: ${element.company.name}</span>
            <span class="bg-white/20 px-2 py-1 rounded">bs: ${element.company.bs}</span>
        </div>
            <p class="font-bold text-[12px]  mb-[10px] ">📞 ${element.phone}</p>
            <p class="font-bold text-[12px]  text-right mb-[10px] ">🌐 ${element.website}</p>
            <div class="justify-end flex  items-center gap-[20px]">
                <button onclick="hendleShowPosts(${element.id})" class="p-3  border-[1px] border-transparent bg-white/50  w-[50px] rounded-[10px] ">
                    <img src="./images/post.png" alt="Post" width="50" height="50">
                </button>
                <button onclick="hendleShowAlbums(${element.id})" class="p-3  border-[1px] border-transparent bg-white/50  w-[50px] rounded-[10px] ">
                    <img src="./images/photo.png" alt="Post" width="25" height="25">
                </button>
                <button onclick="hendleShowTodos(${element.id})" class="p-3   border-[1px] border-transparent bg-white/50  w-[50px] rounded-[10px] ">
                    <img src="./images/to-do-list.png" alt="Post" width="25" height="25">
                </button>
            </div>
        </li>
        `
    }); 
}
// Render User Part



// Render Post Part
function RenderPosts(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItemPost = document.createElement("li")
        list.appendChild(elItemPost)
        elItemPost.outerHTML = `
        <li class= " w-[400px] bg-blue-600 text-white p-2 rounded-[10px] text-[15px]" >
        <h2 class=" text-center font-bold bg-white/20 px-2 py-1 rounded  mb-[20px]">POST</h2>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]">USER🆔 ${element.userId}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]">🆔 ${element.id}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20  flex items-start mb-[20px]"> <img src="./images/title.png" alt="Post" width="20" height="20"> : ${element.title}</p>
            <div class="flex justify-end">
                <button onclick="hendleShowComment(${element.id})"  class="p-3 bg-white/50  border-[1px]  border-transparent w-[50px] rounded-[10px] "> <img src="./images/comment.png" alt="Post" width="25" height="25"> </button>
            </div>
        </li>
        `
    }); 
}
// Render Post Part

// Render Comment Part
function RenderComment(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItem = document.createElement("li")
        list.appendChild(elItem)
        elItem.outerHTML = `
        <li class= " w-[400px] bg-blue-600 text-white p-2 rounded-[10px] text-[15px]" >
            <h2 class="text-center font-bold bg-white/20 px-2 py-1 rounded  mb-[20px]">Comment</h2>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]">POST🆔 ${element.postId}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >🆔 ${element.id}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >📧 ${element.email}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20  flex items-start gap-[10px]  mb-[10px]" ><img src="./images/comment.png" alt="Post" width="25" height="25">${element.body}</p>
        </li>
        `
    }); 
}
// Render Comment Part

// Render Alboms Part
function RenderAlboms(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItem = document.createElement("li")
        list.appendChild(elItem)
        elItem.outerHTML = `
        <li class= " w-auto bg-blue-600 text-white p-2 rounded-[10px] text-[20px]" >
            <h2 class="text-center font-bold bg-white/20 px-2 py-1 rounded  mb-[20px">Alboms</h2>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >USER🆔 ${element.id}</p>   
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >🆔 ${element.id}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px] flex items-center gap-[10px]" ><img src="./images/title.png" alt="Post" width="20" height="20"> ${element.title}</p>
            <button onclick="hendleShowAlboms(${element.id})" class="p-3 bg-white/50  border-[1px]  border-transparent m-auto w-[100px] flex justify-center rounded-[10px] ""><img src="./images/image.png" alt="Post" width="20" height="20"></button>
        </li>
        `
    }); 
}
// Render Alboms Part

// Render Photos part
function RenderPhotos(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItem = document.createElement("li")
        list.appendChild(elItem)
        elItem.outerHTML = `
        <li class= " w-auto bg-blue-600 text-white p-2 rounded-[10px] text-[20px]" >
            <h2 class="text-center font-bold bg-white/20 px-2 py-1 rounded  mb-[20px">Photo</h2>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >albom🆔 ${element.albumId}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]" >🆔 ${element.id}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20 flex items-center gap-[10px]  mb-[10px]" ><img src="./images/title.png" alt="Post" width="20" height="20"> ${element.title}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20 flex items-center gap-[10px]  mb-[10px]" ><img src="./images/Url.png" alt="Post" width="20" height="20"> ${element.url}</p>
        </li>
        `
    }); 
}
// Render Photos part

// Render Todos part 
function RenderTodos(arr, list) {
    list.innerHTML = null
    arr.forEach(element => {
        let elItemPost = document.createElement("li")
        list.appendChild(elItemPost)
        elItemPost.outerHTML = `
        <li class= " w-[400px] bg-blue-600 text-white p-2 rounded-[10px] text-[20px]" >
            <h2 class="text-center font-bold bg-white/20 px-2 py-1 rounded  mb-[20px">Todos</h2>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]">USER🆔 ${element.userId}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20   mb-[10px]">🆔 ${element.id}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20 flex items-center gap-[10px]  mb-[10px]"><img src="./images/title.png" alt="Post" width="20" height="20"> ${element.title}</p>
            <p class="font-bold p-1 text-[15px] border-b border-white/20 flex items-center gap-[10px]  mb-[10px]"><img src="./images/completed-task.png" alt="Post" width="20" height="20"> completed ${element.completed}</p>
        </li>
        `
    }); 
}
// Render Todos part

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Fetch<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Fetch Part List 
async function getUser() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()
    return data
}
getUser().then(res =>{
    setTimeout(() => {
        RenderUser(res, elList)
    },3000 );
})
// Fetch Part List 


// Fetch part Posts
async function getPosts(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    const data = await res.json()
    return data
}
function hendleShowPosts(id) {
    elListPost.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
    `
    setTimeout(() => {
        getPosts(id).then(res =>{    
            RenderPosts(res, elListPost)
        })
    },2000);
}
// Fetch part Posts

// Fetch part Comment
async function getComment(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
    const data = await res.json()
    return data
}
function hendleShowComment(id) {
    elListComment.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
    `
        getComment(id).then(res =>{   
            setTimeout(() => {
                RenderComment(res,elListComment)
            },2000 ); 
            
        })
    
}
// Fetch part Comment


// Fetch Part Alboms
async function getAlboms(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/albums?userId=${id}`)
    const data = await res.json()
    return data
}
function hendleShowAlbums(id) { 
    elListAlboms.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
    `
    getAlboms(id).then(res =>{    
        setTimeout(() => {
            RenderAlboms(res,elListAlboms)
        },2000 );
    })
    
}
// Fetch Part Alboms


//Fetch Part  Photos
async function getPhotos(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${id}`)
    const data = await res.json()
    return data
}
function hendleShowAlboms(id) {
    elListPhotos.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
    `
    getPhotos(id).then(res => {
        setTimeout(() => {
            RenderPhotos(res,elListPhotos)
        },2000 );
    })
}
//Fetch Part  Photos

//Fetch Part  Todos
async function getTodos(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos?userId=${id}`)
    const data = await res.json()
    return data
}
function hendleShowTodos(id) {
    elListPost.innerHTML = `
    <li class=" m-auto my-[50%] ">
        <img class="ml-[20px] " src="./images/gof.png" alt="img" width="50" height="50">
        <p class="font-bold text-[20px] text-[#fff]" >Loading...</p>
     </li>
    `
    getTodos(id).then(res => {
        setTimeout(() => {
            RenderTodos(res,elListPost)
        },2000 );
    })
}
//Fetch Part  Todos

