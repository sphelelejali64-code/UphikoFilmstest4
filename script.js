// Handle form submission
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Collect form data
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  
  const message = document.getElementById('message').value.trim();

  // Simple validation (optional)
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  // Show a confirmation message
  alert(`Thank you, ${name}! Your message has been received.\n\nContact Details:\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);

  // Optionally, clear the form
  document.querySelector('form').reset();

  // You can add AJAX submission here if needed
});



  const sliderContainer = document.querySelector('.slider-container');

  // Function to automatically scroll the slider
  function autoScroll() {
    if (sliderContainer) {
      // Scroll by the width of one slide
      const scrollAmount = sliderContainer.offsetWidth;
      sliderContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      // Loop back to start after reaching the end
      if (sliderContainer.scrollLeft + scrollAmount >= sliderContainer.scrollWidth) {
        setTimeout(() => {
          sliderContainer.scrollTo({ left: 0, behavior: 'smooth' });
        }, 1000); // Wait 1 second before looping
      }
    }
  }

  // Set interval for auto scroll
  setInterval(autoScroll, 3000); // Scroll every 3 seconds




  // Show the modal when page loads
window.onload = function() {
  document.getElementById('popUpAd').style.display = 'block';
};

// Close button event
document.getElementById('closeBtn').onclick = function() {
  document.getElementById('popUpAd').style.display = 'none';
};

// Close when clicking outside modal content
window.onclick = function(event) {
  if (event.target == document.getElementById('popUpAd')) {
    document.getElementById('popUpAd').style.display = 'none';
  }
};

// Select all images inside .rotating-section
document.querySelectorAll('.rotating-section img').forEach(img => {
    img.addEventListener('click', () => {
        // Toggle a class for zoom
        img.classList.toggle('zoomed');
    });
});


// Select all images inside .rotating-section
document.querySelectorAll('.rotating-section img').forEach(img => {
  img.addEventListener('click', () => {
    // Check if already zoomed
    if (img.classList.contains('zoomed')) {
      // Remove zoom
      img.classList.remove('zoomed');
      // Remove overlay if exists
      const overlay = document.querySelector('.overlay');
      if (overlay) overlay.remove();
    } else {
      // Add zoom class
      img.classList.add('zoomed');
      // Create overlay background
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      document.body.appendChild(overlay);
      // Clicking overlay will zoom out
      overlay.addEventListener('click', () => {
        img.classList.remove('zoomed');
        overlay.remove();
      });
    }
  });
});
