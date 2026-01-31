// Get references to DOM elements
const countryFlag = document.getElementById('country-flag');
const countryName = document.getElementById('country-name');
const countryPopulation = document.getElementById('country-population');
const countryRegion = document.getElementById('country-region');
const countrySubregion = document.getElementById('country-subregion');
const countryCapital = document.getElementById('country-capital');
const countryCurrencies = document.getElementById('country-currencies');
const countryLanguages = document.getElementById('country-languages');
const backBtn = document.getElementById('back-btn');

// Function to handle back button click
function backButtonHandler() {
    // Redirect to index.html
    window.location.href = "index.html";
}

// Function to populate country details from query parameters
function populateCountryDetails() {
    // Get query parameters from URL
    const params = new URLSearchParams(window.location.search);
    
    // Extract and decode values from query string
    const name = decodeURIComponent(params.get("name") || '');
    const flag = decodeURIComponent(params.get("flag") || '');
    const population = params.get("population") || '';
    const region = params.get("region") || '';
    const subRegion = decodeURIComponent(params.get("subRegion") || '');
    const capital = decodeURIComponent(params.get("capital") || '');
    const currencies = decodeURIComponent(params.get("currencies") || '');
    const languages = decodeURIComponent(params.get("languages") || '');
    
    // Display the data on the page
    countryFlag.src = flag;
    countryFlag.alt = `Flag of ${name}`;
    countryName.textContent = name;
    countryPopulation.textContent = parseInt(population).toLocaleString();
    countryRegion.textContent = region;
    countrySubregion.textContent = subRegion;
    countryCapital.textContent = capital;
    countryCurrencies.textContent = currencies || 'N/A';
    countryLanguages.textContent = languages || 'N/A';
}

// Register event listener for back button
backBtn.addEventListener('click', backButtonHandler);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    populateCountryDetails();
});