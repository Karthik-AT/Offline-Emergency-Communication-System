function sendAlert() {

    const userMessage = document.getElementById("msg").value;

    const fileInput = document.getElementById("imageInput");

    // EMPTY MESSAGE CHECK

    if (!userMessage) {

        alert("Please enter emergency message 🚨");

        return;
    }

    // BUTTON LOADING

    const button = document.querySelector("button");

    button.innerText = "Sending...";

    button.disabled = true;

    // LOCATION CHECK

    if (!navigator.geolocation) {

        alert("Geolocation not supported ❌");

        resetButton();

        return;
    }

    // GET LOCATION

    navigator.geolocation.getCurrentPosition(

        position => {

            // IF IMAGE EXISTS

            if(fileInput.files[0]){

                const reader = new FileReader();

                reader.onload = function(e){

                    const alertData = {

                        message: userMessage,

                        latitude: position.coords.latitude,

                        longitude: position.coords.longitude,

                        status: "Pending",

                        image: e.target.result

                    };

                    processAlert(alertData);
                };

                reader.readAsDataURL(fileInput.files[0]);

            }else{

                // WITHOUT IMAGE

                const alertData = {

                    message: userMessage,

                    latitude: position.coords.latitude,

                    longitude: position.coords.longitude,

                    status: "Pending",

                    image: ""

                };

                processAlert(alertData);
            }

        },

        error => {

            alert("Location access denied 🚨");

            resetButton();

        },

        {
            enableHighAccuracy: false,
            timeout: 5000,
            maximumAge: 0
        }

    );
}

// PROCESS ALERT

function processAlert(alertData){

    if(navigator.onLine){

        sendToServer(alertData);

    }else{

        saveOffline(alertData);

        alert("No Internet ❌ Alert saved offline");

        resetButton();
    }
}

// SEND TO SERVER

function sendToServer(alertData) {

    fetch("http://localhost:8080/alerts", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(alertData)

    })

    .then(response => response.json())

    .then(data => {

        alert("Emergency Sent Successfully ✅");

        // CLEAR INPUTS

        document.getElementById("msg").value = "";

        document.getElementById("imageInput").value = "";

        resetButton();

    })

    .catch(error => {

        console.error(error);

        saveOffline(alertData);

        alert("Network issue ❌ Alert saved offline");

        resetButton();

    });
}

// SAVE OFFLINE

function saveOffline(alertData) {

    let offlineAlerts = JSON.parse(

        localStorage.getItem("offlineAlerts")

    ) || [];

    offlineAlerts.push(alertData);

    localStorage.setItem(

        "offlineAlerts",

        JSON.stringify(offlineAlerts)

    );
}

// AUTO SEND WHEN INTERNET RETURNS

window.addEventListener("online", () => {

    let offlineAlerts = JSON.parse(

        localStorage.getItem("offlineAlerts")

    ) || [];

    if (offlineAlerts.length > 0) {

        offlineAlerts.forEach(alertData => {

            fetch("http://localhost:8080/alerts", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(alertData)

            });

        });

        localStorage.removeItem("offlineAlerts");

        alert("Offline alerts sent successfully ✅");
    }
});

// RESET BUTTON

function resetButton(){

    const button = document.querySelector("button");

    button.innerText = "Send Emergency";

    button.disabled = false;
}