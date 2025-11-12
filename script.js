
const inputBox = document.getElementById("input-box");
const search = document.getElementById("search");
let Weather_icon = document.querySelector(".weather-icon");
let temperature = document.querySelector(".temp");
let city_location = document.querySelector(".location");
let rain_image = document.querySelector(".rain-image");
let Hum = document.getElementById("Hum");
let Humidity = document.querySelector(".Humidity");
let wind_image = document.querySelector(".wind-image");
let wind = document.getElementById(".wind_speed");

search.addEventListener("click", () => {
    CheckWeather(inputBox.value);
});

async function CheckWeather(city) {
    const api_key = "7970193a34e60405dcadff83eedbdbf0";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

    try {
        const response = await fetch(url);
        const weather_data = await response.json();

        console.log(weather_data);

        temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;
        document.querySelector(".location").innerHTML=weather_data.name;
        Hum.children[0].innerText = weather_data.main.humidity + "%";
        // wind.children[0].innerText=weather_data.wind.speed +"km/h";
        document.firstElementChild(".wind_speed").innerHTML=weather_data.wind.speed;
        // wind_Speed.innerHTML = `${weather_data.wind.speed} km/h<br>Wind Speed`;

// Assuming you already fetch temperature and store in variable "temp"
let temp = weather_data.main.temp;  // Example: 25°C

// Select your image element (make sure it has an id or class in HTML)
let weatherImage = document.getElementById("weather-image");

// Change image according to temperature
if (temp <= 0) {
    weatherImage.src = "images/snow.png";  // show snow image
} else if (temp > 0 && temp <= 15) {
    weatherImage.src = "images/cold.png";  // show cold weather image
} else if (temp > 15 && temp <= 30) {
    weatherImage.src = "images/cloudy.png";  // show normal/cloudy image
} else if (temp > 30) {
    weatherImage.src = "images/sunny.png";  // show hot/sunny image
}

       

// if (weather_data.weather_icon[0].main === "Clouds") {
//     Weather_icon.src = "/assets/cloud.png";
// } 
// else if (weather_data.weather_icon[0].main === "Clear") {
//     Weather_icon.src = "/assets/clear.png";
// } 
// else if (weather_data.weather[0].main === "Rain") {
//     weather_img.src = "/assets/rain.png";
// } 
// else if (weather_data.weather[0].main === "Mist") {
//     weather_img.src = "/assets/mist.png";
// } 
// else if (weather_data.weather[0].main === "Snow") {
//     weather_img.src = "/assets/snow.png";
// } 
// else {
//     // fallback if weather condition not matched
//     weather_img.src = "/assets/default.png";
// }







              
                
        // }
        //   console.log(weather_data);
// console.log(windText.innerHTML);
// console.log(windText.innerText);  
                                 




        // rain_image.innerHTML=weather_data.main.rain_image;
        // Hum.innerHTML=weather_data
        // Hum.querySelector("p").innerHTML= `${weather_data.main.humidity}%`;
        // wind.querySelector("p").innerHTML = `${weather_data.wind.speed} km/h<br>Wind Speed`;

    } 
    
    catch (error) {
        // console.error("Error fetching weather:", error);
    }
}
 
// search.addEventListener("click",()=>
// {
//     CheckWeather(inputBox.value)
// });

// async function CheckWeather(city) {
//     let api_key="";
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;


// try{
//     let response= await fetch(url);
//     let ert= await response.json();


//     console.log(ert);
//     temperature.innerHTML='${Math.round(ert.main.temp)}';
//     city_location.innerHTML=weather_data.name;
    
// }
// catch (error){
    
    
// }
    
// }