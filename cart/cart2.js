// Get Table from Page 
let table=document.getElementsByClassName("cart_table")[0]
// Get products from Local Storage 
let cart=JSON.parse(localStorage.getItem("cartProduct"))
// Loop and create rows for products
cart.forEach(product=>{
        // Create Table Row 
        let tableRow=document.createElement("tr")
        tableRow.className="Row"
        // Create Title Cell 
        let titleCell=document.createElement("td")
        titleCell.innerHTML=product.title
        // Create Image Cell 
        let imageCell=document.createElement("td")
        let image=document.createElement("img")
        image.src=product.imageSrc
        image.className="tableimg"
        imageCell.appendChild(image)
        // Create Price Cell
        let priceCell=document.createElement("td")
        priceCell.innerHTML=product.price
        priceCell.className="unitPrice"
        // Create Quantity Cell
        let quantityCell=document.createElement("td")
        let qtyinput=document.createElement("input")
        qtyinput.type="number"
        qtyinput.min=1
        qtyinput.value=1
        qtyinput.className="productquantity"
        quantityCell.append(qtyinput)
        // create Total for each product 
        let tproduct=document.createElement("td")
        tproduct.className="tproduct"
        tproduct.innerHTML=0
        // Add cells to Row 
        tableRow.appendChild(imageCell)
        tableRow.appendChild(titleCell)
        tableRow.appendChild(quantityCell)
        tableRow.appendChild(priceCell)
        tableRow.appendChild(tproduct)
        // Add Row to Table 
        table.appendChild(tableRow)
})
 let t=document.getElementsByClassName('totalpay')[0]
 let c=document.getElementById('costbefore')
 function calcul() {
           let sum=0
         let rows=document.querySelectorAll('.Row')
         rows.forEach(element=>{
           let p=element.getElementsByClassName('unitPrice')[0].textContent
           let q=element.getElementsByClassName('productquantity')[0].value
           let tp=element.getElementsByClassName('tproduct')[0]
           tp.innerHTML=q*parseFloat(p)
           sum=sum+q*parseFloat(p)})
        t.innerHTML=sum
        c.innerHTML=sum
 }
 calcul()
 let qt=document.querySelectorAll('.productquantity')
 qt.forEach(element=>{
        element.addEventListener('input',calcul)
 })
 let pro=document.getElementById('promocode')
 pro.addEventListener("input",function(){
        if(pro.value=='snai3i'){
                alert("the promo cod is content")
        c.innerHTML=parseFloat(c.textContent)-100}
 })