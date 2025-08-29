let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

function previousMonth() {
    currentMonth = (currentMonth === 0) ? 11 : currentMonth - 1;
    currentYear = (currentMonth === 11 && currentMonth === 0) ? currentYear - 1 : currentYear;
    showCalendar(currentMonth, currentYear);
}

function nextMonth() {
    currentMonth = (currentMonth === 11) ? 0 : currentMonth + 1;
    currentYear = (currentMonth === 0 && currentMonth === 11) ? currentYear + 1 : currentYear;
    showCalendar(currentMonth, currentYear);
}


function handleDayClick(event) {
    var clickedDay = event.target.dataset.day; // الحصول على قيمة اليوم المنقولة من dataset
    console.log("تم النقر على اليوم: " + clickedDay);
}
function showCalendar(month, year) {
    let monthAndYear = document.getElementById("monthAndYear");
    monthAndYear.textContent = `${month + 1} / ${year}`;
    createCalendarDays(month, year);
}


// الدالة التي تنشئ أيام الشهر الحالي بالأيام الصحيحة
function createCalendarDays() {
    var daysElement = document.getElementById("days");

    // التأكد من وجود عنصر "days"
    if (!daysElement) {
        console.error("عنصر 'days' غير موجود.");
        return;
    }

    daysElement.innerHTML = ""; // لتفريغ العنصر من الأيام السابقة (إذا وجدت)

    var currentDate = new Date(); // الحصول على التاريخ الحالي
    var firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // الحصول على اليوم الأول من الشهر

    // تحديد الفارق بين يوم الاثنين وأول يوم من الشهر
    var startDayIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    var daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate(); // عدد أيام الشهر الحالي

    // إضافة الأيام الفارغة في بداية الشهر
    for (var i = 0; i < startDayIndex; i++) {
        var emptyDayElement = document.createElement("div");
        emptyDayElement.classList.add("day");
        daysElement.appendChild(emptyDayElement);
    }

    // إنشاء أيام الشهر الحالي مع أحداث onclick
    for (var i = 1; i <= daysInMonth; i++) {
        var dayElement = document.createElement("div");
        dayElement.classList.add("day");
        dayElement.textContent = i;
        dayElement.dataset.day = i; // تعيين قيمة اليوم كـ dataset لسهولة الوصول إليها في المعالج
        dayElement.addEventListener('click', handleDayClick); // إضافة معالج حدث click لكل يوم
        daysElement.appendChild(dayElement);
    }
}

// معالج حدث click للأيام
function handleDayClick(event) {
    var clickedDay = event.target.dataset.day; // الحصول على قيمة اليوم المنقولة من dataset
    console.log("تم النقر على اليوم: " + clickedDay);
}
function handleDayClick(event) {
    var clickedDay = event.target.dataset.day; // الحصول على قيمة اليوم المنقولة من dataset
    console.log("تم النقر على اليوم: " + clickedDay);
}

function showCalendar(month, year) {
    createCalendarDays();
    let monthAndYear = document.getElementById("monthAndYear");
    monthAndYear.textContent = `${month + 1} / ${year}`;
    
    
    // Display current day
    let currentDay = today.getDate();
    let currentDayElement = document.getElementById("currentDay");
    currentDayElement.textContent = `Today is: ${currentDay}`;
}
// استدعاء الدالة لإنشاء أيام الشهر الحالي عند تحميل الصفحة
window.onload = function() {
    
    showCalendar(currentMonth, currentYear);
};