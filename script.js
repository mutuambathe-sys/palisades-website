// Date setup - Set min date to today
const today = new Date().toISOString().split('T')[0];
const checkInInput = document.getElementById('checkIn');
const checkOutInput = document.getElementById('checkOut');

if (checkInInput) {
    checkInInput.min = today;
    
    // When check-in changes, set check-out min date
    checkInInput.addEventListener('change', function() {
        if (this.value) {
            // Set check-out to at least check-in date
            checkOutInput.min = this.value;
            
            // If check-out is before check-in, reset it
            if (checkOutInput.value && checkOutInput.value < this.value) {
                checkOutInput.value = this.value;
            }
        }
    });
}

// Form submission
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent page reload
        
        // Get form values
        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;
        const guests = document.getElementById('guests').value;
        
        // Basic validation
        if (!checkIn || !checkOut) {
            alert('Please select both check-in and check-out dates');
            return;
        }
        
        if (checkOut <= checkIn) {
            alert('Check-out date must be after check-in date');
            return;
        }
        
        // Format dates for display
        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-GB'); // dd/mm/yyyy format
        };
        
        // Show confirmation (in real site, this would redirect to booking page)
        const message = `Searching for:
        • Check-in: ${formatDate(checkIn)}
        • Check-out: ${formatDate(checkOut)}
        • Guests: ${guests}
        
        This would connect to your booking system or show available rooms.`;
        // Instead of showing alert, redirect to booking page
window.location.href = `booking.html?checkin=${checkIn}&checkout=${checkOut}&guests=${guests}`;
       
    });
}

// Optional: Better date display - show placeholder when empty
function setupDateInputs() {
    const dateInputs = [checkInInput, checkOutInput];
    
    dateInputs.forEach(input => {
        // Show placeholder text when empty
        if (!input.value) {
            input.style.color = '#999';
        }
        
        input.addEventListener('focus', function() {
            this.style.color = '#333';
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.style.color = '#999';
            }
        });
    });
}

