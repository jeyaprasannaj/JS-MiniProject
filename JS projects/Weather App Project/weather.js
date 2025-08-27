// const { createElement } = require("react");

const weatherForm=document.querySelector(".weatherForm");
const input=document.querySelector(".input");
const card=document.querySelector(".card");
const api_key="d69fc35ac3b2e0879903ec26abfedd63";

weatherForm.addEventListener("submit",async event=>{
    event.preventDefault();
    const city=input.value;
    if(city){
        try{
            const data=await fetchData(city);
            displayWeather(data);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }
    else{
        displayError("Please enter a City");
    }
})
async function fetchData(city){
    const apiUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const response=await fetch(apiUrl);
    if(!response.ok){
        throw new Error("Could not Fetch data");
    }
    return await response.json();
}

function displayWeather(data){
    
    const {name:city,
           main:{temp,humidity},
           weather:[{description,id}]}=data;
    
    const cityDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
    const humidityDisplay=document.createElement("p");
    const descoDisplay=document.createElement("p");
    const weatherDisplay=document.createElement("p");
    
    card.style.display="flex";

    cityDisplay.textContent=city;
    cityDisplay.classList.add("cityDisplay");
    card.appendChild(cityDisplay)

    tempDisplay.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}°F`;
    tempDisplay.classList.add("cityDisplay");
    card.appendChild(tempDisplay)

    humidityDisplay.textContent=`Humidity: ${humidity}%`;
    humidityDisplay.classList.add("humidityDisplay");
    card.appendChild(humidityDisplay)

    descoDisplay.textContent=description;
    descoDisplay.classList.add("descoDisplay");
    card.appendChild(descoDisplay)

    weatherDisplay.textContent=weatherEmoji(id);
    weatherDisplay.classList.add("weatherDisplay");
    card.appendChild(weatherDisplay)
    
}

function weatherEmoji(id){
    switch(true){
        case (id<300 && id>=200):
            return "⛈️";
        case (id<600 && id>=500):
            return "🌧️";
        case (id<700 && id>=600):
            return "❄️";
        case (id<800 && id>700):
            return "🌫️";
        case (id==800):
            return "🌤️";
        case (id<810 && id>800):
            return "🌥️";
        default:
            return "❔";
    }
}

function displayError(message){
    const errorDisplay=document.createElement("p");
    errorDisplay.textContent=message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent="";
    card.style.display="flex";
    card.appendChild(errorDisplay);
}