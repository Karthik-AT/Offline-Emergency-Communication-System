let map = L.map('map').setView([20.5937, 78.9629], 5);

// LOAD MAP

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '© OpenStreetMap'

}).addTo(map);

// STORE MARKERS

let markers = [];

// LOAD ALERTS

function loadAlerts() {

    fetch("http://localhost:8080/alerts")

    .then(res => res.json())

    .then(data => {

        const table = document.getElementById("tableData");

        table.innerHTML = "";

        // REMOVE OLD MARKERS

        markers.forEach(marker => {
            map.removeLayer(marker);
        });

        markers = [];

        // ANALYTICS

        let pending = 0;
        let resolved = 0;

        data.forEach((alert, index) => {

            // STATUS COUNT

            if(alert.status === "Resolved"){

                resolved++;

            }else{

                pending++;
            }

            // MAP MARKER

            const marker = L.marker([
                alert.latitude,
                alert.longitude
            ])

            .addTo(map)

            .bindPopup(`
                <b>🚨 Emergency Alert</b><br><br>

                <b>Message:</b> ${alert.message}<br>

                <b>Status:</b> ${alert.status}
            `);

            markers.push(marker);

            // STATUS STYLE

            const statusClass =
                alert.status === "Resolved"
                ? "resolved"
                : "pending";

            // TABLE ROW

            const row = `
                <tr>

                    <td>${index + 1}</td>

                    <td>${alert.message}</td>

                    <td class="${statusClass}">
                        ${alert.status}
                    </td>

                    <td>

                        ${
                            alert.image
                            ?
                            `
                            <img 
                                src="${alert.image}"

                                onclick="openImage('${alert.image}')"

                                style="
                                    cursor:pointer;
                                    width:40px;
                                    border-radius:6px;
                                "
                            >
                            `
                            :
                            `No Image`
                        }

                    </td>

                    <td>${alert.latitude}</td>

                    <td>${alert.longitude}</td>

                    <td>

                        ${
                            alert.status !== "Resolved"
                            ?
                            `
                            <button 
                                class="status-btn"
                                onclick="markResolved(${alert.id})">

                                Complete

                            </button>
                            `
                            :
                            ``
                        }

                        <button 
                            class="delete-btn"
                            onclick="deleteAlert(${alert.id})">

                            Delete

                        </button>

                    </td>

                </tr>
            `;

            table.innerHTML += row;

        });

        // UPDATE ANALYTICS

        document.getElementById("totalAlerts")
        .innerText = data.length;

        document.getElementById("pendingAlerts")
        .innerText = pending;

        document.getElementById("resolvedAlerts")
        .innerText = resolved;

    })

    .catch(error => {

        console.error(error);

        alert("Failed to load alerts ❌");

    });
}

// MARK RESOLVED

function markResolved(id){

    fetch(`http://localhost:8080/alerts/${id}`,{

        method:"PUT"

    })

    .then(()=>{

        loadAlerts();

    })

    .catch(error => {

        console.error(error);

    });
}

// DELETE ALERT

function deleteAlert(id){

    fetch(`http://localhost:8080/alerts/${id}`, {

        method:"DELETE"

    })

    .then(() => {

        loadAlerts();

    })

    .catch(error => {

        console.error(error);

    });
}

// IMAGE MODAL

function openImage(imageSrc){

    const modal = document.getElementById("imageModal");

    const modalImage = document.getElementById("modalImage");

    const downloadBtn =
        document.getElementById("downloadBtn");

    modal.style.display = "flex";

    modalImage.src = imageSrc;

    downloadBtn.href = imageSrc;
}

// CLOSE IMAGE

function closeImage(){

    document.getElementById("imageModal")
    .style.display = "none";
}

// ESC KEY CLOSE

document.addEventListener("keydown", function(event){

    if(event.key === "Escape"){

        closeImage();
    }
});

// MAP FULLSCREEN TOGGLE

function toggleMapSize(){

    const mapElement =
        document.getElementById("map");

    mapElement.classList.toggle("full-map");

    // FIX LEAFLET MAP SIZE

    setTimeout(() => {

        map.invalidateSize();

    }, 300);
}

// DARK MODE

function toggleMode(){

    const body = document.getElementById("body");
    body.classList.toggle("light-mode");
    const isLight = body.classList.contains("light-mode");
    localStorage.setItem("darkMode", isLight ? "false" : "true");

}

// INITIAL LOAD

loadAlerts();

// AUTO REFRESH

setInterval(loadAlerts, 5000);