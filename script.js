document.addEventListener('DOMContentLoaded', () => {
    const dobInput = document.getElementById('dob');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultContainer = document.getElementById('result-container');
    const errorMessage = document.getElementById('error-message');

    const yearsEl = document.getElementById('years');
    const monthsEl = document.getElementById('months');
    const daysEl = document.getElementById('days');
    const totalDaysEl = document.getElementById('total-days');
    const totalHoursEl = document.getElementById('total-hours');
    const birthDayEl = document.getElementById('birth-day');

    calculateBtn.addEventListener('click', () => {
        const birthDateValue = dobInput.value;

        if (!birthDateValue) {
            showError('Please select a date of birth.');
            return;
        }

        const birthDate = new Date(birthDateValue);
        const today = new Date();

        if (birthDate > today) {
            showError('Oops! The date cannot be in the future.');
            return;
        }

        hideError();
        calculateAge(birthDate, today);
    });

    function calculateAge(birthDate, today) {
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust if days are negative
        if (days < 0) {
            months--;
            // Get days in the previous month
            const prevMonthDate = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonthDate.getDate();
        }

        // Adjust if months are negative
        if (months < 0) {
            years--;
            months += 12;
        }

        // Fun Stats
        const diffInMs = today - birthDate;
        const totalDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
        const totalHours = Math.floor(diffInMs / (1000 * 60 * 60));
        
        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const birthDayName = daysOfWeek[birthDate.getDay()];

        // Display results
        yearsEl.textContent = years;
        monthsEl.textContent = months;
        daysEl.textContent = days;
        totalDaysEl.textContent = totalDays.toLocaleString();
        totalHoursEl.textContent = totalHours.toLocaleString();
        birthDayEl.textContent = birthDayName;

        // Show container with animation (re-trigger animation by removing/adding class)
        resultContainer.classList.remove('hidden');
        resultContainer.style.animation = 'none';
        resultContainer.offsetHeight; // trigger reflow
        resultContainer.style.animation = null;
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        resultContainer.classList.add('hidden');
    }

    function hideError() {
        errorMessage.classList.add('hidden');
    }
});
