function displayColor() {
    let aColor = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
    let aO = ["th", "st", "nd", "rd"];
    var sSuffix = "";
    var sOutput = "";

    for (var i = 0; i < aColor.length; i++) {
        if (i + 1 == 1) {
            sSuffix = aO[1];
        } else if (i + 1 == 2) {
            sSuffix = aO[2];
        } else if (i + 1 == 3) {
            sSuffix = aO[3];
        } else {
            sSuffix = aO[0];
        }
        sOutput = (i + 1) + sSuffix + " choice is " + aColor[i] + ".";
        console.log(sOutput);
        sOutput = "";
    }
}

displayColor();