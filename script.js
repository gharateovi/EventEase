// ==========================================
// EVENT CARD SELECTION
// ==========================================

const eventCards = document.querySelectorAll(".event-card");

eventCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedEvent = card.getAttribute("data-event");

        // Remove previous selection
        eventCards.forEach(function(item) {
            item.classList.remove("selected");
        });

        // Select clicked card
        card.classList.add("selected");

        // Change event dropdown
        document.getElementById("event").value = selectedEvent;

        // Scroll to booking section
        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==========================================
// CALCULATE TOTAL PRICE
// ==========================================

function calculateTotal() {

    let total = 0;


    // DJ
    if (document.getElementById("dj").checked) {

        total += Number(
            document.getElementById("djPackage").value
        );

    }


    // CATERING
    if (document.getElementById("catering").checked) {

        total += Number(
            document.getElementById("cateringPackage").value
        );

    }


    // DECORATION
    if (document.getElementById("decoration").checked) {

        total += Number(
            document.getElementById("decorationPackage").value
        );

    }


    // PHOTOGRAPHY
    if (document.getElementById("photography").checked) {

        total += Number(
            document.getElementById("photographyPackage").value
        );

    }


    // VENUE
    if (document.getElementById("venue").checked) {

        total += Number(
            document.getElementById("venuePackage").value
        );

    }


    // Show total

    document.getElementById("total").innerText =
        total.toLocaleString("en-IN");

}


// ==========================================
// BOOK EVENT
// ==========================================

function bookEvent() {

    const name =
        document.getElementById("name").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const guests =
        document.getElementById("guests").value.trim();

    const date =
        document.getElementById("date").value;

    const budget =
        document.getElementById("budget").value.trim();

    const event =
        document.getElementById("event").value;


    // ======================================
    // VALIDATE DETAILS
    // ======================================

    if (
        name === "" ||
        mobile === "" ||
        guests === "" ||
        date === "" ||
        budget === ""
    ) {

        alert(
            "Please fill all the event details before booking."
        );

        return;

    }


    // ======================================
    // VALIDATE MOBILE
    // ======================================

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert(
            "Please enter a valid 10-digit mobile number."
        );

        return;

    }


    // ======================================
    // VALIDATE GUESTS
    // ======================================

    if (Number(guests) <= 0) {

        alert(
            "Number of guests must be greater than 0."
        );

        return;

    }


    // ======================================
    // CHECK SERVICES
    // ======================================

    const serviceElements = [

        {
            id: "dj",
            name: "DJ",
            package: "djPackage"
        },

        {
            id: "catering",
            name: "Catering",
            package: "cateringPackage"
        },

        {
            id: "decoration",
            name: "Decoration",
            package: "decorationPackage"
        },

        {
            id: "photography",
            name: "Photography",
            package: "photographyPackage"
        },

        {
            id: "venue",
            name: "Venue",
            package: "venuePackage"
        }

    ];


    let selectedServices = [];

    let total = 0;


    serviceElements.forEach(function(service) {

        const checkbox =
            document.getElementById(service.id);

        const packageBox =
            document.getElementById(service.package);


        if (checkbox.checked) {

            const price =
                Number(packageBox.value);

            const packageName =
                packageBox.options[
                    packageBox.selectedIndex
                ].text;


            selectedServices.push({

                name: service.name,

                package: packageName,

                price: price

            });


            total += price;

        }

    });


    // No service

    if (selectedServices.length === 0) {

        alert(
            "Please select at least one service."
        );

        return;

    }


    // ======================================
    // BUDGET CHECK
    // ======================================

    const budgetAmount = Number(budget);


    if (budgetAmount < total) {

        alert(

            "⚠️ Budget Exceeded!\n\n" +

            "Your Budget: ₹" +
            budgetAmount.toLocaleString("en-IN") +

            "\nTotal Cost: ₹" +
            total.toLocaleString("en-IN")

        );

        return;

    }


    // ======================================
    // CREATE SERVICES TEXT
    // ======================================

    let servicesText = "";


    selectedServices.forEach(function(service) {

        servicesText +=

            "• " +
            service.name +
            " - " +
            service.package +
            "\n";

    });


    // ======================================
    // BOOKING ID
    // ======================================

    const bookingID =
        "EV" +
        Math.floor(
            1000 + Math.random() * 9000
        );


    // ======================================
    // RECEIPT
    // ======================================

    const receipt =

        "🎉 EVENTEASE AI\n" +
        "==============================\n\n" +

        "Booking ID : " +
        bookingID +

        "\nCustomer   : " +
        name +

        "\nMobile     : " +
        mobile +

        "\nEvent      : " +
        event +

        "\nDate       : " +
        date +

        "\nGuests     : " +
        guests +

        "\n\nSERVICES\n" +
        "------------------------------\n" +

        servicesText +

        "------------------------------\n" +

        "Total Cost : ₹" +
        total.toLocaleString("en-IN") +

        "\nBudget     : ₹" +
        budgetAmount.toLocaleString("en-IN") +

        "\n\n✓ Within Budget" +

        "\n✓ Booking Confirmed" +

        "\n\nThank you for choosing EventEase! ❤️";


    alert(receipt);

}