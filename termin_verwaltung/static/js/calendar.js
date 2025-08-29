let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDay = null; // تحديد اليوم، سيتم تحديده عند النقر
let selectedMonth = currentMonth;
let selectedYear = currentYear;
let selectYear = document.getElementById("year");
let selectMonth = document.getElementById("month");
let selecte_current_Day = document.getElementById("dey");

let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

let monthAndYear = document.getElementById("monthAndYear");
showCalendar(currentMonth, currentYear,selecte_current_Day);

function next() {
    currentYear = (currentMonth === 11) ? currentYear + 1 : currentYear;
    currentMonth = (currentMonth + 1) % 12;
let selecte_current_Day = document.getElementById("dey");
    showCalendar(currentMonth, currentYear);
}

function previous() {
    currentYear = (currentMonth === 0) ? currentYear -1 : currentYear;
    currentMonth = (currentMonth === 0) ? 11 : currentMonth - 1;
    showCalendar(currentMonth, currentYear);
}

function jump() {
    currentYear = parseInt(selectYear.value);
    currentMonth = parseInt(selectMonth.value);
    showCalendar(currentMonth, currentYear);
}

function showCalendar(month, year) {
    let firstDay = (new Date(year, month)).getDay();
    let daysInMonth = 32 - new Date(year, month, 32).getDate();

    let tbl = document.getElementById("calendar-body");
    tbl.innerHTML = "";

    monthAndYear.innerHTML = months[month] + " " + year;
    selectYear.value = year;
    selectMonth.value = month;
   

    let date = 1;
    for (let i = 0; i < 6; i++) {
        let row = document.createElement("tr");

        for (let j = 0; j < 7; j++) {
            if (i === 0 && j < firstDay) {
                let cell = document.createElement("td");
                let cellText = document.createTextNode("");
                cell.appendChild(cellText);
                row.appendChild(cell);
            } else if (date > daysInMonth) {
                break;
            } else {
                let cell = document.createElement("td");
                let cellText = document.createTextNode(date);
                if (date <= today.getDate() && year <= today.getFullYear() && month <= today.getMonth()) {
                    cell.style.backgroundColor = "darkgray"; // Set background color to red for today's date
                   
                }
                if (month < today.getMonth() && date > today.getDate() &&  year <= today.getFullYear()  ) {
                    cell.style.backgroundColor = "darkgray";
                }
                if ( year < today.getFullYear()){
                    cell.style.backgroundColor = "darkgray"; // Set background color to red for today's date

                }
                if (date >= selectedDay && year >= selectedYear && month >= selectedMonth) {
                    cell.classList.add("selected-day"); // Add class to highlight selected day
                }
                cell.appendChild(cellText);
                    cell.classList.add('selected-day');
                // Add event listener to the cell to select the day
                cell.addEventListener('click', function() {
                    // Clear previously selected days
                    let selectedCells = document.querySelectorAll('.selected-day');
                    selectedCells.forEach(cell => cell.classList.remove('selected-day'));

                    // Highlight the clicked day
                    cell.classList.add('selected-day');
                    // Update selectedDay variable
                    selectedDay = parseInt(cell.innerText);
                    selectedMonth = month;
                    selectedYear = year;
                });
                row.appendChild(cell);
                date++;
            }
        }

        tbl.appendChild(row);
    }
}

// Populate year select box with options
let yearSelect = document.getElementById("year");

for (let i = currentYear ; i <= currentYear +1 ; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.text = i;
    yearSelect.appendChild(option);
}