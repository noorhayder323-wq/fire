// الوصول إلى عنصر النموذج وعنصر رسالة الحالة من صفحة HTML باستخدام الـ ID
const form = document.getElementById('contactForm');
const statusMessage = document.getElementById('formMessage');

// التحقق من وجود النموذج في الصفحة الحالية قبل إضافة الحدث
document.getElementById('contactForm').addEventListener('submit', function(event) {
    // الاستماع لحدث إرسال النموذج (submit)
    event.preventDefault();

    const form = this;
    const statusMessage = document.getElementById('formMessage');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;

    if (!name || !email || !subject || !message || !phone || !date) {
        statusMessage.textContent = 'يرجى ملء جميع الحقول المطلوبة';
        statusMessage.style.color = 'red';
    } else {
        const bookingNo = generateBookingNumber();

        document.getElementById('booking-number').textContent = bookingNo;

        statusMessage.textContent =
            'تم الحجز بنجاح يا ' + name +
            ' رقم حجزك هو: ' + bookingNo;

        statusMessage.style.color = 'green';
        form.reset();
    }
});