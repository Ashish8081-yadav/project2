let btn = document.querySelector("button");
btn.addEventListener("click" , async () => {
    console.log("btn was clicked");
    let fact = await getfacts();
    console.log(fact);
    let p = document.querySelector("#result");
    p.innerText = fact;

});



let url = "https://catfact.ninja/fact";  // cat api 


async function getfacts() {
    try{
        let res = await axios.get(url);
        return res.data.fact;

    }catch (e){
        
        console.log("error-" , e);
        return "no fact found";
    }
    
}

let url2= "https://dog.ceo/api/breeds/image/random";  // dog api

btn.addEventListener("click" , async () => {
    console.log("btn was clicked");
    let link = await getimage();
    console.log(link);
    let img = document.querySelector("#result1");
    img.setAttribute("src" , link);

});

async function getimage() {
    try{
        let res1= await axios.get(url2);
        return res1.data.message;
        console.log("image valsa");
    }catch(e){
        
        console.log("error" , e)
        return "no img";
    }
    
}
