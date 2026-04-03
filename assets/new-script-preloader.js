// Simple Premium Preloader Controller - 4s Total (No nav sync/spin)
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const body = document.body;
  
  if (!preloader) return;
  
  // Lock scroll immediately
  body.classList.add('preloader-active');
  
  // Animation complete: 3.5s CSS + 0.5s overlay fade
  const hidePreloader = () => {
    preloader.classList.add('fade-out');
    body.classList.remove('preloader-active');
    
    // Full cleanup after fade
    setTimeout(() => {
      if (preloader) {
        preloader.style.display = 'none';
        preloader.remove();
      }
      body.style.overflow = 'auto';
      console.log('✅ Premium zoom preloader complete (4s total)');
    }, 500);
  };
  
  // Trigger after exact 3.5s animation duration
  setTimeout(hidePreloader, 3500);
  
  console.log('🚀 Simple zoom preloader started (3.5s animation)');
});
