function showTime() {
  const currentTime = new Date();
  const time = `${currenttime.getHours()}:${currenttime.getMinutes()}:${currenttime.getSeconds()}`;
  document.getElementById(`time`).innerText = time;
  
}

let interval = setInterval(showTime, 1000);

document.getElementById("stp-btn").addEventListener('click', () => {
clearInterval(interval);
})
 
  

