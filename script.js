// Sample weather data - you can replace this with actual API calls
const apiKey = 'A3SJUWGXUGJVLTY6SKQYFCC7Q';

const weatherData = {
    status: 'MOSTLY SUNNY',
    city: 'Lahore, Pakistan',
    temperature: 33,
    feelsLike: 30,
    wind: '5 MPH',
    humidity: '69%'
};

// Function to update weather display with animation
function updateWeatherDisplay(data) {
    const resultElement = document.querySelector('.result');
    
    // Add animating class to trigger fade out
    resultElement.classList.add('animating');
    
    // Wait for animation to complete, then update content
    setTimeout(() => {
        document.getElementById('statusText').textContent = data.status;
        document.getElementById('cityName').textContent = data.city;
        document.getElementById('temp').textContent = data.temperature;
        document.getElementById('feelslike').textContent = `${data.feelsLike}°F`;
        document.getElementById('wind').textContent = data.wind;
        document.getElementById('humidity').textContent = data.humidity;
        document.getElementById('icon').src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/2nd%20Set%20-%20Color/${data.icon}.png`;

        
        // Remove animating class to trigger fade in
        resultElement.classList.remove('animating');
    }, 0); // Match the CSS transition duration
}

// Initialize the display when the page loads
document.addEventListener('DOMContentLoaded', function() {
    updateWeatherDisplay(weatherData);
});

// Search functionality with animation and loading state
document.getElementById('searchCity').addEventListener('keypress', async function(e) {
    if (e.key === 'Enter') {
        const cityName = this.value.trim();
        if (cityName) {
            // Disable input during loading
            this.disabled = true;
            this.placeholder = 'Loading...';
            
            try {
                // Trigger fade out animation first
                const resultElement = document.querySelector('.result');
                resultElement.classList.add('animating');
                
                // Fetch new weather data
                const updatedData = await fetchWeatherData(cityName);
                
                // Wait a bit for the fade out, then update with animation
                
                    updateWeatherDisplay(updatedData);
                
                
            } catch (error) {
                console.error('Error fetching weather data:', error);
                // Remove animation class if there's an error
                document.querySelector('.result').classList.remove('animating');
            } finally {
                // Re-enable input
                this.disabled = false;
                this.placeholder = 'Search city';
                this.value = '';
            }
        }
    }
});


async function fetchWeatherData(city) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${apiKey}&unitGroup=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log(data);
        // console.log(data.currentConditions.conditions);
        // console.log(data.currentConditions.conditions);
        return {
            status: data.currentConditions.conditions,
            city: city.toUpperCase() ,
            temperature: data.currentConditions.temp,
            feelsLike: data.currentConditions.feelslike,
            wind: data.currentConditions.windspeed,
            humidity: data.currentConditions.humidity,
            icon: data.currentConditions.icon
        };
    }
    catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
    }
}