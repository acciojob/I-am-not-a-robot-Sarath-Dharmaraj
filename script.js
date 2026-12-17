const container = document.getElementById("image-container");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");
const para = document.getElementById("para");

// 1. Build 5 unique images + 1 random duplicate, then shuffle
const baseClasses = ["img1", "img2", "img3", "img4", "img5"];
const duplicate = baseClasses[Math.floor(Math.random() * baseClasses.length)];
const imagesOrder = [...baseClasses, duplicate];

for (let i = imagesOrder.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [imagesOrder[i], imagesOrder[j]] = [imagesOrder[j], imagesOrder[i]];
}

// 2. Render images
let selectedImages = [];

imagesOrder.forEach((imgClass) => {
  const img = document.createElement("img");
  img.className = imgClass;
  img.dataset.img = imgClass;

  img.addEventListener("click", () => {
    // Ignore clicking the same image twice
    if (selectedImages.includes(img)) return;

    img.classList.add("selected");
    selectedImages.push(img);

    resetBtn.style.visibility = "visible";

    // Only show Verify when exactly 2 images are selected
    if (selectedImages.length === 2) {
      verifyBtn.style.visibility = "visible";
    } else {
      verifyBtn.style.visibility = "hidden";
    }
  });

  container.appendChild(img);
});

// 3. Reset state
resetBtn.addEventListener("click", () => {
  selectedImages.forEach((img) => img.classList.remove("selected"));
  selectedImages = [];
  resetBtn.style.visibility = "hidden";
  verifyBtn.style.visibility = "hidden";
  para.textContent = "";
});

// 4. Verify selection
verifyBtn.addEventListener("click", () => {
  verifyBtn.style.visibility = "hidden";

  if (selectedImages[0].dataset.img === selectedImages[1].dataset.img) {
    para.textContent = "You are a human. Congratulations!";
  } else {
    para.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
  }
	resetBtn.style.visibility = "hidden";
	selectedImages.forEach((img) => img.classList.remove("selected"));
	selectedImages = []
});