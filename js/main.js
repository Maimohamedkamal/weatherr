var add=document.querySelector('button')
var inputvalue=document.querySelector('input')

async function getdata(city){



var fetchingdays=await fetch(`http://api.weatherapi.com/v1/forecast.json?key=53be4b5e2d6c49da971184103251211&q=${city}&days=7`)
 var datadays=await fetchingdays.json()

var fetchingcurrent=await fetch(`http://api.weatherapi.com/v1/current.json?key=53be4b5e2d6c49da971184103251211&q=${city}`)
 var datacurrent=await fetchingcurrent.json()

 var cityName=datacurrent.location.name
 var weathertype=datacurrent.current.condition.text
 var weathertypeicon=datacurrent.current.condition.icon
var weathertem=datacurrent.current.temp_c


  var dateday0=datadays.forecast.forecastday[0].date
  var  dateday1=datadays.forecast.forecastday[1].date
  var dateday2=datadays.forecast.forecastday[2].date

function getDayName(dateString) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const date = new Date(dateString);
  return days[date.getDay()];
}

function formatDate(dateString) {
    const date = new Date(dateString);

    const monthsShort = [
          "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    const day = date.getDate();
    const month = monthsShort[date.getMonth()];

    return `${day} ${month}`;
}
var month0=formatDate(dateday0)
var month1=formatDate(dateday1)
var month2=formatDate(dateday2)




var day0=getDayName(dateday0);
var day1=getDayName(dateday1);
var day2=getDayName(dateday2);



  var maxtemp1= datadays.forecast.forecastday[1].day.maxtemp_c
  var mintemp1= datadays.forecast.forecastday[1].day.mintemp_c
  var maxtemp2 =datadays.forecast.forecastday[2].day.maxtemp_c
  var mintemp2 =datadays.forecast.forecastday[2].day.mintemp_c

  var type1= datadays.forecast.forecastday[1].day.condition.text
 var icon1= datadays.forecast.forecastday[1].day.condition.icon
  var type2= datadays.forecast.forecastday[2].day.condition.text
 var icon2= datadays.forecast.forecastday[2].day.condition.icon
display(cityName,weathertypeicon,weathertem,weathertype,day0,day1,day2,maxtemp1,mintemp1,maxtemp2,mintemp2,type1,type2,icon1,icon2,month0,month1,month2)
}

getdata('cairo')

add.addEventListener('click',function(){
    var city=inputvalue.value
    getdata(city)
})

inputvalue.addEventListener('input',function(){
        var city=inputvalue.value

    getdata(city)


})

function display(name,icon,temp,type,day0,day1,day2,maxtemp1,mintemp1,maxtemp2,mintemp2,type1,type2,icon1,icon2,month0,month1,month2){
document.querySelector('.row').innerHTML=`

        <div class='p-5'>
        <div class='d-flex  justify-content-between border-bottom mb-3'>
               <p class='fs-5 '>${day0}</p>
               <p class='fs-5 '>${month0}</p>

        </div>
        <p class='fs-1 fst-italic fw-bolder text-light'>${name}</p>

        <h1>${temp}<sup>o</sup>C</h1>
        <img src="${icon}" alt="" class="w-25">
        <p class='text-primary'>${type}</p>
        <div class="d-flex  justify-content-evenly">
<div class='mx-2 d-flex'><img src="images/icon-umberella.png" alt="">20%</div>
<div  class='mx-2 d-flex '><img src="images/icon-wind.png" alt="">18Km/h</div>
<div  class='mx-2 d-flex'><img src="images/icon-compass.png" alt="">East</div>
</div>
         </div>

        <div class='p-5 bg'>
<div class='d-flex  justify-content-between border-bottom mb-3'>
               <p class='fs-5  '>${day1}</p>
               <p class='fs-5 '>${month1}</p>

        </div>        <h2>${maxtemp1}<sup>o</sup>C</h2>
        :
        <h2>${mintemp1}<sup>o</sup>C</h2>
        <img src="${icon1}" alt="" class="w-25">
        <p class='text-primary'>${type1}</p>
         </div>

        <div class='p-5'>
<div class='d-flex  justify-content-between border-bottom mb-3'>
               <p class='fs-5 '>${day2}</p>
               <p class='fs-5 '>${month2}</p>

        </div>
       <h2>${maxtemp2}<sup>o</sup>C</h2>
       :
       <h2>${mintemp2}<sup>o</sup>C</h2>    
            <img src="${icon2}" alt="" class="w-25">
        <p class='text-primary'>${type2}</p>
         </div>

`
}





// function getDayName(dateString) {
//   const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//   const date = new Date(dateString);
//   return days[date.getDay()];
// }

// // Example:
// console.log(getDayName("2025-11-14")); // هيرجع اليوم