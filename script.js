function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Simple product data for dynamic loading
const products = [
    {
        id: 1,
        name: "Royal Blue Banarasi",
        price: "₹4,500",
        image: "images/prod_blue_banarasi.png",
        category: "Banarasi",
        description: "Exquisite Royal Blue Banarasi saree with heavy gold zari work. Perfect for weddings and grand occasions.",
        fabric: "Banarasi Silk",
        work: "Gold Zari"
    },
    {
        id: 2,
        name: "Red Kanjivaram Silk",
        price: "₹6,200",
        image: "images/prod_red_silk.png",
        category: "Kanjivaram",
        description: "Classic Red Kanjivaram silk saree featuring traditional temple borders and rich pallu.",
        fabric: "Kanjivaram Silk",
        work: "Woven"
    },
    {
        id: 3,
        name: "Floral Chiffon",
        price: "₹1,800",
        image: "images/prod_floral.png",
        category: "Chiffon",
        description: "Lightweight and breezy floral chiffon saree, ideal for casual gatherings and daily wear.",
        fabric: "Chiffon",
        work: "Printed"
    },
    {
        id: 4,
        name: "Designer Party Wear",
        price: "₹3,500",
        image: "images/prod_party_seq.png",
        category: "Party Wear",
        description: "Stylish party wear saree with sequin embellishments and modern drape.",
        fabric: "Georgette",
        work: "Sequins & Stone"
    },
    {
        id: 5,
        name: "Pure Cotton Handloom",
        price: "₹1,200",
        image: "images/prod_cotton.jpg",
        category: "Cotton",
        description: "Breathable pure cotton handloom saree, comfortable for summer and office wear. Features earthy tones.",
        fabric: "Cotton",
        work: "Handloom"
    },
    {
        id: 6,
        name: "Golden Bridal Special",
        price: "₹8,500",
        image: "images/prod_bridal.png",
        category: "Banarasi",
        description: "A stunning golden bridal saree with intricate detailing, perfect for the special day.",
        fabric: "Silk Blend",
        work: "Embroidered"
    },
    {
        id: 7,
        name: "Festive Yellow Silk",
        price: "₹5,500",
        image: "images/prod_yellow.png",
        category: "Silk",
        description: "Bright yellow saree with vibrant borders, excellent for Haldi and festive ceremonies.",
        fabric: "Art Silk",
        work: "Woven Border"
    },
    {
        id: 8,
        name: "Emerald Green Classic",
        price: "₹4,200",
        image: "images/prod_green.png",
        category: "Kanjivaram",
        description: "Deep green saree that radiates elegance and tradition.",
        fabric: "Soft Silk",
        work: "Zari Butta"
    }
];

// Product Detail Page Logic
if (window.location.pathname.includes('product.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products.find(p => p.id == productId);

    if (product) {
        document.getElementById('product-img').src = product.image;
        document.getElementById('product-name').innerText = product.name;
        document.getElementById('product-price').innerText = product.price;
        document.getElementById('product-desc').innerText = product.description;
        document.getElementById('product-fabric').innerText = product.fabric;
        document.getElementById('product-work').innerText = product.work;
        document.getElementById('product-category').innerText = product.category;

        const whatsappMsg = `Hello AK Creation, I am interested in ${product.name} priced at ${product.price}.`;
        document.getElementById('whatsapp-order-btn').href = `https://wa.me/919755107761?text=${encodeURIComponent(whatsappMsg)}`;
    }
}

// Hero Slider Logic
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const slideInterval = 4000; // Change every 4 seconds

    setInterval(() => {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');

        // Calculate next slide index
        currentSlide = (currentSlide + 1) % slides.length;

        // Add active class to next slide
        slides[currentSlide].classList.add('active');
    }, slideInterval);
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
});
