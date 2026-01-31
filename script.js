// Get references to DOM elements
const countryCardsContainer = document.getElementById('country-cards-container');
const searchInput = document.getElementById('search-input');
const regionSelect = document.getElementById('region-select');
const populationInput = document.getElementById('population-input');
const showMoreBtn = document.getElementById('show-more-btn');

// Variables for managing display
let displayCount = 12; // Initial number of countries to display
let countries = []; // Will hold the filtered countries
let allCountries = []; // Will hold all countries from data.js

// Function to format array of currencies or languages into comma-separated string
function getFormattedNames(array) {
    if (!array || array.length === 0) {
        return '';
    }
    
    // Loop through array and extract names
    const names = array.map(item => item.name);
    
    // Join with comma and space
    return names.join(', ');
}

// Function to handle country card click
function countryCardHandler(country) {
    // Generate comma-separated strings for currencies and languages
    const currencies = getFormattedNames(country.currencies);
    const languages = getFormattedNames(country.languages);
    
    // Build query string with encoded values
    let queryString =
        "?name=" +
        encodeURIComponent(country.name.official) +
        "&flag=" +
        encodeURIComponent(country.flags.svg) +
        "&population=" +
        country.population +
        "&region=" +
        country.region +
        "&subRegion=" +
        encodeURIComponent(country.subregion) +
        "&capital=" +
        encodeURIComponent(country.capital) +
        "&currencies=" +
        encodeURIComponent(currencies) +
        "&languages=" +
        encodeURIComponent(languages);
    
    // Redirect to detail page with query string
    window.location.href = "detail.html" + queryString;
}

// Function to populate country cards
function populateCountryCards() {
    // Clear the container
    countryCardsContainer.innerHTML = '';

    // Check if there are countries to display
    if (countries.length === 0) {
        // Display error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = 'No countries found matching your criteria.';
        countryCardsContainer.appendChild(errorDiv);
        
        // Hide show more button when no countries
        showMoreBtn.style.display = 'none';
        return;
    }

    // Determine how many countries to display
    const loopCounter = Math.min(displayCount, countries.length);

    // Create cards for each country
    for (let i = 0; i < loopCounter; i++) {
        const country = countries[i];

        // Create card div
        const card = document.createElement('div');
        card.className = 'country-card';
        
        // Add click event handler to card - pass country object
        card.addEventListener('click', () => countryCardHandler(country));
        
        // Add cursor pointer style to indicate clickability
        card.style.cursor = 'pointer';

        // Create flag container
        const flagContainer = document.createElement('div');
        flagContainer.className = 'flag-container';
        
        const flagImg = document.createElement('img');
        flagImg.src = country.flags?.png || country.flags?.svg || 'assets/placeholder-flag.png';
        flagImg.alt = `Flag of ${country.name.common}`;
        flagContainer.appendChild(flagImg);

        // Create country name
        const countryName = document.createElement('div');
        countryName.className = 'country-name';
        countryName.textContent = country.name.official;

        // Create country info
        const countryInfo = document.createElement('div');
        countryInfo.className = 'country-info';
        countryInfo.innerHTML = `
            <strong>Population:</strong> ${country.population.toLocaleString()}<br>
            <strong>Capital:</strong> ${country.capital}<br>
            <strong>Region:</strong> ${country.region}
        `;

        // Append all elements to card
        card.appendChild(flagContainer);
        card.appendChild(countryName);
        card.appendChild(countryInfo);

        // Append card to container
        countryCardsContainer.appendChild(card);
    }

    // Show or hide the Show More button based on undisplayed data remaining
    if (displayCount >= countries.length) {
        // All countries are displayed, hide the button
        showMoreBtn.style.display = 'none';
    } else {
        // There are more countries to display, show the button
        showMoreBtn.style.display = 'block';
    }
}

// Function to filter countries based on criteria with validation
function filterData() {
    const inputName = searchInput.value.trim();
    const selectedRegion = regionSelect.value;
    const populationValue = populationInput.value.trim();

    // Validate country name input - check for special characters
    if (inputName !== '') {
        let regex = new RegExp(/^[a-zA-Z -]*$/);
        if (!regex.test(inputName)) {
            // Display error message for invalid country name
            countryCardsContainer.innerHTML = '<div class="error-message">Enter valid Country Name.</div>';
            showMoreBtn.style.display = 'none';
            return false;
        }
    }

    // Validate population input - check maximum value
    if (populationValue !== '') {
        const populationNum = parseInt(populationValue);
        if (populationNum > 1500000000) {
            // Display error message for invalid population
            countryCardsContainer.innerHTML = '<div class="error-message">Country\'s population cannot be greater than 1.5 billion.</div>';
            showMoreBtn.style.display = 'none';
            return false;
        }
    }

    // If validation passes, proceed with filtering
    const searchTerm = inputName.toLowerCase();
    const populationLimit = parseInt(populationValue) || 0;

    // Filter countries based on criteria
    countries = allCountries.filter(country => {
        // Filter by name (search in both common and official names) - case insensitive
        let nameMatch = true;
        if (searchTerm !== '') {
            nameMatch = country.name.common.toLowerCase().includes(searchTerm) || 
                       country.name.official.toLowerCase().includes(searchTerm);
        }

        // Filter by region - exact match or "All Regions"
        let regionMatch = true;
        if (selectedRegion !== 'All Regions') {
            regionMatch = country.region === selectedRegion;
        }

        // Filter by population - input population should be greater than or equal to country population
        let populationMatch = true;
        if (populationLimit > 0) {
            populationMatch = country.population <= populationLimit;
        }

        return nameMatch && regionMatch && populationMatch;
    });

    // Check if no countries match the criteria
    if (countries.length === 0) {
        countryCardsContainer.innerHTML = '<div class="error-message">No country found matching the search criteria.</div>';
        showMoreBtn.style.display = 'none';
        return;
    }

    // Reset display count when filters change
    displayCount = 12;

    // Update the display with filtered countries
    populateCountryCards();
}

// Event listeners for filters
searchInput.addEventListener('input', filterData);
regionSelect.addEventListener('change', filterData);
populationInput.addEventListener('input', filterData);

// Function to handle Show More button click
function showMoreHandler() {
    // Increment the number of countries to display by 10
    displayCount += 10;
    
    // Re-create the cards HTML with the increased count
    populateCountryCards();
}

// Event listener for show more button
showMoreBtn.addEventListener('click', showMoreHandler);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Assume countries data is loaded from data.js
    // Check if data exists (variable name is 'data' in the provided file)
    if (typeof data !== 'undefined') {
        allCountries = data;
        countries = [...allCountries];
        populateCountryCards();
    } else {
        console.error('Countries data not found. Make sure data.js is loaded.');
        countryCardsContainer.innerHTML = '<div class="error-message">Error loading country data.</div>';
    }
});