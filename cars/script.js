function changeCar(car){

let main = document.getElementById("mainCar");

main.src = car.src;

main.classList.remove("slide");

void main.offsetWidth;

main.classList.add("slide");

}