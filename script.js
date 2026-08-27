const invoices = [

    {
        id: "INV001",
        supplier: "ABC Technologies",
        poAmount: 100000,
        goodsReceived: 100000,
        invoiceAmount: 100000,
        status: "Pending"
    },

    {
        id: "INV002",
        supplier: "XYZ Systems",
        poAmount: 80000,
        goodsReceived: 80000,
        invoiceAmount: 100000,
        status: "Pending"
    },

    {
        id: "INV003",
        supplier: "Global Office Supplies",
        poAmount: 150000,
        goodsReceived: 120000,
        invoiceAmount: 150000,
        status: "Pending"
    },

    {
        id: "INV004",
        supplier: "Industrial Solutions",
        poAmount: 200000,
        goodsReceived: 200000,
        invoiceAmount: 200000,
        status: "Approved"
    },

    {
        id: "INV005",
        supplier: "Digital Systems India",
        poAmount: 90000,
        goodsReceived: 90000,
        invoiceAmount: 85000,
        status: "Pending"
    },

    {
        id: "INV006",
        supplier: "Precision Engineering",
        poAmount: 300000,
        goodsReceived: 300000,
        invoiceAmount: 300000,
        status: "Pending"
    }

];



function getMatchStatus(invoice) {

    if (
        invoice.poAmount === invoice.invoiceAmount &&
        invoice.goodsReceived === invoice.invoiceAmount
    ) {

        return "Matched";
    }

    return "Mismatched";
}



function getStatusClass(status) {

    if (status === "Approved") {
        return "approved";
    }

    if (status === "On Hold") {
        return "hold-status";
    }

    return "pending";
}



function renderInvoices() {

    const grid =
        document.getElementById("invoiceGrid");


    const search =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();


    const filter =
        document
        .getElementById("statusFilter")
        .value;


    const filteredInvoices =
        invoices.filter(function (invoice) {

            const matchStatus =
                getMatchStatus(invoice);


            const searchMatch =
                invoice.id
                .toLowerCase()
                .includes(search)

                ||

                invoice.supplier
                .toLowerCase()
                .includes(search);


            const filterMatch =
                filter === "All"

                ||

                matchStatus === filter;


            return searchMatch && filterMatch;
        });


    grid.innerHTML = "";


    if (filteredInvoices.length === 0) {

        grid.innerHTML = `
            <div class="empty-state">

                <h2>
                    No Invoices Found
                </h2>

                <p>
                    Try changing your search or filter.
                </p>

            </div>
        `;

        return;
    }


    filteredInvoices.forEach(function (invoice) {

        const matchStatus =
            getMatchStatus(invoice);


        const matchClass =
            matchStatus === "Matched"
                ? "matched"
                : "mismatched";


        const statusClass =
            getStatusClass(invoice.status);


        grid.innerHTML += `

            <div class="invoice-card">

                <div class="card-top">

                    <span class="invoice-id">

                        ${invoice.id}

                    </span>


                    <span class="match-badge ${matchClass}">

                        ${matchStatus}

                    </span>

                </div>


                <h3>

                    Supplier Invoice

                </h3>


                <p class="supplier">

                    🏢 ${invoice.supplier}

                </p>


                <div class="amount-box">

                    <span>

                        INVOICE AMOUNT

                    </span>

                    <strong>

                        ₹${invoice.invoiceAmount.toLocaleString()}

                    </strong>

                </div>


                <div class="card-footer">

                    <span class="status ${statusClass}">

                        ● ${invoice.status}

                    </span>


                    <button
                        class="review-btn"
                        onclick="viewInvoice('${invoice.id}')"
                    >

                        Review →

                    </button>

                </div>

            </div>

        `;
    });
}



