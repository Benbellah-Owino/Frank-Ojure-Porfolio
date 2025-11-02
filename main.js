var footerDate = document.getElementById("footer_date");
var date = new Date();
if (footerDate != null) {
    footerDate.textContent = date.getFullYear().toString();
}
function calculate_age() {
    var year = date.getFullYear();
    var age = year - 2002;
    if (ageElement != null) {
        ageElement.textContent = age.toString();
    }
}