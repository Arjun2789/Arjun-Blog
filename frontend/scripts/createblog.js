

let page=document.getElementById("createblog")
let button=document.getElementById("button")
button.addEventListener('click',function(){
    let title=document.getElementById("titlebox").value
    let content=document.getElementById("textbox").value
    fetch("https://arjun-blog-rj32.onrender.com/api/v1/createblog", {
        method: "post",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },

        //make sure to serialize your JSON body
        body: JSON.stringify({
            title:title,
            content:content
        })
        })
        .then( (response) => { 
            return response.json()
        })
        .then((response)=>{
            alert(response.message)
            window.location.href="index.html"
        })
})