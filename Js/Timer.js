const timer = document.querySelector(".timer");
const btn = document.querySelector(".btn");
const it = document.querySelector(".it");
const om = document.querySelector(".om");
const tm = document.querySelector(".tm");
const fm = document.querySelector(".fm");
const os = document.querySelector(".os");
const ts = document.querySelector(".ts");
const fs = document.querySelector(".fs");
const rs = document.querySelector(".rs");
const ps = document.querySelector(".ps");
const on = document.querySelector(".on");

let time = 0
let onoff =0
time = Math.floor(time)

let sec = time % 60
let mins = Math.floor(time / 60);

mins = 0 
sec = 0
timer.textContent = "00:00"
time = Number(it.value)
function updateTimer() {
  let text = String(mins).padStart(2, "0") + ":" +
             String(sec).padStart(2, "0");

  timer.textContent = text;

  let digits = text.length;

  timer.style.fontSize =
    Math.max(20, 60 - (digits - 5) * 1) + "px";
}
updateTimer();
om.addEventListener("click",function(om){
  time += 60*1
  sec = time % 60
mins = Math.floor(time / 60);it.value = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
})

tm.addEventListener("click",function(tm){
  time += 60 *10
  sec = time % 60
  mins = Math.floor(time / 60);
  it.value = String(mins) +":" + String(sec)

})
fm.addEventListener("click",function(fm){
  time += 60 *50
  sec = time % 60
mins = Math.floor(time / 60);it.value = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
})
os.addEventListener("click",function(os){
  time += 1
  sec = time % 60
mins = Math.floor(time / 60);it.value = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
})
ts.addEventListener("click",function(ts){
  time += 10
  sec = time % 60
mins = Math.floor(time / 60);it.value = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
})
fs.addEventListener("click",function(fs){
  time += 50
  sec = time % 60
mins = Math.floor(time / 60);it.value = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
})

btn.addEventListener("click",function(btn){
  timer.textContent = "0"
  timer.textContent = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
if (onoff == 0 && onoff != 1){
  interval = setInterval(function() {
    time -= 1;
sec = time % 60;
mins = Math.floor(time / 60);
timer.textContent = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
    updateTimer();
    if (mins <= 0 && sec <= 0) {
      clearInterval(interval);
      interval = null;
      if(onoff == 1){
        clearInterval(interval)
  }
    }
  }, 1000);
  
}});

ps.addEventListener("click",function(ps){
  onoff = 1
  clearInterval(interval)
  
})
rs.addEventListener("click",function(rs){
       time = 1
    mins = 0
    sec = 1
     
})
on.addEventListener("click",function(on){
    onoff = 0
    interval = setInterval(function() {
    time -= 1;
sec = time % 60;
mins = Math.floor(time / 60);
timer.textContent = String(mins).padStart(2, "0") + ":" +
           String(sec).padStart(2, "0");
    updateTimer();
    if (mins <= 0 && sec <= 0) {
      clearInterval(interval);
      interval = null;
      if(onoff == 1){
        clearInterval(interval)
  }
    }
  }, 1000);
  
  setInterval(interval)
})
