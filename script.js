// ================= FORM VALIDATION =================
document.getElementById("reservationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const people = document.getElementById("people").value;

  if (!name || !date || !time || !people) {
    alert("Please fill in all fields!");
  } else {
    alert("Reservation successful!");
    this.reset();
  }
});

// ================= REVIEW SLIDER =================
const reviews = [
  {
    text: "Amazing food and cozy atmosphere!",
    name: "Ayesha"
  },
  {
    text: "Best restaurant in town. Highly recommended!",
    name: "Annie"
  },
  {
    text: "Excellent service and delicious meals!",
    name: "Aania"
  }
];

let currentIndex = 0;

const reviewText = document.getElementById("review-text");
const reviewName = document.getElementById("review-name");

// Function to show review
function showReview(index) {
  reviewText.classList.remove("fade");
  reviewName.classList.remove("fade");

  setTimeout(() => {
    reviewText.innerText = `"${reviews[index].text}"`;
    reviewName.innerText = `– ${reviews[index].name}`;
    reviewText.classList.add("fade");
    reviewName.classList.add("fade");
  }, 200);
}

// Manual Next Button
function nextReview() {
  currentIndex = (currentIndex + 1) % reviews.length;
  showReview(currentIndex);
}

// Auto-slide every 4 seconds
setInterval(() => {
  nextReview();
}, 4000);
