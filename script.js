let currentPage = 1;

const music = document.getElementById("bgMusic");

function showPage(pageNumber) {
  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  const page = document.getElementById("page" + pageNumber);

  if (page) {
    page.classList.add("active");
    currentPage = pageNumber;
    window.scrollTo(0, 0);
  }
}

function nextPage(pageNumber) {
  showPage(pageNumber);
}

function previousPage(pageNumber) {
  showPage(pageNumber);
}

/* Start button */
function startSurprise() {
  // Music start after user's tap
  if (music) {
    music.volume = 0.8;

    music.play().catch((error) => {
      console.log("Music could not start:", error);
    });
  }

  showPage(2);
}

/* Photo click */
function openPhoto(src) {
  window.open(src, "_blank");
}

/* Start first page */
document.addEventListener("DOMContentLoaded", function () {
  showPage(1);
});