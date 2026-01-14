
let Seafood_url="https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
let chicken_breast_url="https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast"
let btn1=document.getElementById("get-category-data")
let btn2=document.getElementById("get-ingredient-data")
btn2.addEventListener("click",()=>{
    // console.log("button 2")
    chicken_breast(chicken_breast_url)
})

btn1.addEventListener("click",()=>{
    
    Seafood(Seafood_url)
})

async function Seafood(url){
    try {
        let response =await fetch(url)
        let data=await response.json();
        // console.log(data)
        // console.log(data.meals)
        console.log("FULL DATA:", data)
        console.log("MEALS ARRAY:", data.meals)

        displayDataSeafood(data.meals)

        
    } catch (error) {
        console.log(error)
    }
}
function displayDataSeafood(data){
    
    cont.innerHTML=""
    data.forEach(ele => {
        
        let card=document.createElement("div")
        let title=document.createElement("h3")
       
        title.textContent=`title:-${ele.strMeal}`
        let img=document.createElement("img")
        img.src=ele.strMealThumb;
        let id=document.createElement("p")
        id.textContent=ele.idMeal;
        card.append(title,img,id);
        cont.append(card)
        
    });
}

async function chicken_breast(url){
    try {
        let response=await fetch(url)
        let data=await response.json();
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}
// let cont=document.getElementById("container")
//  let title=document.createElement("h3")
//         title.textContent="hello"
//         cont.append(title)