const countries = [
    { name: 'India', timezone: 'Asia/Kolkata', flag: '🇮🇳' },
    { name: 'USA', timezone: 'America/New_York', flag: '🇺🇸' },
    { name: 'UK', timezone: 'Europe/London', flag: '🇬🇧' },
    { name: 'Japan', timezone: 'Asia/Tokyo', flag: '🇯🇵' },
    { name: 'Australia', timezone: 'Australia/Sydney', flag: '🇦🇺' },
    { name: 'Germany', timezone: 'Europe/Berlin', flag: '🇩🇪' },
    { name: 'Brazil', timezone: 'America/Sao_Paulo', flag: '🇧🇷' },
    { name: 'China', timezone: 'Asia/Shanghai', flag: '🇨🇳' },
    { name: 'Canada', timezone: 'America/Toronto', flag: '🇨🇦' },
    { name: 'France', timezone: 'Europe/Paris', flag: '🇫🇷' }
];

let selectedCountries = ['India', 'USA', 'UK'];

function initCountrySelector() {
    const optionsDiv = document.getElementById('countryOptions');
    countries.forEach(country => {
        const btn = document.createElement('button');
        btn.className = 'country-btn';
        btn.textContent = `${country.flag} ${country.name}`;
        btn.onclick = () => toggleCountry(country.name, btn);
        if (selectedCountries.includes(country.name)) {
            btn.classList.add('active');
        }
        optionsDiv.appendChild(btn);
    });
}

function toggleCountry(countryName, btn) {
    const idx = selectedCountries.indexOf(countryName);
    if (idx > -1) {
        selectedCountries.splice(idx, 1);
        btn.classList.remove('active');
    } else {
        selectedCountries.push(countryName);
        btn.classList.add('active');
    }
    renderClocks();
}

function renderClocks() {
    const clocksDiv = document.getElementById('clocks');
    clocksDiv.innerHTML = '';
    
    selectedCountries.forEach(countryName => {
        const country = countries.find(c => c.name === countryName);
        if (!country) return;

        const clockDiv = document.createElement('div');
        clockDiv.className = 'clock';
        clockDiv.innerHTML = `
            <div class="country-name">
                <span class="flag">${country.flag}</span>
                <span>${country.name}</span>
            </div>
            <div class="timezone">${country.timezone}</div>
            <div class="time" id="time-${country.name}">--:--:--</div>
            <div class="date" id="date-${country.name}">---------</div>
            <div class="day" id="day-${country.name}">---</div>
        `;
        clocksDiv.appendChild(clockDiv);
    });
}

function updateClocks() {
    selectedCountries.forEach(countryName => {
        const country = countries.find(c => c.name === countryName);
        if (!country) return;

        const now = new Date();
        
        const timeStr = now.toLocaleTimeString('en-US', {
            timeZone: country.timezone,
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        const dateStr = now.toLocaleDateString('en-US', {
            timeZone: country.timezone,
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const dayStr = now.toLocaleDateString('en-US', {
            timeZone: country.timezone,
            weekday: 'long'
        });

        const timeEl = document.getElementById(`time-${country.name}`);
        const dateEl = document.getElementById(`date-${country.name}`);
        const dayEl = document.getElementById(`day-${country.name}`);

        if (timeEl) timeEl.textContent = timeStr;
        if (dateEl) dateEl.textContent = dateStr;
        if (dayEl) dayEl.textContent = dayStr;
    });
}

initCountrySelector();
renderClocks();
updateClocks();
setInterval(updateClocks, 1000);