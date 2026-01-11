// 1. Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 2. Simple Tool Logic (Example: Meditation Timer)
// You will add specific JS for your 20 pages here
console.log("Green Bird ready for flight!");
// breathe function
function startBreathing() {
    const circle = document.getElementById('circle');
    const text = document.getElementById('breathe-text');
    
    setInterval(() => {
        text.innerText = "Breathe In...";
        circle.classList.add('expand');
        
        setTimeout(() => {
            text.innerText = "Breathe Out...";
            circle.classList.remove('expand');
        }, 4000); // 4 seconds in, 4 seconds out
    }, 8000);
}