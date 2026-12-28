
let input = document.querySelector("#input");

let cityName = document.querySelector("#cityName");

let temp = document.querySelector("#temp");

let description = document.querySelector("#description");

let humidity = document.querySelector("#humidity");


async function weather() {
    if(input.value == ""){
        alert("Please Enter City")
        return;
    }

    let apiKey = "9392bd00f91652345a8698b522a12064";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(input.value)}&appid=${apiKey}&units=metric`;

    try {

    let response = await fetch(url);

    let data = await response.json();

    if(response.ok) {

        cityName.innerHTML = data.name;

        temp.innerHTML = data.main.temp + "°C";

        description.innerHTML = data.weather[0].description;

        humidity.innerHTML = data.main.humidity;

        input.value = "";

    } else {
        alert("City not found");
    }
    }   catch(error) {
        alert("Something went wrong");
}};