function viewInvoice(id) {

    const invoice =
        invoices.find(function (invoice) {

            return invoice.id === id;

        });


    let recommendation;
    let reason;


    if (
        invoice.poAmount === invoice.invoiceAmount &&
        invoice.goodsReceived === invoice.invoiceAmount
    ) {

        recommendation =
            "APPROVE PAYMENT";

        reason =
            "Purchase Order, Goods Receipt and Invoice Amount match successfully.";

    }

    else if (
        invoice.invoiceAmount > invoice.poAmount
    ) {

        recommendation =
            "HOLD PAYMENT";

        const difference =
            invoice.invoiceAmount -
            invoice.poAmount;

        reason =
            `Invoice amount exceeds the Purchase Order by ₹${difference.toLocaleString()}.`;

    }

    else if (
        invoice.goodsReceived <
        invoice.invoiceAmount
    ) {

        recommendation =
            "REVIEW REQUIRED";

        const difference =
            invoice.invoiceAmount -
            invoice.goodsReceived;

        reason =
            `Goods received value is ₹${difference.toLocaleString()} less than the invoice amount.`;

    }

    else {

        recommendation =
            "REVIEW REQUIRED";

        reason =
            "Invoice contains a value mismatch and requires manual review.";

    }


    document
        .getElementById("invoiceDetails")
        .innerHTML = `

            <div class="match-grid">


                <div class="match-box">

                    <span>
                        PURCHASE ORDER
                    </span>

                    <strong>
                        ₹${invoice.poAmount.toLocaleString()}
                    </strong>

                </div>


                <div class="match-box">

                    <span>
                        GOODS RECEIPT
                    </span>

                    <strong>
                        ₹${invoice.goodsReceived.toLocaleString()}
                    </strong>

                </div>


                <div class="match-box">

                    <span>
                        SUPPLIER INVOICE
                    </span>

                    <strong>
                        ₹${invoice.invoiceAmount.toLocaleString()}
                    </strong>

                </div>


            </div>


            <div class="recommendation">

                <h3>
                    ⚡ Smart Validation Result
                </h3>

                <h2>
                    ${recommendation}
                </h2>

                <p>
                    ${reason}
                </p>

            </div>


            <div class="actions">

                <button
                    class="approve-btn"
                    onclick="approveInvoice('${invoice.id}')"
                >
                    Approve
                </button>


                <button
                    class="hold-btn"
                    onclick="holdInvoice('${invoice.id}')"
                >
                    Hold
                </button>


                <button
                    class="review-action"
                    onclick="reviewInvoice('${invoice.id}')"
                >
                    Manual Review
                </button>

            </div>

        `;


    document
        .getElementById("modal")
        .style.display =
        "block";
}



function approveInvoice(id) {

    const invoice =
        invoices.find(function (invoice) {

            return invoice.id === id;

        });


    if (
        getMatchStatus(invoice) ===
        "Mismatched"
    ) {

        showToast(
            "error",
            "Approval Blocked",
            "Mismatched invoices cannot be approved."
        );

        return;
    }


    invoice.status =
        "Approved";


    closeModal();

    refreshApp();


    showToast(
        "success",
        "Payment Approved",
        `${id} has been approved for payment.`
    );
}



function holdInvoice(id) {

    const invoice =
        invoices.find(function (invoice) {

            return invoice.id === id;

        });


    invoice.status =
        "On Hold";


    closeModal();

    refreshApp();


    showToast(
        "error",
        "Invoice On Hold",
        `${id} has been placed on hold.`
    );
}



function reviewInvoice(id) {

    const invoice =
        invoices.find(function (invoice) {

            return invoice.id === id;

        });


    invoice.status =
        "Manual Review";


    closeModal();

    refreshApp();


    showToast(
        "warning",
        "Manual Review Required",
        `${id} has been sent for manual review.`
    );
}



function closeModal() {

    document
        .getElementById("modal")
        .style.display =
        "none";
}



function updateDashboard() {

    const matched =
        invoices.filter(function (invoice) {

            return getMatchStatus(invoice)
                === "Matched";

        }).length;


    const mismatched =
        invoices.filter(function (invoice) {

            return getMatchStatus(invoice)
                === "Mismatched";

        }).length;


    const pending =
        invoices.filter(function (invoice) {

            return invoice.status ===
                "Pending";

        }).length;


    document
        .getElementById("totalInvoices")
        .innerText =
        invoices.length;


    document
        .getElementById("matchedInvoices")
        .innerText =
        matched;


    document
        .getElementById("mismatchedInvoices")
        .innerText =
        mismatched;


    document
        .getElementById("pendingInvoices")
        .innerText =
        pending;


    document
        .getElementById("heroPending")
        .innerText =
        pending;
}



function showToast(type, title, message) {

    const toast =
        document
        .getElementById("toast");


    const icon =
        document
        .getElementById("toastIcon");


    document
        .getElementById("toastTitle")
        .innerText =
        title;


    document
        .getElementById("toastMessage")
        .innerText =
        message;


    if (type === "success") {

        icon.innerText = "✓";

    }

    else if (type === "error") {

        icon.innerText = "!";

    }

    else {

        icon.innerText = "⚠";
    }


    toast.classList.add("show");


    setTimeout(function () {

        toast.classList.remove("show");

    }, 3000);
}



function refreshApp() {

    renderInvoices();

    updateDashboard();
}



function scrollToInvoices() {

    document
        .getElementById("invoices")
        .scrollIntoView({

            behavior: "smooth"

        });
}



document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        renderInvoices
    );



document
    .getElementById("statusFilter")
    .addEventListener(
        "change",
        renderInvoices
    );



window.onclick =
    function (event) {

        const modal =
            document.getElementById("modal");


        if (event.target === modal) {

            closeModal();

        }

    };



refreshApp();