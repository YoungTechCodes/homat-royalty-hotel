
// =======================================
// HOMAT ROYALTY HOTEL - ROOM DETAILS
// =======================================

// Room information
const roomDetails = {

  standard: {
    name: "Standard Luxury",
    price: "₦10,000",
    image: "images/room-blue-gold.jpg",

    description:
      "The Standard Luxury room is one of the accommodation categories listed at Homat Royalty Hotel. Contact the hotel to confirm the specific facilities, current availability and reservation arrangements."
  },

  deluxe: {
    name: "Deluxe Mini Fully Air Condition",
    price: "₦15,000",
    image: "images/room-blue-white.jpg",

    description:
      "The Deluxe Mini Fully Air Condition room is another accommodation option listed by Homat Royalty Hotel. Contact the hotel to confirm its specific facilities, current availability and reservation arrangements."
  },

  vip: {
    name: "VIP Chalet",
    price: "₦20,000",
    image: "images/room-floral.jpg",

    description:
      "The VIP Chalet is an accommodation category listed at Homat Royalty Hotel. Contact the hotel to confirm its specific facilities, current availability and reservation arrangements."
  }

};


// Get the room name from the page URL
const urlParameters = new URLSearchParams(
  window.location.search
);

const selectedRoom = urlParameters.get("room");

const room = roomDetails[selectedRoom];


// Get page elements
const heroTitle = document.getElementById("detailHeroTitle");
const roomName = document.getElementById("detailRoomName");
const roomPrice = document.getElementById("detailRoomPrice");
const roomDescription = document.getElementById("detailRoomDescription");
const roomImage = document.getElementById("detailRoomImage");
const detailHero = document.getElementById("detailHero");
const whatsappButton = document.getElementById("detailWhatsApp");
const bottomWhatsappButton = document.getElementById("detailBottomWhatsApp");
const selectedRoomSection = document.getElementById("selectedRoomSection");


// Display the selected room
if (room) {

  // Update browser title
  document.title = room.name + " | Homat Royalty Hotel";

  // Update room heading and information
  heroTitle.textContent = room.name;
  roomName.textContent = room.name;
  roomPrice.textContent = room.price;
  roomDescription.textContent = room.description;

  // Update room photograph
  roomImage.src = room.image;
  roomImage.alt = room.name + " at Homat Royalty Hotel";

  // Update hero background image
  detailHero.style.backgroundImage =
    `url("${room.image}")`;

  // Create a WhatsApp message for the selected room
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about the " +
    room.name +
    " at Homat Royalty Hotel. Please provide information about room availability, facilities and reservations."
  );

  const whatsappURL =
    "https://wa.me/2348062888526?text=" + whatsappMessage;

  whatsappButton.href = whatsappURL;
  bottomWhatsappButton.href = whatsappURL;

} else {

  // Show a message if a room was not selected
  document.title = "Room Not Found | Homat Royalty Hotel";

  heroTitle.textContent = "Room Not Found";
  roomName.textContent = "No Room Selected";

  roomDescription.textContent =
    "You have not selected a room. Please return to the rooms page and choose an accommodation option.";

  roomPrice.textContent = "Not selected";

  roomImage.style.display = "none";
  whatsappButton.style.display = "none";
  bottomWhatsappButton.style.display = "none";

}
