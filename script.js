var header = document.getElementById("header");
var ferrari = document.getElementById("ferrari");
var benz = document.getElementById("benz");
var bmw = document.getElementById("bmw");
var tesla = document.getElementById("tesla");
var mazda = document.getElementById("mazda");
var model = document.getElementById("model");
var range = document.getElementById("range");
var speed = document.getElementById("speed");
var seconds = document.getElementById("seconds");
var selected = document.querySelectorAll(".selected");

    ferrari.onclick = function(){
      header.style.backgroundImage = "url(1.jpg)";
      model.innerHTML = "Ferrari";
      range.innerHTML = "380km";
      speed.innerHTML = "200mph";
      seconds.innerHTML = "1.9s";
    }
    benz.onclick = function(){
      header.style.backgroundImage = "url(5.jpg)";
      model.innerHTML = "Benz";
      range.innerHTML = "350km";
      speed.innerHTML = "180mph";
      seconds.innerHTML = "1.8s";
    }
    bmw.onclick = function(){
      header.style.backgroundImage = "url(4.jpg)";
      model.innerHTML = "BMW";
      range.innerHTML = "450km";
      speed.innerHTML = "250mph";
      seconds.innerHTML = "1.2s";
    }
    tesla.onclick = function(){
      header.style.backgroundImage = "url(2.jpg)";
      model.innerHTML = "Tesla";
      range.innerHTML = "300km";
      speed.innerHTML = "150mph";
      seconds.innerHTML = "2.0s";
    }
    mazda.onclick = function(){
      header.style.backgroundImage = "url(3.jpg)";
      model.innerHTML = "Lamborghini";
      range.innerHTML = "400km";
      speed.innerHTML = "280mph";
      seconds.innerHTML = "1.0s";
    }

    selected.forEach(btn => {
      btn.onclick = function(){
        selected.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
      }
    });