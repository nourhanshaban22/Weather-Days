

var searchInput = document.getElementById('searchinput');
// *********************************************************
var todayname=document.getElementById("today-name")
var todaynumber=document.getElementById("today-num")
var todaymonth=document.getElementById("today-month")
var countery=document.getElementById("countery")
var todaytemprture=document.getElementById("today_temp")
var conditionimg=document.getElementById("condition_img")
var todaycondition=document.getElementById("today-condition")
var percent=document.getElementById("percent")
var distance=document.getElementById("distance")
var direction=document.getElementById("direction")


// ************************************************************

var nextday=document.querySelector(".next_day_name")
var nextimg=document.querySelector(".next_condition_img")
var nexttemp=document.querySelector(".next_max_temp")
var nextmintemp=document.querySelector(".next_min_temp")
var nexttext=document.querySelector(".next_condition_text")

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


async function getData(cityName = "Assiout") {
    let weatherResponse = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=aa0b703faa1243a589822645251509&q=${cityName}&days=3`
    );
    let weatherresponce = await weatherResponse.json();

    if (!weatherresponce.error) {
        displayTodayData(weatherresponce);
        displayNextData(weatherresponce);
    }
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function displayTodayData(data) {
    let todayDate = new Date();

    let todayBox = `
        <div class="col-md-4 color rounded-4 ">
            <div class="inner">
                <div class="today d-flex justify-content-between py-2 px-3 w-100 main-text color-back  rounded-start ">
                    <p>${todayDate.toLocaleDateString("en-US", { weekday: "long" })}</p>
                    <p class="d-flex">
                        <span>${todayDate.getDate()}</span>
                        <span class="ms-1">${todayDate.toLocaleDateString("en-US", { month: "short" })}</span>
                    </p>
                </div>
                <div class="card-content main-text text-start px-3 py-3 pt-5 ">
                    <p>${data.location.name}</p>
                    <h3 class="fs-1 text-light">
                        <span class=" fw-bolder d-block">
                            <span>${data.current.temp_c}</span>
                            <span><sup>o</sup> C</span>
                        </span>
                        <img src="${data.current.condition.icon}" alt="" class="w-25" />
                    </h3>
                    <p class="tex-color">${data.current.condition.text}</p>
                </div>
                <div class="footer d-flex main-text p-3 ">
                    <div class="d-flex">
                        <img src="imges/imgi_3_icon-umberella@2x.png" class="icons mx-2" alt="">
                        <p>${data.current.humidity}%</p>
                    </div>
                    <div class="d-flex">
                        <img src="imges/imgi_4_icon-wind@2x.png" class="icons mx-2" alt="">
                        <p>${data.current.wind_kph} km/h</p>
                    </div>
                    <div class="d-flex">
                        <img src="imges/imgi_5_icon-compass@2x.png" class="icons mx-2" alt="">
                        <p>${data.current.wind_dir}</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.querySelector(".row").innerHTML = todayBox;
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function displayNextData(data) {
    let box = "";
    let forecast = data.forecast.forecastday;

    for (let i = 1; i < forecast.length; i++) {
        let date = new Date(forecast[i].date);
        let dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        let dayData = forecast[i].day;

        box += `
            <div class="col-md-4 ${i === 1 ? 'color-back' : 'color rounded-4'}">
                <div class="inner">
                    <div class="py-2 text-center ${i === 1 ? 'color' : 'main-text'}">
                        <p class='main-text' >${dayName}</p>
                    </div>
                    <div class="item-content text-center p-3 pt-5 ${i === 2 ? 'text-light' : ''}">
                        <img src="${dayData.condition.icon}" alt="">
                        <h3 class="text-light mt-2">
                            <span>${dayData.maxtemp_c}</span>
                            <span><sup>o</sup>C</span>
                        </h3>
                        <h5 class="text-muted text-light mt-2">
                            <span class='main-text'>${dayData.mintemp_c}</span>
                            <span class='main-text'><sup>o</sup>C</span>
                        </h5>
                        <p class="fs-6 tex-color mt-4">${dayData.condition.text}</p>
                    </div>
                </div>
            </div>
        `;
    }

    document.querySelector(".row").innerHTML += box;
}

searchInput.addEventListener("keyup", function () {
    let city = searchInput.value.trim();
    if (city.length > 2) {
        getData(city);
    }
});


getData();