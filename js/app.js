import {countries} from './data.js';

const wrapperEl = document.querySelector('.countries-list')

const searchbtn=document.querySelector('.search')

function updateUi(arr) {
  wrapperEl.innerHTML=""
    arr.forEach(item=>{
      const{ name, population, region, capital, flag }=item
        wrapperEl.innerHTML+=`<div class="container">
        <img class="img" src="${flag}" alt="">
        <h3>${name}</h3>
        <p><span>Population: </span>${population}</p>
        <p><span>Region: </span>${region}</p>
        <p><span>Capital: </span>${capital}</p>
      </div>`
    })
}
updateUi(countries)

searchbtn.addEventListener('input', (e)=>{
  let inputVal= e.target.value;
  let newCountry = countries.filter(item=>{
    if (item.name.toLowerCase().includes(inputVal.toLowerCase())) {
      return item
    }
  }) 
updateUi(newCountry)
})
