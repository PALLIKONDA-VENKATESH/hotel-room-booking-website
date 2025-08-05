// --- INITIALIZATION ---
feather.replace();

// --- DATABASE (Mock) ---
const roomsData = {
    deluxe: { name: "Deluxe Room", price: 199, img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop", details: "A perfect blend of comfort and style, offering a serene city view. Features a plush queen-sized bed, a modern work desk, and a spacious bathroom with a rain shower.", amenities: ["Free WiFi", "42-inch TV", "Mini Bar", "Coffee Maker"] },
    executive: { name: "Executive Suite", price: 349, img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop", details: "Spacious and luxurious, with a separate living area and premium amenities. Ideal for business travelers, it includes a king-sized bed and access to the executive lounge.", amenities: ["Lounge Access", "Free WiFi", "55-inch TV", "Espresso Machine", "Jacuzzi Tub"] },
    presidential: { name: "Presidential Suite", price: 799, img: "https://images.unsplash.com/photo-1590490359854-dfba59585b23?q=80&w=1974&auto=format&fit=crop", details: "The pinnacle of luxury, offering breathtaking panoramic views and exclusive services. This suite features a grand living room, a private dining area, and a dedicated butler service.", amenities: ["Butler Service", "Panoramic Views", "Private Kitchenette", "70-inch TV", "Home Theater"] }
};
let userBookings = [
    { id: "HSK2B9Y1", roomName: "Deluxe Room", checkIn: "January 10, 2025", checkOut: "January 12, 2025", total: 398.00, status: "past" }
];

// --- DOM Elements ---
const mainContent = document.getElementById('main-content');
const dashboardContent = document.getElementById('dashboard-content');
const availableRoomsView = document.getElementById('available-rooms-view');
const dashboardTabsContainer = document.getElementById('dashboard-tabs-container');
const dashboardHeading = document.getElementById('dashboard-heading');
const bookingsListContainer = document.getElementById('bookings-list');
const welcomeMessage = document.getElementById('welcome-message');
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLoggedOut = document.getElementById('mobile-menu-logged-out');

// --- AUTHENTICATION & UI STATE MANAGEMENT ---
const showLoggedInState = (name) => {
    mainContent.classList.add('hidden');
    dashboardContent.classList.remove('hidden');
    document.getElementById('nav-logged-out').classList.add('hidden');
    document.getElementById('auth-buttons-logged-out').classList.add('hidden');
    document.getElementById('nav-logged-in').classList.remove('hidden');
    document.getElementById('nav-logged-in').classList.add('flex');
    mobileMenuLoggedOut.classList.add('hidden');
    mobileMenu.classList.add('hidden'); // Close mobile menu on state change
    welcomeMessage.textContent = `Welcome, ${name}!`;
    renderBookings();
    window.scrollTo(0, 0);
};

const showLoggedOutState = () => {
    mainContent.classList.remove('hidden');
    dashboardContent.classList.add('hidden');
    document.getElementById('nav-logged-out').classList.remove('hidden');
    document.getElementById('auth-buttons-logged-out').classList.remove('hidden');
    document.getElementById('nav-logged-in').classList.add('hidden');
    document.getElementById('nav-logged-in').classList.remove('flex');
    mobileMenuLoggedOut.classList.remove('hidden');
    mobileMenu.classList.add('hidden'); // Close mobile menu on state change
};

// --- BOOKING FLOW ---
const showAvailableRooms = (e) => {
    e.preventDefault();
    dashboardTabsContainer.classList.add('hidden');
    dashboardHeading.textContent = "Available Rooms";

    let roomsHTML = '<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">';
    for (const key in roomsData) {
        const room = roomsData[key];
        roomsHTML += `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                <img src="${room.img}" alt="${room.name}" class="w-full h-64 object-cover">
                <div class="p-6">
                    <h3 class="text-2xl font-semibold mb-2">${room.name}</h3>
                    <p class="text-gray-600 mb-4">${room.details.substring(0, 100)}...</p>
                    <div class="flex items-center justify-between">
                        <span class="text-2xl font-bold text-indigo-600">$${room.price}<span class="text-sm font-normal text-gray-500">/night</span></span>
                        <button onclick="showRoomDetails('${key}')" class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-300">View & Book</button>
                    </div>
                </div>
            </div>`;
    }
    roomsHTML += '</div>';
    availableRoomsView.innerHTML = roomsHTML;
    availableRoomsView.classList.remove('hidden');
};

const showRoomDetails = (roomKey) => {
    const room = roomsData[roomKey];
    const modalContainer = document.getElementById('room-details-modal');
    modalContainer.innerHTML = `
        <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
            <div class="p-4 flex justify-between items-center border-b">
                <h2 class="text-2xl font-bold text-gray-800">${room.name}</h2>
                <button onclick="closeModal(document.getElementById('room-details-modal'))" class="text-gray-500 hover:text-gray-800"><i data-feather="x" class="w-6 h-6"></i></button>
            </div>
            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <img src="${room.img}" alt="${room.name}" class="w-full h-auto rounded-lg object-cover">
                <div>
                    <h3 class="text-xl font-semibold mb-2">Details</h3>
                    <p class="text-gray-600 mb-4">${room.details}</p>
                    <h3 class="text-xl font-semibold mb-2">Amenities</h3>
                    <ul class="grid grid-cols-2 gap-2 text-gray-600 mb-6">
                        ${room.amenities.map(a => `<li class="flex items-center"><i data-feather="check" class="w-4 h-4 mr-2 text-green-500"></i>${a}</li>`).join('')}
                    </ul>
                    <div class="bg-gray-100 p-4 rounded-lg">
                        <div class="flex justify-between items-center font-bold text-lg">
                            <span>Total Price (2 nights)</span>
                            <span>$${room.price * 2}</span>
                        </div>
                        <p class="text-sm text-gray-500 mt-1">Includes taxes and fees.</p>
                        <button onclick="showPayment('${roomKey}')" class="mt-4 w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300 shadow-md">Proceed to Payment</button>
                    </div>
                </div>
            </div>
        </div>`;
    feather.replace();
    openModal(modalContainer);
};

const showPayment = (roomKey) => {
    const room = roomsData[roomKey];
    const modalContainer = document.getElementById('payment-modal');
    modalContainer.innerHTML = `
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-8 m-4">
            <div class="flex justify-between items-center mb-6"><h2 class="text-2xl font-bold text-gray-800">Confirm Payment</h2><button onclick="closeModal(document.getElementById('payment-modal'))" class="text-gray-500 hover:text-gray-800"><i data-feather="x" class="w-6 h-6"></i></button></div>
            <p class="mb-4">You are booking the <strong>${room.name}</strong> for <strong>$${room.price * 2}</strong>.</p>
            <form id="payment-form" onsubmit="confirmBooking(event, '${roomKey}')">
                <div class="mb-4"><label for="card-name-pay" class="block text-sm font-medium text-gray-700">Name on Card</label><input type="text" id="card-name-pay" value="Alex Johnson" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></div>
                <div class="mb-4"><label for="card-number-pay" class="block text-sm font-medium text-gray-700">Card Number</label><input type="text" id="card-number-pay" placeholder="•••• •••• •••• ••••" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></div>
                <div class="grid grid-cols-2 gap-4 mb-6"><label class="block text-sm font-medium text-gray-700">Expiry</label><label class="block text-sm font-medium text-gray-700">CVC</label><input type="text" placeholder="MM/YY" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"><input type="text" placeholder="123" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></div>
                <button type="submit" class="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md">Confirm Booking ($${room.price * 2})</button>
            </form>
        </div>`;
    feather.replace();
    closeModal(document.getElementById('room-details-modal'));
    openModal(modalContainer);
};

const confirmBooking = (e, roomKey) => {
    e.preventDefault();
    const room = roomsData[roomKey];
    const newBooking = {
        id: `HSK${Math.random().toString(36).substr(2, 7).toUpperCase()}`,
        roomName: room.name,
        checkIn: "August 20, 2025", // Demo date
        checkOut: "August 22, 2025", // Demo date
        total: room.price * 2,
        status: "upcoming"
    };
    userBookings.unshift(newBooking);
    closeModal(document.getElementById('payment-modal'));
    
    const notification = document.getElementById('booking-success-notification');
    notification.classList.remove('opacity-0', 'translate-y-[-20px]');
    setTimeout(() => {
        notification.classList.add('opacity-0', 'translate-y-[-20px]');
    }, 3000);

    returnToDashboard();
    showTab('bookings');
    renderBookings();
};

const returnToDashboard = () => {
    availableRoomsView.classList.add('hidden');
    dashboardTabsContainer.classList.remove('hidden');
    dashboardHeading.textContent = "Your Dashboard";
};

const renderBookings = () => {
    let bookingsHTML = userBookings.map(booking => `
        <div class="border border-gray-200 rounded-lg p-6 mb-6 ${booking.status === 'past' ? 'opacity-60' : ''}">
            <div class="md:flex justify-between items-center">
                <div>
                    <h3 class="text-xl font-bold ${booking.status === 'past' ? 'text-gray-700' : 'text-indigo-700'}">${booking.roomName}</h3>
                    <p class="text-gray-600"><strong>Check-in:</strong> ${booking.checkIn}</p>
                    <p class="text-gray-600"><strong>Check-out:</strong> ${booking.checkOut}</p>
                    <p class="text-gray-600"><strong>Confirmation #:</strong> ${booking.id}</p>
                </div>
                <div class="mt-4 md:mt-0 text-right">
                    <p class="text-lg font-semibold text-gray-800">$${booking.total.toFixed(2)}</p>
                    <a href="#" class="text-indigo-600 hover:underline text-sm">${booking.status === 'past' ? 'View Receipt' : 'Manage Booking'}</a>
                </div>
            </div>
        </div>`).join('');
    bookingsListContainer.innerHTML = bookingsHTML || '<p>You have no upcoming bookings.</p>';
};

// --- EVENT LISTENERS ---
document.getElementById('dashboard-availability-form').addEventListener('submit', showAvailableRooms);
document.getElementById('main-availability-form').addEventListener('submit', (e) => { e.preventDefault(); openModal(loginModal); });
document.getElementById('brand-logo').addEventListener('click', (e) => { e.preventDefault(); if (!mainContent.classList.contains('hidden')) return; returnToDashboard(); showTab('book'); });
document.getElementById('login-form').addEventListener('submit', (e) => { e.preventDefault(); closeModal(loginModal); showLoggedInState("Alex"); });
document.getElementById('signup-form').addEventListener('submit', (e) => { e.preventDefault(); closeModal(signupModal); showLoggedInState(document.getElementById('signup-name').value || "Alex"); });
document.getElementById('logout-button').addEventListener('click', showLoggedOutState);

// --- OTHER UTILITIES ---
const openModal = (modal) => { modal.classList.remove('opacity-0', 'pointer-events-none'); document.body.classList.add('overflow-hidden'); };
const closeModal = (modal) => { modal.classList.add('opacity-0', 'pointer-events-none'); if (!document.querySelector('.modal:not(.opacity-0)')) document.body.classList.remove('overflow-hidden'); };
document.getElementById('login-button-desktop').addEventListener('click', () => openModal(loginModal));
document.getElementById('login-button-mobile').addEventListener('click', () => openModal(loginModal));
document.getElementById('signup-button-desktop').addEventListener('click', () => openModal(signupModal));
document.getElementById('signup-button-mobile').addEventListener('click', () => openModal(signupModal));
document.querySelectorAll('.book-now-button').forEach(btn => btn.addEventListener('click', () => openModal(loginModal)));
document.querySelectorAll('.modal').forEach(modal => { modal.addEventListener('click', e => { if (e.target === modal) closeModal(modal); }); });
document.querySelectorAll('.close-modal-button').forEach(btn => btn.addEventListener('click', () => { closeModal(loginModal); closeModal(signupModal); }));
document.getElementById('switch-to-signup').addEventListener('click', () => { closeModal(loginModal); openModal(signupModal); });
document.getElementById('switch-to-login').addEventListener('click', () => { closeModal(signupModal); openModal(loginModal); });
function showTab(tabName) { document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden')); document.getElementById(tabName + '-tab').classList.remove('hidden'); document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active')); document.querySelector(`button[onclick="showTab('${tabName}')"]`).classList.add('active'); }
document.getElementById('mobile-menu-button').addEventListener('click', () => document.getElementById('mobile-menu').classList.toggle('hidden'));
const setMinDates = (checkinEl, checkoutEl) => { const today = new Date().toISOString().split('T')[0]; checkinEl.setAttribute('min', today); checkinEl.addEventListener('change', function() { let d = new Date(this.value); if(isNaN(d.getTime())) return; d.setDate(d.getDate() + 1); checkoutEl.setAttribute('min', d.toISOString().split('T')[0]); if(checkoutEl.value < this.value) checkoutEl.value = ''; }); };
setMinDates(document.getElementById('checkin-main'), document.getElementById('checkout-main'));
setMinDates(document.getElementById('checkin-dash'), document.getElementById('checkout-dash'));
