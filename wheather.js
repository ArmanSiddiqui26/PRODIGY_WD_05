const apiKey = "29ef30e268271be51b920a60ddba3f36";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const wheatherIcon = document.querySelector(".wheather-icon");

async function checkWheather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".wheather").style.display = "none";
    }else{
        var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){
        wheatherIcon.src = "clouds.png";
    }else if (data.weather[0].main == "Clear"){
        wheatherIcon.src = "clear.png";
    }
    else if (data.weather[0].main == "Rain"){
        wheatherIcon.src = "rain.png";
    }
    else if (data.weather[0].main == "Drizzle"){
        wheatherIcon.src = "Drizzle.png";
    }
    else if (data.weather[0].main == "Mist"){
        wheatherIcon.src = "mist.png";
    }
    document.querySelector(".wheather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    }

    
}
searchbtn.addEventListener("click" , () => {
    checkWheather(searchBox.value);
})



