// GET ALL ELEMENTS WITH ELEMENT SELECTOR

const car = document.getElementById("car");
const leftButton = document.getElementById("left-btn");
const rightButton = document.getElementById("right-btn");
const lightButton = document.getElementById("light-btn");
const headlight = document.getElementById("headlight");
// LOGIC FOR CAR MOVE LEFT
let distance =20;
leftButton.addEventListener("click", ()=>{
    distance -=300;
    car.style.transform= `translateX(-${distance}px)`
})

// LOGIC FOR CAR MOVE RIGHT
rightButton.addEventListener("click", ()=>{
    distance +=300;
    car.style.transform= `translateX(${distance}px)`
})

// LOGIC FOR HEADLIGHT TOGGLING
let islightOn = false;

lightButton.addEventListener("click",()=>{
    if(islightOn){
        headlight.style.display ="none"
        islightOn= false;
    }else{
        headlight.style.display ="block"
        islightOn= true;
    }
   
})