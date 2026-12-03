/* =========================================================
   CUSTOMIZE YOUR JOURNAL CONTENT HERE 💕
   ========================================================= */
const CONFIG = {
  // Login accepts any name. The required password is set in auth.js.

  coupleNames: "You & Me",
  startDate: "2023-12-04",          // Your anniversary date (YYYY-MM-DD)
  coverMessage: "Thank you for every day, every laugh, and every memory we have made together.",
  coverPhoto: "images/cover.jpg",   // Add your picture to the images folder

  // Pre-made journal pages. Add photos to /images and update the file names below.
  // You can also click a photo area on a page to upload an image.
  defaultPages: [
    { title: "The Day We First Met", photo: "images/pic1.jpg",
      text: "I still remember how it all began..." },
    { title: "My Favorite Day", photo: "images/pic2.jpg",
      text: "Write about your favorite memory together here." },
    { title: "To Many More Memories", photo: "images/pic3.jpg",
      text: "There are still so many places to visit, meals to share, and moments to laugh about." }
  ]
};
