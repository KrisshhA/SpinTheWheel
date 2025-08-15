const input = document.getElementById('nameInput');
const processButton = document.getElementById('processButton');
const wheel = document.getElementById('wheel');
const centerX = 100;
const centerY = 100;
const radius = 100;
const colours = ["#009925", "#eeb211", "#d50f25", "#3369e8"];
let num_colour = 0;

processButton.addEventListener('click', () => {
    console.log("Processing names...");
    wheel.innerHTML = ""; // Clear previous sectors
    let names = input.value;
    names = names.split(/\r?\n/).map(name => name.trim()).filter(name => name !==""); // removing spaces and empty names
    let nameCount = names.length;
    console.log("N: ", nameCount);
    let startAngle = 0;
    let endAngle = 360/nameCount * (Math.PI / 180);
    for(let i=0; i< nameCount; i++) {
        let newSector = document.createElementNS("http://www.w3.org/2000/svg", "path");
        let startX = centerX + radius * Math.cos(startAngle);
        let startY = centerY + radius * Math.sin(startAngle);
        let endX = centerX + radius * Math.cos(endAngle);
        let endY = centerY + radius * Math.sin(endAngle);

        
        let label = addLabel(startAngle, endAngle, names[i])

        startAngle = endAngle;
        endAngle += 360/nameCount * (Math.PI / 180);

        newSector.setAttribute("d", `M${centerX},${centerX} L${startX},${startY} A${radius},${radius} 0 0, 1 ${endX}, ${endY} Z`);
        newSector.setAttribute("fill", nextColour());
        // newSector.setAttribute("stroke", "white");
        // newSector.setAttribute("stroke-width", "2");
        wheel.appendChild(newSector);
        wheel.appendChild(label);
    }


// <path d="M100,100 L100,0 A100,100 0 0,1 186.603,50 Z"

// M centerX,centerY
// L startX,startY
// A radius,radius 0 0,1 endX,endY 

// startAngleInRadians = previous sector's end angle in radians (starting from 0)
// endAngleInRadians = startAngleInRadians + 360/numberOfSectors in radians
// startX = centerX + radius * cos(startAngleInRadians)
// startY = centerY + radius * sin(startAngleInRadians)
// endX   = centerX + radius * cos(endAngleInRadians)
// endY   = centerY + radius * sin(endAngleInRadians) 


});

function addLabel(startAngle, endAngle, labelText) {
    let midAngle = (startAngle + endAngle) / 2;
    labelRadius = radius * 0.6;

    let labelX = centerX + labelRadius * Math.cos(midAngle);
    let labelY = centerY + labelRadius * Math.sin(midAngle);

    const svgNS = "http://www.w3.org/2000/svg";
    const t = document.createElementNS(svgNS, "text");
    t.setAttribute("x", labelX);
    t.setAttribute("y", labelY);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("dominant-baseline", "middle"); // centers vertically
    t.setAttribute("fill", "#fff");                 // or any color
    t.setAttribute("font-size", "14");              // adjust as needed
    t.textContent = labelText;

    return t;
}

function nextColour() {
    if(num_colour < colours.length) {
        return colours[num_colour++];
        
    }

    num_colour = 0;
    return colours[num_colour++];
}
