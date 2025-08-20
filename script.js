// Flatpickr setup
flatpickr("#datePicker", {
    minDate: "today",
    dateFormat: "Y-m-d",
  });
  
  // AOS init
  AOS.init();
  
  // EmailJS booking handler
  function sendBookingEmail(e) {
    e.preventDefault();
  
    emailjs.sendForm('service_pvras5w', 'template_co2zmiu', '#bookingForm')
      .then(() => {
        alert("✅ Booking confirmed! Instructor will email you shortly.");
        document.getElementById("bookingForm").reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("❌ Failed to send booking. Please try again later.");
      });
  }
  
  