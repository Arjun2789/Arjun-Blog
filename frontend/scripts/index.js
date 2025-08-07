let favourites=JSON.parse(localStorage.getItem("favourites")) || []
function get_data() {
    fetch('https://arjun-blog-rj32.onrender.com/api/v1/getblogs')
        .then(response => response.json())
        .then(data => show_blog(data));
}
function show_blog(data) {
    console.log(data)
    let blogs = document.getElementById("all_blogs")
    let allblogs = data.blogs
    allblogs.map((p, i) => {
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
}
get_data()
function addtofavourite(p) {
    favourites.push(p)
    localStorage.setItem("favourites",JSON.stringify(favourites))
    alert("Blog added to favourites")
}