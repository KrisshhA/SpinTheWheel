const input = document.getElementById('nameInput');
const processButton = document.getElementById('processButton');
const wheel = document.getElementById('wheel');
const spin = document.getElementById('spin');
const svgNS = "http://www.w3.org/2000/svg";
const centerX = 100;
const centerY = 100;
const radius = 100;
const colours = ["#009925", "#eeb211", "#d50f25", "#3369e8"];

const pickerAngle = 0;
let num_colour = 0;
let current = 0;
let nameCount = 0;
let selectedSector = new Array(2);
let prev_random = 0;
let prev_SelectedSectorN = 0;

const group = document.createElementNS(svgNS, "g");
group.setAttribute("id", "wheelInner");

processButton.addEventListener('click', () => {
    console.log("Processing names...");
    wheel.innerHTML = ""; // Clear previous sectors
    let names = input.value;
    names = names.split(/\r?\n/).map(name => name.trim()).filter(name => name !==""); // removing spaces and empty names
    nameCount = names.length;
    console.log("N: ", nameCount);
    let startAngle = 0;
    let endAngle = 360/nameCount * (Math.PI / 180);
    for(let i=0; i< nameCount; i++) {
        let newSector = document.createElementNS(svgNS, "path");
        let startX = centerX + radius * Math.cos(startAngle);
        let startY = centerY + radius * Math.sin(startAngle);
        let endX = centerX + radius * Math.cos(endAngle);
        let endY = centerY + radius * Math.sin(endAngle);

        
        let label = addLabel(startAngle, endAngle, names[i])

        startAngle = endAngle;
        endAngle += 360/nameCount * (Math.PI / 180);

        newSector.setAttribute("d", `M${centerX},${centerX} L${startX},${startY} A${radius},${radius} 0 0, 1 ${endX}, ${endY} Z`);
        newSector.setAttribute("fill", nextColour());
        let sectorGroup = document.createElementNS(svgNS,'g');
        sectorGroup.appendChild(newSector);
        sectorGroup.appendChild(label);


        //group.appendChild(newSector);

        group.appendChild(sectorGroup);

        
    }
    wheel.appendChild(group);

});

spin.addEventListener('click', () => {

    let random = spinWheel();
    selectSector(random);

});

function selectSector(random) {
    let sectorRangeAngle = 360/nameCount;
    //console.log("Sector range angle: ", sectorRangeAngle);
    sectorAngleTotal = prev_random + random;
    
    if(sectorAngleTotal >= 360) {
        sectorAngleTotal = sectorAngleTotal - 360;
    }
    console.log("Sector angle total: ", 360-sectorAngleTotal);

    let selectSector = new Array(2);
    let selectedSectorN = Math.ceil(sectorAngleTotal / sectorRangeAngle)
    console.log("Selected sector N: ", selectedSectorN);
    let childGroup = group.querySelectorAll("g");
    let colour = childGroup[selectedSectorN-1].querySelector("path").getAttribute("fill");
    let label = childGroup[selectedSectorN-1].querySelector("text");

    selectSector[0] = label.textContent;
    selectSector[1] = colour;
    console.log(selectedSectorN);
    console.log(`Selected sector: ${selectSector[0]}`);
    console.log(`Selected colour: ${selectSector[1]}`);
    
    prev_random = sectorAngleTotal;
    //prev_SelectedSectorN = selectedSectorN;
}

function spinWheel() {
    const spins = 5;
    let random = Math.floor(Math.random() * 360);
    console.log(360-random);
    
    const target = current + spins * 360 + random;

    wheelInner.style.transition = 'transform 4s ease-out';
    wheelInner.style.transform  = `rotate(${target}deg)`;

    wheelInner.addEventListener('transitionend', function done() {
      wheelInner.removeEventListener('transitionend', done);
      current = target % 360;
      wheelInner.style.transition = 'none';
      wheelInner.style.transform  = `rotate(${current}deg)`;
    });

    return 360-random;
}

function addLabel(startAngle, endAngle, labelText) {
    let midAngle = (startAngle + endAngle) / 2;
    labelRadius = radius * 0.6;

    let labelX = centerX + labelRadius * Math.cos(midAngle);
    let labelY = centerY + labelRadius * Math.sin(midAngle);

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
