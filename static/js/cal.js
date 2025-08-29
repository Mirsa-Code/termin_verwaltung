let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let currentDay = today.getDate();

function previousMonth() {
    currentYear = (currentMonth === 0) ? currentYear -1 : currentYear;
    currentMonth = (currentMonth === 0) ? 11 : currentMonth - 1;
    createCalendarDays(currentMonth, currentYear);
    showCalendar(currentMonth, currentYear);
}

function nextMonth() {
    currentYear = (currentMonth === 11) ? currentYear + 1 : currentYear;
    currentMonth = (currentMonth + 1) % 12;
    createCalendarDays(currentMonth, currentYear);
    showCalendar(currentMonth, currentYear);
}



function showCalendar(month, year) {
    createCalendarDays(currentMonth, currentYear);
    let monthAndYear = document.getElementById("monthAndYear");
    monthAndYear.textContent = `${month + 1} / ${year}`;
    
    // عرض اليوم الحالي
    let currentDayElement = document.getElementById("currentDay");
    currentDayElement.textContent = `Heute ist: ${today.toLocaleDateString()}`;
}

// الدالة التي تنشئ أيام الشهر الحالي بالأيام الصحيحة
function createCalendarDays(currentMonth, currentYear) {
    var daysElement = document.getElementById("days");

    // التأكد من وجود عنصر "days"
    if (!daysElement) {
        console.error("عنصر 'days' غير موجود.");
        return;
    }

    daysElement.innerHTML = ""; // لتفريغ العنصر من الأيام السابقة (إذا وجدت)

    var firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // الحصول على اليوم الأول من الشهر

    // تحديد الفارق بين يوم الاثنين وأول يوم من الشهر
    var startDayIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate(); // عدد أيام الشهر الحالي

    // إضافة الأيام الفارغة في بداية الشهر
    for (var i = 0; i < startDayIndex; i++) {
        var emptyDayElement = document.createElement("div");
        emptyDayElement.classList.add("day");
        daysElement.appendChild(emptyDayElement);
    }

    // إنشاء أيام الشهر الحالي مع أحداث onclick
    for (var i = 1; i <= daysInMonth; i++) {
        var dayElement = document.createElement("bottom");
        dayElement.classList.add("day");
        dayElement.textContent = i;
        dayElement.dataset.day = i; // تعيين قيمة اليوم كـ dataset لسهولة الوصول إليها في المعالج
        dayElement.style.cursor = "pointer"; // تغيير مظهر المؤشر إلى pointer
        
        daysElement.appendChild(dayElement);
        if (currentYear < today.getFullYear() || (currentYear === today.getFullYear() && currentMonth < today.getMonth()) || (currentYear === today.getFullYear() && currentMonth === today.getMonth() && i < today.getDate())) {
            dayElement.style.backgroundColor = "darkgray";
            dayElement.style.cursor = "";
            
        }else {
            dayElement.onclick = handleDayClick;

        }
    }

}
function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    // إضافة صفر إلى اليوم والشهر إذا كانا أقل من 10
    if (day < 10) {
        day = '0' + day;
    }
    if (month < 10) {
        month = '0' + month;
    }

    return   year + '-' + month + '-' + day;
}


function handleDayClick(event) {
    var clickedDay = event.target.dataset.day;

    let select = document.getElementById("select"); 
    select.textContent = `${currentYear}-${currentMonth+1}-${clickedDay}`; // عرض القيمة المحددة لليوم والشهر والسنة

    // تحديث قيمة حقل Terminwunsch في نموذج Django
    var terminwunschField = document.getElementById('id_Terminwunsch'); // استبدال 'id_Terminwunsch' بالمعرف الفعلي لحقل Terminwunsch
    var selectedDate = new Date(currentYear, currentMonth, clickedDay);
    terminwunschField.value = formatDate(selectedDate); // تحديث القيمة لتكون التاريخ المنسق

    // إزالة الكلاس 'selected' من جميع الأيام قبل إضافته إلى اليوم المحدد
    var allDays = document.querySelectorAll(".day");
    allDays.forEach(function(day) {
        day.classList.remove("selected");
    });

    // تغيير لون الخلفية للعنصر المحدد إلى الأخضر
    event.target.classList.add("selected");
}



document.addEventListener('DOMContentLoaded', function() {
    // إعداد التاريخ الافتراضي لحقل Terminwunsch
    var terminwunschField = document.getElementById('id_Terminwunsch'); // استبدال 'id_Terminwunsch' بالمعرف الفعلي لحقل Terminwunsch
    terminwunschField.value = formatDate(new Date()); // تحديث القيمة لتكون التاريخ الحالي
    
});






// استدعاء الدالة لإنشاء أيام الشهر الحالي عند تحميل الصفحة
window.onload = function() {
    showCalendar(currentMonth, currentYear);
};
