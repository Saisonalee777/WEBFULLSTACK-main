const button = document.getElementById('get-location');

function gotLocation(position) {}
console.log(position);

  function failedToGetLocation() {
    console.log('Failed to get location');
  }
  button.addEventListener('click',async () => {
  const result = navigator.geolocation.getCurrentPosition((gotLocation, failedToGet);
});