const data = {
    "knife": {
        description: "A sharp tool used for cutting food or materials.",
        howItWorks: "The blade applies pressure to separate materials by shearing.",
        svg: `<svg width="400" height="200" viewBox="0 0 400 200">
            <g class="part" data-info="The sharp, metal edge that does the cutting.">
                <rect x="50" y="80" width="150" height="10" fill="silver" />
                <text x="125" y="75" text-anchor="middle" font-size="12">Blade</text>
            </g>
            <g class="part" data-info="The extension of the blade into the handle for strength.">
                <rect x="200" y="75" width="50" height="20" fill="gray" />
                <text x="225" y="70" text-anchor="middle" font-size="12">Tang</text>
            </g>
            <g class="part" data-info="The grip made of wood, plastic, or metal for holding.">
                <rect x="250" y="70" width="80" height="30" fill="brown" />
                <text x="290" y="65" text-anchor="middle" font-size="12">Handle</text>
            </g>
            <g class="part" data-info="The fasteners holding the scales together.">
                <circle cx="270" cy="85" r="3" fill="black" />
                <circle cx="310" cy="85" r="3" fill="black" />
                <text x="290" y="110" text-anchor="middle" font-size="12">Rivets</text>
            </g>
        </svg>`,
        parts: [
            { name: "Blade", info: "The sharp, metal edge that does the cutting." },
            { name: "Tang", info: "The extension of the blade into the handle for strength." },
            { name: "Handle", info: "The grip made of wood, plastic, or metal for holding." },
            { name: "Rivets", info: "The fasteners holding the scales together." }
        ]
    },
    "screw": {
        description: "A fastener with a helical ridge for screwing into materials.",
        howItWorks: "It rotates into a pre-drilled hole to hold parts together securely.",
        tools: ["Screwdriver", "Drill", "Screw gun"],
        fasteners: [
            { component: "Laptop Chassis", type: "M2 Phillips Screw", tool: "#00 Phillips Screwdriver" },
            { component: "Bicycle Pedal", type: "Hex Bolt", tool: "15mm Pedal Wrench" },
            { component: "Door Hinge", type: "Wood Screw", tool: "Pozidriv or Flathead" }
        ]
    },
    "hammer": {
        description: "A tool for driving nails or breaking objects.",
        howItWorks: "The head delivers impact force to the target.",
        parts: [
            { name: "Head", info: "The heavy metal part that strikes." },
            { name: "Handle", info: "The wooden or fiberglass grip." },
            { name: "Claw", info: "The curved end for pulling nails." }
        ]
    },
    "car engine": {
        description: "The power unit of a car that converts fuel into motion.",
        howItWorks: "Fuel combusts in cylinders, creating pistons that turn the crankshaft. The four-stroke cycle: Intake → Compression → Power → Exhaust.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <rect x="150" y="50" width="100" height="200" fill="lightgray" stroke="black" />
            <text x="200" y="40" text-anchor="middle" font-size="14">Cylinder</text>
            <rect x="170" y="100" width="60" height="40" fill="gray" class="piston" />
            <text x="200" y="125" text-anchor="middle" font-size="12">Piston</text>
            <rect x="180" y="200" width="40" height="20" fill="darkgray" />
            <text x="200" y="215" text-anchor="middle" font-size="12">Crankshaft</text>
            <button id="animateBtn" style="position: absolute; top: 10px; left: 10px;">Animate Cycle</button>
        </svg>`,
        animation: true,
        parts: [
            { name: "Piston", info: "Moves up and down in the cylinder to create power." },
            { name: "Crankshaft", info: "Converts linear motion to rotational motion." },
            { name: "Cylinder", info: "The chamber where combustion occurs." }
        ]
    }
};

document.getElementById('searchButton').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (data[query]) {
        displayObject(data[query]);
    } else {
        document.getElementById('results').innerHTML = '<p>Object not found. Try "knife", "screw", "hammer", or "car engine".</p>';
        document.getElementById('diagram').innerHTML = '';
    }
});

document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

function displayObject(obj) {
    let html = `<h2>${obj.description}</h2>
    <p><strong>How it works:</strong> ${obj.howItWorks}</p>`;
    
    if (obj.parts) {
        html += '<h3>Anatomy (click parts for info):</h3><ul>';
        obj.parts.forEach(part => {
            html += `<li><span class="part" data-info="${part.info}">${part.name}</span></li>`;
        });
        html += '</ul>';
    }
    
    if (obj.tools) {
        html += '<h3>Compatible Tools:</h3><ul>';
        obj.tools.forEach(tool => {
            html += `<li>${tool}</li>`;
        });
        html += '</ul>';
    }
    
    if (obj.fasteners) {
        html += '<h3>Tool-Link System:</h3><table><tr><th>Component</th><th>Fastener Type</th><th>Required Tool</th></tr>';
        obj.fasteners.forEach(f => {
            html += `<tr><td>${f.component}</td><td>${f.type}</td><td>${f.tool}</td></tr>`;
        });
        html += '</table>';
    }
    
    document.getElementById('results').innerHTML = html;
    
    // Add click events for parts
    document.querySelectorAll('.part').forEach(span => {
        span.addEventListener('click', () => {
            alert(span.dataset.info);
        });
    });
    
    // Display SVG diagram
    if (obj.svg) {
        document.getElementById('diagram').innerHTML = obj.svg;
        // Add click events for SVG parts
        document.querySelectorAll('#diagram .part').forEach(g => {
            g.addEventListener('click', () => {
                alert(g.dataset.info);
            });
            g.style.cursor = 'pointer';
        });
        if (obj.animation) {
            const animateBtn = document.getElementById('animateBtn');
            if (animateBtn) {
                animateBtn.addEventListener('click', () => {
                    const piston = document.querySelector('.piston');
                    piston.classList.toggle('animate');
                });
            }
        }
    } else {
        document.getElementById('diagram').innerHTML = '';
    }
}

// Three.js demo
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 400 / 400, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(400, 400);
document.getElementById('3d-container').appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 5;

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();