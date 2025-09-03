let passengers=document.getElementById("passengers");
let para=document.getElementById("para");
let cars=document.getElementById("cars")
function clickBtn(){
    let noofcars= Math.ceil(passengers.value/5)
    if(passengers.value>0){
        para.textContent="No.of Cars Required are:"+noofcars;
        para.style.color="green"
    }
    else{
        para.textContent="Invalid number of passengers, please try again!"
        para.style.color="red"
    }
        cars.innerHTML=""
        for (let i=0;i<noofcars;i++){
            let carImg=document.createElement("img");
            carImg.src="https://imgd.aeplcdn.com/600x337/n/cw/ec/130595/xev-9e-exterior-right-front-three-quarter.jpeg?isig=0&q=80";
            carImg.alt="Car"+(i+1);
            cars.appendChild(carImg);
        }
}
function restart(){
    passengers.value="";
    para.textContent="";
    cars.textContent="";
}