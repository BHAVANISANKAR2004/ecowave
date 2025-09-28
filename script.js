function goToPhone() {
  document.getElementById('welcome-page').classList.remove('active');
  document.getElementById('phone-page').classList.add('active');
}

function sendFakeOTP() {
  alert('Fake OTP sent: 123456');
  document.getElementById('otp').style.display = 'block';
  document.getElementById('otp').nextElementSibling.style.display = 'block';
}

function verifyFakeOTP() {
  const otp = document.getElementById('otp').value;
  if (otp === '123456' || otp) { // Accept any or fake
    document.getElementById('phone-page').classList.remove('active');
    document.getElementById('signin-page').classList.add('active');
  } else {
    alert('Invalid OTP');
  }
}

function goToMain() {
  document.getElementById('signin-page').classList.remove('active');
  document.getElementById('main-page').classList.add('active');
}

function goToSuccess() {
  updateProgress(); // Update progress before moving to success page
  document.getElementById('main-page').classList.remove('active');
  document.getElementById('success-page').classList.add('active');
}

function goToMainFromSuccess() {
  document.getElementById('success-page').classList.remove('active');
  document.getElementById('main-page').classList.add('active');
}

function logout() {
  document.getElementById('main-page').classList.remove('active');
  document.getElementById('welcome-page').classList.add('active');
}

// Add progress bar update
let progress = 0;
function updateProgress() {
  progress += 25; // Increase by 25% each submit (up to 100%)
  if (progress > 100) progress = 100;
  const progressCircle = document.querySelector('.progress-circle');
  if (progressCircle) {
    progressCircle.textContent = `${progress}%`;
  }
}