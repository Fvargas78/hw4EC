
// Square Pattern Generator

function process() {

    let number = Number(document.getElementById("num").value);
    let output = document.getElementById("output");

    // Validate user input

    if (!Number.isInteger(number) || number < 2 || number > 10) {
        output.textContent = "Please enter a whole number between 2 and 10.";
        return;
    }

    // Generate the square

    let table = "<table id='square'>";

    for (let row = 0; row < number; row++) {

        table += "<tr>";

        for (let column = 0; column < number; column++) {

            if (row === 0 || row === number - 1 ||
                column === 0 || column === number - 1) {

                table += "<td>*</td>";

            } else {

                table += "<td></td>";

            }
        }

        table += "</tr>";
    }

    table += "</table>";

    output.innerHTML = table;
}
