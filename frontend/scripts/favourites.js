let favourites=JSON.parse(localStorage.getItem("favourites")) || []
console.log(favourites)
show_data(favourites)
function show_data(data) {
    displayblogs=document.getElementById("favouriteblogs")
    data.map((p,i) =>{
        let blog = document.createElement('div')
        blog.setAttribute('class', 'indiv_blog')

        let title = document.createElement('a')
        title.innerHTML = p.title
        title.setAttribute('class', 'blog_title')
        title.setAttribute('href', `blog.html?id=${p._id}`)

        let description = document.createElement("p")
        description.innerHTML = p.content.slice(0, 200)

        blog.append(title,description)
        displayblogs.append(blog)
    })
}