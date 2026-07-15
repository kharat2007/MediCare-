console.log("MedCare+ Loaded Successfully");
document.getElementById("appointmentForm").addEventListener("submit", function (e) {

    e.preventDefault();

    alert("✅ Appointment request submitted successfully!");

    this.reset();

});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const btn = item.querySelector(".faq-question");

    btn.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});