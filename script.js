localStorage.clear()
let cart=[]
let button=document.querySelectorAll(".add-cart")
console.log(button)
button.forEach(element => {
    element.addEventListener("click",function(){
        let container=element.parentElement
        let title=container.querySelector(".title").textContent
        console.log(title)
        let imagepath=container.querySelector(".productimg").src 
        console.log(imagepath)
        let price=container.querySelector(".productPrice").textContent
        console.log(price)
        let product={
            "title":title,
            "imageSrc":imagepath,
            "price":price,
            "quantity":1
        }
        cart.push(product)
        localStorage.setItem("cartProduct",JSON.stringify(cart))
        console.log(cart)
    })
    
});


