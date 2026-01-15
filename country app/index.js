let sortpopulation=document.getElementById("sortPop")
sortpopulation.addEventListener("change",()=>{
sortByPopulation()
})
async function countryData(url,quaryParms=""){
    try {
        let res=await fetch(`${url}${quaryParms}`);
        console.log(res)
        // console.log(res.headers.get("X-Total-count"))
        
        let data1= await res.json();
        console.log(data1.data.length)
        Pagination(data1.data.length,12,quaryParms)
        countryDataDisplay(data1.data)
    } catch (error) {
        console.log(error)
    }
}
// "country": "France",
// "id": 1,
// "Rank": 22,
// "population": 64938716
// ?sort=population&order=desc
countryData(`https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-countries`)
function sortByPopulation(){
    let sortValue=sortpopulation.value;
    console.log(sortValue)
    countryData(`https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-countries`,`?_sort=population&_order=${sortValue}`)
}
function countryDataDisplay(arr){
    let cont=document.getElementById("cont");
    cont.innerHTML=""
    arr.map((ele,i)=>{
        let card=document.createElement("div");
        card.className="card";
        let h1=document.createElement("h3");
        h1.textContent=`Country:- ${ele.country}`;
        let id=document.createElement("p")
        id.textContent=`Id:-${ele.id}`;
        let rank= document.createElement("p");
        rank.textContent=`Rank:-${ele.Rank}`;
        let pop=document.createElement("p");
        pop.textContent=`Population:-${ele.population}`
        card.append(h1,id,rank,pop)
        cont.append(card)


    })
}
function Pagination(total,limit,quaryParms){
let TotalData=total;
let LimitedData=limit;
let noOfButton=Math.ceil(TotalData/LimitedData)
console.log(noOfButton)
let pag=document.getElementById("pagination")
pag.innerHTML=""
for(let i=1;i<=noOfButton;i++){
    let btn=document.createElement("button")
    btn.textContent=i;
    btn.addEventListener("click",()=>{
        countryData(`https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-countries?_page=${i}&_limit=12`,quaryParms)
    })
    pag.append(btn)
}
}
