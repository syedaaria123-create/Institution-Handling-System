
const role =
localStorage.getItem("role");

if (role !== "admin") {

const restrictedPages = [

"employees.html",
"attendance.html",
"payments.html",
"notifications.html",
"tasks.html",
"payment-settings.html"

];

if (
restrictedPages.some(
page =>
window.location.href.includes(page)
)
) {

alert("Access Denied");

window.location.href =
"employee-dashboard.html";

}

}

