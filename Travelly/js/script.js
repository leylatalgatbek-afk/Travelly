const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

const destinationList = document.querySelector("#destination-list");
if (destinationList) {
  const cards = Array.from(
    destinationList.querySelectorAll(".destination-card"),
  );
  const searchInput = document.querySelector("#search-input");
  const countryFilter = document.querySelector("#country-filter");
  const sortFilter = document.querySelector("#sort-filter");
  const resultCount = document.querySelector("#result-count");
  const emptyState = document.querySelector("#empty-state");

  function updateDestinations() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const region = countryFilter.value;
    const sort = sortFilter.value;

    cards.forEach((card) => {
      const nameMatches = card.dataset.name.toLowerCase().includes(searchTerm);
      const regionMatches = region === "all" || card.dataset.region === region;
      card.hidden = !(nameMatches && regionMatches);
    });

    const visibleCards = cards.filter((card) => !card.hidden);
    if (sort === "low")
      visibleCards.sort(
        (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
      );
    if (sort === "high")
      visibleCards.sort(
        (a, b) => Number(b.dataset.price) - Number(a.dataset.price),
      );
    visibleCards.forEach((card) => destinationList.appendChild(card));

    resultCount.textContent = `Showing ${visibleCards.length} of ${cards.length} destinations`;
    emptyState.hidden = visibleCards.length !== 0;
  }

  searchInput.addEventListener("input", updateDestinations);
  countryFilter.addEventListener("change", updateDestinations);
  sortFilter.addEventListener("change", updateDestinations);

  // Save destinations in localStorage
  const savedPlaces = JSON.parse(localStorage.getItem("travellySaved") || "[]");
  function refreshSaveButtons() {
    document.querySelectorAll("[data-save]").forEach((button) => {
      const isSaved = savedPlaces.includes(button.dataset.save);
      button.classList.toggle("saved", isSaved);
      button.textContent = isSaved ? "♥ Saved" : "♡ Save";
    });
  }
  document.querySelectorAll("[data-save]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.save;
      const index = savedPlaces.indexOf(id);
      if (index === -1) savedPlaces.push(id);
      else savedPlaces.splice(index, 1);
      localStorage.setItem("travellySaved", JSON.stringify(savedPlaces));
      refreshSaveButtons();
    });
  });
  refreshSaveButtons();
}

