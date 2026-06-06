// ========== SCRIPT.JS - Complete Car Sales Logic with 12+ Vehicles & Images ==========
// High quality realistic vehicle database (with Unsplash car images)
const vehicles = [
    { id: 1, make: "BMW", model: "M4 Competition", year: 2025, price: 84900, salePrice: 81995, mileage: 210, engine: "3.0L Twin-Turbo I6", transmission: "8-Speed Auto", fuelType: "Gasoline", fuelEfficiency: "16/22 mpg", drivetrain: "RWD", exterior: "Brooklyn Grey", interior: "Kyalami Orange", seating: 4, cargo: "12.0 cu ft", features: "Laserlights, Harman Kardon, M Drive Professional", safety: "IIHS Top Safety Pick+", warranty: "4yr/50k miles", status: "New", vin: "WBS***M4X25", bodyStyle: "Coupe", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format" },
    { id: 2, make: "Mercedes-Benz", model: "EQS 580", year: 2025, price: 124500, salePrice: 117990, mileage: 85, engine: "Dual Motor Electric", transmission: "1-Speed", fuelType: "Electric", fuelEfficiency: "340 mi range", drivetrain: "AWD", exterior: "Selenite Grey", interior: "Neva Grey", seating: 5, cargo: "22.0 cu ft", features: "Hyperscreen, Air Suspension, Burmester 3D", safety: "NHTSA 5-Star", warranty: "5yr/60k", status: "New", vin: "W1K***EQS25", bodyStyle: "Sedan", img: "https://images.unsplash.com/photo-1626668893632-6f1a39b7b9c8?w=800&auto=format" },
    { id: 3, make: "Porsche", model: "911 Carrera S", year: 2024, price: 138400, salePrice: 132500, mileage: 4320, engine: "3.0L Twin-Turbo H6", transmission: "PDK", fuelType: "Gasoline", fuelEfficiency: "18/24 mpg", drivetrain: "RWD", exterior: "Guards Red", interior: "Black/Smooth Leather", seating: 4, cargo: "4.6 cu ft", features: "Sport Chrono, Bose, 14-way seats", safety: "Porsche Stability Management", warranty: "Remaining 2yr", status: "CPO", vin: "WP0***91S24", bodyStyle: "Coupe", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format" },
    { id: 4, make: "Audi", model: "RS e-tron GT", year: 2025, price: 146900, salePrice: 139990, mileage: 120, engine: "Dual Motor Electric", transmission: "2-Speed", fuelType: "Electric", fuelEfficiency: "232 miles", drivetrain: "AWD", exterior: "Daytona Grey", interior: "Red Pepper", seating: 5, cargo: "15.9 cu ft", features: "Carbon roof, Adaptive air suspension, Bang & Olufsen", safety: "NHTSA 5-Star", warranty: "4yr/50k", status: "New", vin: "WAU***RS25", bodyStyle: "Sedan", img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&auto=format" },
    { id: 5, make: "Lexus", model: "LX 600", year: 2024, price: 105300, salePrice: 99995, mileage: 10890, engine: "3.4L V6 Twin-Turbo", transmission: "10-Speed Auto", fuelType: "Gasoline", fuelEfficiency: "17/22 mpg", drivetrain: "4WD", exterior: "Nori Green", interior: "Black", seating: 7, cargo: "71.0 cu ft", features: "Mark Levinson, Off-road package, Head-up display", safety: "Lexus Safety System+ 3.0", warranty: "CPO 6yr/70k", status: "Certified", vin: "JTJ***LX24", bodyStyle: "SUV", img: "https://images.unsplash.com/photo-1620891549025-d11b3f2b8b3d?w=800&auto=format" },
    { id: 6, make: "Ford", model: "Mustang Dark Horse", year: 2025, price: 67900, salePrice: 64990, mileage: 410, engine: "5.0L V8", transmission: "6-Speed Manual", fuelType: "Gasoline", fuelEfficiency: "14/22 mpg", drivetrain: "RWD", exterior: "Blue Ember", interior: "Recaro Black", seating: 4, cargo: "13.3 cu ft", features: "MagneRide, Active exhaust, 12.4in screen", safety: "Ford Co-Pilot360", warranty: "3yr/36k", status: "New", vin: "1FA***DH25", bodyStyle: "Coupe", img: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800&auto=format" },
    { id: 7, make: "Chevrolet", model: "Corvette Z06", year: 2024, price: 114200, salePrice: 109900, mileage: 2800, engine: "5.5L V8", transmission: "8-Speed DCT", fuelType: "Gasoline", fuelEfficiency: "12/19 mpg", drivetrain: "RWD", exterior: "Amplify Orange", interior: "Adrenaline Red", seating: 2, cargo: "12.6 cu ft", features: "Z07 Package, Carbon aero, Front lift", safety: "GM Pro Safety", warranty: "3yr/36k", status: "Used", vin: "1G1***Z06X", bodyStyle: "Coupe", img: "https://images.unsplash.com/photo-1607532946033-2ad96f9ae3f9?w=800&auto=format" },
    { id: 8, make: "Tesla", model: "Model S Plaid", year: 2025, price: 94990, salePrice: 89990, mileage: 220, engine: "Tri-Motor Electric", transmission: "Single Speed", fuelType: "Electric", fuelEfficiency: "396 mi range", drivetrain: "AWD", exterior: "Ultra Red", interior: "Cream", seating: 5, cargo: "28 cu ft", features: "Yoke steering, 22-speaker audio, Track Mode", safety: "NHTSA 5-Star", warranty: "4yr/50k", status: "New", vin: "5YJ***PLS25", bodyStyle: "Sedan", img: "https://images.unsplash.com/photo-1664259342020-6c484535fcf7?w=800&auto=format" },
    { id: 9, make: "Toyota", model: "Land Cruiser", year: 2025, price: 71500, salePrice: 68995, mileage: 15, engine: "3.4L V6 Hybrid", transmission: "10-Speed", fuelType: "Hybrid", fuelEfficiency: "20/24 mpg", drivetrain: "4WD", exterior: "Meteor Shower", interior: "Java", seating: 7, cargo: "38.5 cu ft", features: "JBL Audio, Multi-Terrain, Moonroof", safety: "Toyota Safety Sense 3.0", warranty: "5yr/60k", status: "New", vin: "JTM***LC25", bodyStyle: "SUV", img: "https://images.unsplash.com/photo-1596944924619-84b2c3b1aa67?w=800&auto=format" },
    { id: 10, make: "BMW", model: "X5 M60i", year: 2024, price: 92500, salePrice: 87990, mileage: 12670, engine: "4.4L V8 Twin-Turbo", transmission: "8-Speed", fuelType: "Gasoline", fuelEfficiency: "15/20 mpg", drivetrain: "AWD", exterior: "Manhattan Green", interior: "Coffee", seating: 5, cargo: "72.3 cu ft", features: "Bowers & Wilkins, Sky Lounge, Air Suspension", safety: "IIHS Top Safety", warranty: "Remaining 2 years", status: "CPO", vin: "5UX***X5M", bodyStyle: "SUV", img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&auto=format" },
    { id: 11, make: "Audi", model: "Q8 e-tron", year: 2025, price: 78400, salePrice: 74995, mileage: 85, engine: "Dual Motor", transmission: "Auto", fuelType: "Electric", fuelEfficiency: "285 mi range", drivetrain: "AWD", exterior: "Chronos Grey", interior: "Okapi Brown", seating: 5, cargo: "56.5 cu ft", features: "Virtual cockpit, massage seats, adaptive cruise", safety: "NHTSA 5-Star", warranty: "4yr/50k", status: "New", vin: "WA1***Q8E", bodyStyle: "SUV", img: "https://images.unsplash.com/photo-1616422285623-13ff0f0646d5?w=800&auto=format" },
    { id: 12, make: "Porsche", model: "Cayenne Turbo GT", year: 2024, price: 189500, salePrice: 179990, mileage: 3360, engine: "4.0L V8 Twin-Turbo", transmission: "8-Speed PDK", fuelType: "Gasoline", fuelEfficiency: "14/19 mpg", drivetrain: "AWD", exterior: "Arctic Grey", interior: "GT Sport", seating: 5, cargo: "60.3 cu ft", features: "Carbon Ceramic Brakes, Rear-wheel steering", safety: "Porsche InnoDrive", warranty: "CPO unlimited miles", status: "Certified", vin: "WP1***CGT", bodyStyle: "SUV", img: "https://images.unsplash.com/photo-1612344549140-9a7ff1f2a2f2?w=800&auto=format" }
];

// DOM elements
const carsGrid = document.getElementById('carsGrid');
const filterMake = document.getElementById('filterMake');
const filterFuel = document.getElementById('filterFuel');
const filterMaxPrice = document.getElementById('filterMaxPrice');
const filterMileage = document.getElementById('filterMileage');
const filterYear = document.getElementById('filterYear');
const filterDrivetrain = document.getElementById('filterDrivetrain');
const clearBtn = document.getElementById('clearFiltersBtn');
const resultsSpan = document.getElementById('resultsCount');
const modal = document.getElementById('carModal');
const modalDetailView = document.getElementById('modalDetailedView');
const closeModalBtn = document.querySelector('.close-modal');

// Helper: render cars
function renderCars(carsArray) {
    if (!carsGrid) return;
    if (carsArray.length === 0) {
        carsGrid.innerHTML = `<div class="no-results"><i class="fas fa-car-crash"></i> No vehicles match your filters. Try adjusting criteria.</div>`;
        resultsSpan.innerText = `Showing 0 vehicles`;
        return;
    }
    resultsSpan.innerText = `Showing ${carsArray.length} vehicles`;
    carsGrid.innerHTML = carsArray.map(car => `
        <div class="car-card" data-id="${car.id}">
            <div style="position:relative;">
                <img class="car-image" src="${car.img}" alt="${car.make} ${car.model}" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format'">
                <span class="card-badge">${car.status}</span>
            </div>
            <div class="car-card-content">
                <div class="car-title">${car.year} ${car.make} ${car.model}</div>
                <div class="car-price">$${car.salePrice.toLocaleString()}
                    ${car.salePrice < car.price ? `<span class="price-old">$${car.price.toLocaleString()}</span>` : ''}
                </div>
                <div class="spec-row"><span class="spec-label">Mileage</span><span class="spec-value">${car.mileage.toLocaleString()} mi</span></div>
                <div class="spec-row"><span class="spec-label">Fuel / MPG</span><span class="spec-value">${car.fuelType} • ${car.fuelEfficiency}</span></div>
                <div class="spec-row"><span class="spec-label">Drivetrain</span><span class="spec-value">${car.drivetrain}</span></div>
                <div class="view-detail-btn"><i class="fas fa-info-circle"></i> View full specs & photos</div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const id = parseInt(card.getAttribute('data-id'));
            const vehicle = vehicles.find(v => v.id === id);
            if (vehicle) openModal(vehicle);
        });
    });
}

// Modal with all details & high-res image
function openModal(car) {
    modalDetailView.innerHTML = `
        <img class="modal-img" src="${car.img}" alt="${car.make} ${car.model}" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format'">
        <h2 style="font-size:1.8rem; margin-top:0;">${car.year} ${car.make} ${car.model} <span style="font-size:1rem; background:#ecfdf3; padding:2px 12px; border-radius:40px;">${car.status}</span></h2>
        <div style="font-size:2rem; font-weight:800; color:#1c6e2f;">$${car.salePrice.toLocaleString()}</div>
        <div class="modal-detail-grid">
            <div><strong>🏁 Mileage:</strong> ${car.mileage.toLocaleString()} mi</div><div><strong>⚙️ Engine:</strong> ${car.engine}</div>
            <div><strong>🔄 Transmission:</strong> ${car.transmission}</div><div><strong>⛽ Fuel:</strong> ${car.fuelType}</div>
            <div><strong>📊 Efficiency:</strong> ${car.fuelEfficiency}</div><div><strong>🔧 Drivetrain:</strong> ${car.drivetrain}</div>
            <div><strong>🎨 Exterior:</strong> ${car.exterior}</div><div><strong>🪑 Interior:</strong> ${car.interior}</div>
            <div><strong>👥 Seating:</strong> ${car.seating}</div><div><strong>📦 Cargo:</strong> ${car.cargo}</div>
            <div><strong>✨ Key Features:</strong> ${car.features}</div><div><strong>🛡️ Safety:</strong> ${car.safety}</div>
            <div><strong>📜 Warranty:</strong> ${car.warranty}</div><div><strong>🔢 VIN:</strong> ${car.vin}</div>
            <div><strong>🚘 Body Style:</strong> ${car.bodyStyle}</div>
        </div>
        <div class="modal-actions">
            <button id="testDriveBtn"><i class="fas fa-calendar-check"></i> Schedule Test Drive</button>
            <button id="financeBtn"><i class="fas fa-coins"></i> Get Financing</button>
            <button id="salesBtn"><i class="fas fa-headset"></i> Contact Sales</button>
        </div>
    `;
    modal.style.display = 'flex';
    document.getElementById('testDriveBtn')?.addEventListener('click', () => alert(`✅ Test drive scheduled for ${car.make} ${car.model}. Dealer will call you within 30 min.`));
    document.getElementById('financeBtn')?.addEventListener('click', () => alert(`💰 Financing available at ${car.salePrice.toLocaleString()} — 2.9% APR for 60 months.`));
    document.getElementById('salesBtn')?.addEventListener('click', () => alert(`📞 Connecting you with a specialist for ${car.make} ${car.model}.`));
}

// Filter Logic
function filterCars() {
    const makeVal = filterMake.value;
    const fuelVal = filterFuel.value;
    const maxPrice = filterMaxPrice.value ? parseInt(filterMaxPrice.value) : Infinity;
    const maxMile = filterMileage.value ? parseInt(filterMileage.value) : Infinity;
    const minYear = filterYear.value ? parseInt(filterYear.value) : 0;
    const drivetrainVal = filterDrivetrain.value;

    const filtered = vehicles.filter(car => {
        if (makeVal && car.make !== makeVal) return false;
        if (fuelVal && car.fuelType !== fuelVal) return false;
        if (car.salePrice > maxPrice) return false;
        if (car.mileage > maxMile) return false;
        if (minYear && car.year < minYear) return false;
        if (drivetrainVal && car.drivetrain !== drivetrainVal) return false;
        return true;
    });
    renderCars(filtered);
}

// Event listeners
filterMake.addEventListener('change', filterCars);
filterFuel.addEventListener('change', filterCars);
filterMaxPrice.addEventListener('input', filterCars);
filterMileage.addEventListener('input', filterCars);
filterYear.addEventListener('change', filterCars);
filterDrivetrain.addEventListener('change', filterCars);
clearBtn.addEventListener('click', () => {
    filterMake.value = ''; filterFuel.value = ''; filterMaxPrice.value = '';
    filterMileage.value = ''; filterYear.value = ''; filterDrivetrain.value = '';
    filterCars();
});
closeModalBtn.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

// Initial render
renderCars(vehicles);