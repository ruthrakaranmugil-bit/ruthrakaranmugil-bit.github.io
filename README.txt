MUGI HOLIDAYS TRAVEL WEBSITE — START HERE

WHAT'S INCLUDED
- Responsive travel website built with HTML, CSS and vanilla JavaScript.
- 10 trip types: Fun Trip, Family, Couples, Trekker, Honeymoon, Adventure, Solo Travel, Luxury, Spiritual, Beach & Chill.
- Destination flow: region -> country -> state/province -> district/city -> tourist spots.
- Country directory with 196 destination entries across six regions (territories and naming conventions may vary).
- 50 sample packages; 12 shown first, with a View all 50 control.
- Package detail popups with a sample Manali day-by-day itinerary.
- Booking form, booking summary, Google Maps directions link.
- Animated CSS 3D-style background, floating planet, ambient glow, cursor glow and subtle shake interaction.

HOW TO RUN IN VS CODE
1. Extract this ZIP file.
2. Open the extracted Mugi Holidays_Travel_Website folder in VS Code.
3. Open index.html.
4. Right-click index.html and choose "Open with Live Server" (if you have the Live Server extension).
   OR simply double-click index.html to open it in Chrome/Edge.
5. No npm, Node.js, build tools or terminal commands are required.

IMPORTANT DEMO LIMITATIONS
- This is a front-end prototype. No server, user account database, live inventory, booking engine or payment gateway is connected.
- The payment screen is a clearly labelled simulation. Never enter real card/bank details.
- Google Maps directions open using the pickup address and selected destination. Exact route and live navigation are handled by Google Maps.
- The country directory covers 196 country entries. For many countries, state/province and district choices are representative placeholders, not a complete official administrative database. India has a broader state/UT list and selected district examples. Tourist attractions are sample content.
- Package prices, durations, itineraries and inclusions are illustrative and must be verified before real-world sale.
- For production, connect trusted travel inventory/maps APIs, a backend database, authentication, and a compliant payment provider (for example, a hosted checkout from a payment provider). Do not store card details in front-end code.


CINEMATIC NATURE UPDATE
- Warm cream, forest-green and sandstone visual theme.
- Full-screen cinematic destination slideshow featuring Mount Everest and the New Seven Wonders.
- Dedicated visual gallery for all eight destinations.
- Slideshow changes automatically every 6.5 seconds. Internet is required to load the remote Unsplash photographs.

STAR CURSOR + WONDER PACKAGES UPDATE
- cursor.js: gold shakeable star cursor (wiggles when you move, jiggles over clickable items, sparkle burst on click). Mouse devices only.
- Click any of the 8 wonder cards -> package details popup (days, stay, food, transport, itinerary, inclusions) -> "Proceed to demo payment" opens payment.html.
- payment.html: traveller details, demo Card/UPI payment (nothing is read or stored), and a Google Map showing the destination plus the route from the pickup location.
- Package data lives in wonders-data.js (sample content - edit freely).

REAL PHOTOS + TRIP TYPES UPDATE
- photos.js: all trip-type and package cards now use real photographs (fetched from Wikipedia/Wikimedia and cached in your browser; internet needed). Offline, cards show a soft green gradient instead.
- Clicking a trip type (Family, Solo, Honeymoon...) opens its packages -> pick one for days/stay/food/itinerary -> demo payment.
- packages-data.js holds the 50 packages, trip-type lists and photo titles. Edit PKG_PHOTO to change any picture.
- Fixed: page-shake no longer makes the popup or star cursor jump; stale "01 / 04" label in the hero.
