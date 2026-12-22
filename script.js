function toggleMenu(){document.getElementById('nav').classList.toggle('open')}
function selectPackage(name){document.getElementById('test').value=name}
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('bookingForm').addEventListener('submit',function(e){
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const phone=document.getElementById('phone').value.trim();
  const test=document.getElementById('test').value.trim();
  const date=document.getElementById('date').value;
  const message=document.getElementById('message').value.trim();
  const body=`Hello FAIZAN PATHOLOGY LAB,%0A%0AI would like to request a test booking.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0ATest/Package: ${encodeURIComponent(test)}%0APreferred date: ${encodeURIComponent(date||'Not specified')}%0AMessage: ${encodeURIComponent(message||'None')}`;
  window.open(`https://wa.me/919021768948?text=${body}`,'_blank','noopener');
});