let url="https://reqres.in/api/users?page=2"
let btn=document.getElementById("fetch_user").addEventListener("click",()=>{
    console.log("hello")
    userData(url)
})
async function userData(url){
    try {
        let response=await fetch(url)
        let data=await response.json();
        console.log(data)
    } catch (error) {
        console.log("error:-" ,error)
    }
    

}

