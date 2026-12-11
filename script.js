
const images = [
    { src: "https://picsum.photos/id/10/600/400", category: "nature" },
    { src: "https://picsum.photos/id/15/600/400", category: "nature" },
    { src: "https://picsum.photos/id/237/600/400", category: "animals" },
    { src: "https://picsum.photos/id/169/600/400", category: "animals" },
    { src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600", category: "city" },
    { src: "https://picsum.photos/id/1031/600/400", category: "city" }
];

let currentImages = images;
let currentIndex = 0;

const gallery = document.getElementById("gallery");

function displayImages() {
    gallery.innerHTML = "";

    currentImages.forEach((image, index) => {
        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.category + " picture";

        img.onclick = () => openLightbox(index);

        gallery.appendChild(img);
    });
}

function filterImages(category) {
    if (category === "all") {
        currentImages = images;
    } else {
        currentImages = images.filter(
            image => image.category === category
        );
    }

    displayImages();
}

function openLightbox(index) {
    currentIndex = index;

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightboxImage").src =
        currentImages[currentIndex].src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex =
        (currentIndex + direction + currentImages.length)
        % currentImages.length;

    document.getElementById("lightboxImage").src =
        currentImages[currentIndex].src;
}

displayImages();
