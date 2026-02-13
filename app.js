// toggle on/off Light 
document.getElementById('bulb-on').addEventListener('click', function() {
  console.log('Bulb is ON');
  document.getElementById('bulb').src = 'images/bulb-on.png';
});

document.getElementById('bulb-off').addEventListener('click', function() {
  console.log('Bulb is OFF');
  document.getElementById('bulb').src = 'images/bulb-off.png';
});