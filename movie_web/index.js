// let url= "http://www.omdbapi.com/?i=tt3896198&apikey=30d1d2e6&s=&{ }"
// console.log(document.getElementById("searchbtn"));
// console.log(document.getElementById("input1"));

let cont=document.getElementById("container")
let btn=document.getElementById("searchbtn")
btn.addEventListener("click",()=>{
    searchData()
})
async function searchData(){
    try {
        let inputValue=document.getElementById("input1").value
        console.log(inputValue)
        let res=await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=30d1d2e6&s=${inputValue}`)
        let data=await res.json();

        console.log(data.Search)
        DisplayData(data.Search)
    } catch (error) {
        console.log(error)
    }
    
}
function DisplayData(arr){
    cont.innerHTML=""
    arr.forEach((ele) => {
        let card=document.createElement("div")
        let img=document.createElement("img")
        img.src=ele.Poster
        let title=document.createElement("h2")
        title.textContent=ele.Title
        card.append(img,title)
        cont.append(card)
    });
}