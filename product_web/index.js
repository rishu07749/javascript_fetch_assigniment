let cont = document.getElementById("container")
let sortTag=document.getElementById("sortData");
sortTag.addEventListener("change",()=>{
    sortDataByPrice()
})



let filterTag=document.getElementById("filterData")
filterTag.addEventListener("change",()=>{
    filterDataByCatergory()
})
async function getData(url,quaryParms=""){
    try {
        let res=await fetch(`${url}${quaryParms}`);
        console.log(res.headers.get("X-Total-count"))
        pagination(res.headers.get("X-Total-count"),6,quaryParms)
        let data=await res.json();
        console.log(data);
        DisplayData(data)
        
    } catch (error) {
        console.log(error)
    }
    

}
getData(`http://localhost:3000/products?_page=1&_limit=6`)
 function sortDataByPrice(){

        let sortVal=sortTag.value
        getData(`http://localhost:3000/products?_page=1&limit=6`,`&_sort=price&_order=${sortVal}`)
        
    
    
}
 function filterDataByCatergory(){
    
        let filterVal=filterTag.value
        getData(`http://localhost:3000/products?_page=1&_limit=6`,`&category=${filterVal}`)
        
}

function DisplayData(arr){
    cont.innerHTML="";
    arr.forEach((ele) => {
        let box=document.createElement("div")
        let img=document.createElement("img")
        img.src="";
        let title=document.createElement("p");
        title.textContent="";
        let description=document.createElement("p");
        description.textContent="";
        let category=document.createElement("p");
        category.textContent="";
        box.append(img,title,description,category);
        cont.append(box);

        

    });

}
function pagination(total,limit,quaryParms){
    let totalData=total;
let limitedData=limit;
let noOfButton=Math.ceil(totalData/limitedData)
let pag=document.getElementById("pagination")
pag.innerHTML=""
for(let i=1;i<=noOfButton;i++){
    let btn=document.createElement("button");
    btn.textContent=i;
    btn.addEventListener("click",()=>{
        getData(`http://localhost:3000/products?_page=${i}&_limit=6`,quaryParms)
    })
    pag.append(btn)

}
}
