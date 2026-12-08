(function () {
  const API_BASE_URL = "http://localhost:5000/api";

  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryStatus = document.getElementById("enquiryStatus");

  if (!enquiryForm || !enquiryStatus) return;

  const submitButton = enquiryForm.querySelector('button[type="submit"]');
  const setStatus = (message, isError = false) => {
    enquiryStatus.textContent = message;
    enquiryStatus.style.color = isError ? "#ffb4b4" : "#b7f7c4";
  };

  enquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
      name: document.getElementById("enquiryName").value.trim(),
      email: document.getElementById("enquiryEmail").value.trim().toLowerCase(),
      message: document.getElementById("enquiryMessage").value.trim(),
    };

    setStatus("Sending...");
    if (submitButton) submitButton.disabled = true;

    try {
      const response = await fetch(`${API_BASE_URL}/enquiries/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get("content-type") || "";
      const result = contentType.includes("application/json")
        ? await response.json()
        : {};

      if (!response.ok) {
        throw new Error(result.message || "Failed to send enquiry");
      }

      setStatus(result.message || "Message sent successfully!");
      enquiryForm.reset();
    } catch (error) {
      setStatus(error.message || "Could not connect to backend.", true);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
})();
