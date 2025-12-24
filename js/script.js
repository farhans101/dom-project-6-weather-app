
const getWeather = () => {


    const city = document.getElementById("cityInput").value;
    const apiKey = '197f4be0f6b3235a760671d0395fc762';

    if (city === "") {
        alert("Please Enter a City Name...")
        return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {

            const weatherInfo = document.getElementById("weatherInfo");

            const description = data.weather[0].description;
            const temperature = data.main.temp;
            const humidity = data.main.humidity;
            const windSpeed = data.wind.speed;

            weatherInfo.innerHTML = `
            
            <p>Description: ${description} </p>

            <h4>Temperature: ${temperature} &#8451</h4>
            <p>Humidity: ${humidity} %</p>
            <p>Wind Speed: ${windSpeed} m/s</p>
            `;
        })
        .catch(error => {
            console.error("Opps,", error)
            document.getElementById("weatherInfo").innerText = 'City Not Found!'
        })
}