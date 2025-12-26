document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const heightSlider = document.getElementById('height-slider');
    const weightSlider = document.getElementById('weight-slider');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const bmiValue = document.getElementById('bmi-value');
    const bmiCategory = document.getElementById('bmi-category');
    const bmiMessage = document.getElementById('bmi-message');
    const categoryText = bmiCategory.querySelector('.category-text');

    // Sync sliders with number inputs
    heightInput.addEventListener('input', function() {
        const value = Math.min(Math.max(this.value, 50), 250);
        heightSlider.value = value;
        this.value = value;
    });

    heightSlider.addEventListener('input', function() {
        heightInput.value = this.value;
    });

    weightInput.addEventListener('input', function() {
        const value = Math.min(Math.max(this.value, 20), 200);
        weightSlider.value = value;
        this.value = value;
    });

    weightSlider.addEventListener('input', function() {
        weightInput.value = this.value;
    });

    // Calculate BMI function
    function calculateBMI() {
        const height = parseFloat(heightInput.value) / 100; // Convert cm to meters
        const weight = parseFloat(weightInput.value);
        
        if (!height || !weight || height <= 0 || weight <= 0) {
            alert('Please enter valid height and weight values.');
            return;
        }
        
        // Calculate BMI: weight (kg) / height² (m)
        const bmi = weight / (height * height);
        const roundedBMI = bmi.toFixed(1);
        
        // Display BMI value
        bmiValue.textContent = roundedBMI;
        
        // Determine category and set colors
        let category = '';
        let color = '';
        let message = '';
        
        if (bmi < 18.5) {
            category = 'Underweight';
            color = '#4299e1'; // Blue
            message = 'You may need to gain some weight. Consider consulting a nutritionist for a healthy weight gain plan.';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal Weight';
            color = '#48bb78'; // Green
            message = 'Great! You have a healthy weight. Maintain a balanced diet and regular exercise to stay fit.';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            color = '#ed8936'; // Orange
            message = 'Consider adopting a healthier lifestyle with balanced diet and regular physical activity.';
        } else {
            category = 'Obese';
            color = '#f56565'; // Red
            message = 'It\'s recommended to consult a healthcare professional for guidance on weight management.';
        }
        
        // Update category display
        categoryText.textContent = category;
        bmiCategory.style.backgroundColor = color + '20'; // Add opacity
        categoryText.style.backgroundColor = color;
        categoryText.style.color = 'white';
        
        // Update message
        bmiMessage.textContent = message;
        
        // Update BMI circle color with animation
        const bmiCircle = document.querySelector('.bmi-circle');
        bmiCircle.style.background = `linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -20)} 100%)`;
        
        // Add animation
        bmiValue.style.transform = 'scale(1.1)';
        setTimeout(() => {
            bmiValue.style.transform = 'scale(1)';
        }, 300);
    }

    // Helper function to adjust color brightness
    function adjustColor(color, amount) {
        return '#' + color.replace(/^#/, '').replace(/../g, color => 
            ('0' + Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2)
        );
    }

    // Reset function
    function resetCalculator() {
        heightInput.value = '170';
        weightInput.value = '65';
        heightSlider.value = '170';
        weightSlider.value = '65';
        
        bmiValue.textContent = '--';
        categoryText.textContent = 'Enter your details';
        categoryText.style.backgroundColor = '#f0f0f0';
        categoryText.style.color = '#333';
        bmiCategory.style.backgroundColor = 'transparent';
        
        bmiMessage.textContent = 'Please enter your height and weight to calculate your BMI.';
        
        // Reset BMI circle color
        const bmiCircle = document.querySelector('.bmi-circle');
        bmiCircle.style.background = 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)';
    }

    // Event listeners
    calculateBtn.addEventListener('click', calculateBMI);
    resetBtn.addEventListener('click', resetCalculator);

    // Allow Enter key to trigger calculation
    heightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculateBMI();
    });
    
    weightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculateBMI();
    });

    // Initialize with example values
    resetCalculator();
    
    // Add some interactive effects
    const inputs = document.querySelectorAll('input[type="number"], input[type="range"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});