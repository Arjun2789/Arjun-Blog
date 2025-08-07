let favourites=JSON.parse(localStorage.getItem("favourites")) || []
async function getsingleblog(url){
    await fetch(url)
        .then(response => response.json())
        .then(data => show_single_blog(data.blog));
}
function show_single_blog(data){
    let blog=document.getElementById("single_blog")
    let title=document.createElement('h1')
    title.innerHTML=data?.title
    let content=document.createElement('h3')
    content.innerHTML=data?.content
    let favourite=document.createElement('button')
    let icon='<i class="fa-solid fa-heart"></i>'
    favourite.innerHTML=icon

    favourite.addEventListener('click',function(){
        addtofavourite(data)
    })
    blog.append(title,content,favourite)
}
const params=new URLSearchParams(window.location.search)
const id=params.get("id")
getsingleblog(`https://arjun-blog-rj32.onrender.com/api/v1/getoneblog/${id}`)
function addtofavourite(p) {
    favourites.push(p)
    localStorage.setItem("favourites",JSON.stringify(favourites))
}



fetch('https://arjun-blog-rj32.onrender.com/api/v1/getblogs')
        .then(response => response.json())
        .then(data => moreblogs(data.blogs));


function moreblogs(allblogs) {
    let more_c=document.getElementById("more")
    let blogs =document.getElementById("moreblogs")
    let newlength=Math.floor(allblogs.length/2)
    if (newlength>6){
        newlength=6
    }
    
    let newarray=shuffleArray(allblogs)
    
    let halfarray=newarray.slice(0,newlength)
    let more=document.createElement('h1')
    more.innerHTML='More Blogs to Read'
    more.setAttribute('class','more_t')
    halfarray.map((p,i) =>{
        let blog = document.createElement('div')
        blog.setAttribute('class', 'indiv_blog')

        let title = document.createElement('a')
        title.innerHTML = p.title
        title.setAttribute('class', 'blog_title')
        title.setAttribute('href', `blog.html?id=${p._id}`)

        let description = document.createElement("p")
        description.innerHTML = p.content.slice(0, 200)

        let favourite=document.createElement('button')
        let icon='<i class="fa-solid fa-heart"></i>'
        favourite.innerHTML=icon

        favourite.addEventListener('click',function(){
            addtofavourite(p)
        })

        blog.append(title, description, favourite)
        blogs.append(blog)
    })
    more_c.append(more,blogs)
}
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // Swap elements
  }
  return array;
}