const detailTitle = document.querySelector("#detail-title");
if (detailTitle) {
  const destinations = {
    bali: {
      name: "Bali, Indonesia",
      region: "ASIA · INDONESIA",
      price: "$890",
      days: "7 days",
      season: "Apr – Oct",
      type: "Island escape",
      image: "photo-1537996194471-e657df975ab4",
      description:
        "A tropical island filled with lush landscapes, warm beaches and a peaceful rhythm.",
      story:
        "Spend your days discovering green rice terraces, quiet temples and golden beaches. Bali is a beautiful choice for travellers who want a mix of nature, culture and slow island living.",
    },
    amalfi: {
      name: "Amalfi Coast, Italy",
      region: "EUROPE · ITALY",
      price: "$1,250",
      days: "5 days",
      season: "May – Sep",
      type: "Coastal charm",
      image: "photo-1533587851505-d119e13fa0d7",
      description:
        "A sunlit stretch of colourful villages, coastal views and long lunches by the sea.",
      story:
        "Follow winding coastal roads, discover little cafés and enjoy views over the Mediterranean. The Amalfi Coast is made for relaxed afternoons and memorable scenery.",
    },
    kyoto: {
      name: "Kyoto, Japan",
      region: "ASIA · JAPAN",
      price: "$1,100",
      days: "6 days",
      season: "Mar – May",
      type: "Culture trip",
      image: "photo-1493976040374-85c8e12f0c0e",
      description:
        "A thoughtful blend of traditional streets, gardens, temples and modern city life.",
      story:
        "Explore peaceful gardens, traditional neighbourhoods and local food spots. Kyoto offers a special way to experience Japan's history and everyday culture.",
    },
    marrakech: {
      name: "Marrakech, Morocco",
      region: "AFRICA · MOROCCO",
      price: "$760",
      days: "4 days",
      season: "Mar – May",
      type: "Colourful escape",
      image: "photo-1489749798305-4fea3ae63d43",
      description:
        "A lively city of colourful markets, beautiful architecture and welcoming cafés.",
      story:
        "Wander through lively souks, admire detailed architecture and take a quiet break in a courtyard garden. Marrakech is full of colour, texture and energy.",
    },
    santorini: {
      name: "Santorini, Greece",
      region: "EUROPE · GREECE",
      price: "$1,380",
      days: "5 days",
      season: "May – Oct",
      type: "Island days",
      image: "photo-1533105079780-92b9be482077",
      description:
        "Whitewashed villages, blue sea views and peaceful island afternoons.",
      story:
        "Take in the island's famous views, explore small villages and enjoy the slower pace of the Aegean. Santorini is a lovely setting for a relaxed escape.",
    },
    banff: {
      name: "Banff, Canada",
      region: "AMERICAS · CANADA",
      price: "$1,450",
      days: "6 days",
      season: "Jun – Sep",
      type: "Mountain retreat",
      image: "photo-1503614472-8c93d56cd9b3",
      description:
        "A mountain retreat surrounded by turquoise lakes, forests and dramatic peaks.",
      story:
        "Spend time by beautiful alpine lakes, take scenic walks and enjoy the fresh mountain air. Banff is a dream for nature lovers and outdoor explorers.",
    },
    istanbul: {
      name: "Istanbul, Türkiye",
      region: "EUROPE · TÜRKİYE",
      price: "$680",
      days: "4 days",
      season: "Apr – Jun",
      type: "City discovery",
      image: "photo-1524231757912-21f4fe3a7200",
      description:
        "A fascinating city where historic landmarks meet lively neighbourhoods.",
      story:
        "Discover historic streets, waterfront views, local markets and cafés. Istanbul brings together many layers of culture in one unforgettable city.",
    },
    rio: {
      name: "Rio de Janeiro, Brazil",
      region: "AMERICAS · BRAZIL",
      price: "$990",
      days: "6 days",
      season: "May – Oct",
      type: "City & beach",
      image: "photo-1483729558449-99ef09a8c325",
      description:
        "A vibrant city framed by green mountains, beaches and a lively atmosphere.",
      story:
        "Enjoy the mix of city energy and coastal scenery. Rio is known for its beautiful viewpoints, beach culture and colourful neighbourhoods.",
    },
  };

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "bali";
  const place = destinations[id] || destinations.bali;
  document.title = `${place.name} — Travelly`;
  detailTitle.textContent = place.name;
  document.querySelector("#detail-region").textContent = place.region;
  document.querySelector("#detail-price").textContent = place.price;
  document.querySelector("#detail-days").textContent = place.days;
  document.querySelector("#detail-season").textContent = place.season;
  document.querySelector("#detail-type").textContent = place.type;
  document.querySelector("#detail-description").textContent = place.description;
  document.querySelector("#detail-story").textContent = place.story;
  document.querySelector("#detail-image").src =
    `https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=1500&q=90`;
  document.querySelector("#detail-image").alt = place.name;
  document.querySelector("#book-button").addEventListener("click", () => {
    window.location.href = `booking.html?destination=${encodeURIComponent(place.name)}`;
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const params = new URLSearchParams(window.location.search);
  const requestedDestination = params.get("destination");
  if (requestedDestination)
    contactForm.elements.destination.value = requestedDestination;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formMessage = document.querySelector("#form-message");
    const name = contactForm.elements.name.value.trim();
    formMessage.textContent = `Thanks, ${name}! Your demo message is ready. This portfolio form does not send data to a server.`;
    contactForm.reset();
  });
}

// Booking page: prefill the selected destination and show a demo confirmation.
const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  const params = new URLSearchParams(window.location.search);
  const destination = params.get("destination") || "Not selected";
  const destinationText = document.querySelector("#booking-destination");
  if (destinationText) {
    destinationText.textContent = `You are booking: ${destination}`;
  }

  const dateInput = bookingForm.elements.date;
  if (dateInput) {
    const today = new Date();
    const localToday = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .split("T")[0];
    dateInput.min = localToday;
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = bookingForm.elements.name.value.trim();
    const result = document.querySelector("#booking-result");
    result.textContent = `Thank you, ${name}! Your demo booking request for ${destination} has been recorded on this page. No payment was taken and no reservation was sent.`;
    bookingForm.reset();
    if (destinationText) {
      destinationText.textContent = `You are booking: ${destination}`;
    }
  });
}
