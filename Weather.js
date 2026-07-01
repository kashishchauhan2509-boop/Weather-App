const apiKey="4073ffa169e7001b55e6bf56d027c1ec";
const weatherDataEle = document.querySelector(".weather-data");
const cityNameEle = document.querySelector("#city-name");
const formEle = document.querySelector("form");
const imgIcon = document.querySelector(".icon");
formEle.addEventListener("submit",(e)=>{
    e.preventDefault();
    //console.log(cityNameEle.value);
    const cityValue = cityNameEle.value;
    getWeatherData(cityValue)
})

async function  getWeatherData(cityValue){
    try{
 const response =  await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`)
    if(!response.ok){
        throw new Error("Network Response is not Ok!");
    }
    const data =  await response.json();
    console.log(data);
    const temperature = Math.floor(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const details = [`Feels Like:${Math.floor(data.main.feels_like)}°C`,
    `Humidity :${data.main.humidity}%`,
    `Wind Speed:${data.wind.speed}m/s`
    ]
    weatherDataEle.querySelector(".temp").textContent = `${temperature}°C`;
    weatherDataEle.querySelector(".desc").textContent =`${description}`;
    imgIcon.innerHTML = ` <img id="weather-icon" src="https://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;
     weatherDataEle.querySelector(".details").innerHTML = details.map((detail)=>`<div>${detail}</div>`).join("");
    }

   
     catch(err){
         weatherDataEle.querySelector(".temp").textContent = "";
         imgIcon.innerHTML ="";
          weatherDataEle.querySelector(".details").innerHTML ="";

    }
}