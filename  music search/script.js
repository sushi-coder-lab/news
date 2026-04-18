const btn = document.getElementById("btns");
const input = document.getElementById("ask");

//api key raka huha
const apikey = "8be389f159254dbe1e5caba44826c7fd";



btn.addEventListener("click", function() {
    const news = input.value;

    if(news === ""){
        console.log("yes");

        alert("Write something here....");
    } else{
         fetchapi(news);
    }
});

async function fetchapi(news){

    try{

        const output = document.getElementById("answer");

        output.innerText = "Loding..";

        const response = await fetch(`https://newsdata.io/api/1/latest?apikey=${apikey}&q=news%20api`);


        const data = await response.json();

        console.log(data)

        const result = data.results;
        output.innerText = result;                                                                           
    } catch(error){
        output.innerText = "Here have some error"
    }
} 