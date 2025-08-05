function placeOrderOnWhatsApp() {
    const phoneNumber = "917036638497";
    const form = document.getElementById("menuForm");
    const items = form.querySelectorAll(".item");
    let orderMessage = "*United Cravings Order 🧾*\n\n";
    let orderList = [];
    let total = 0;

    items.forEach(item => {
      const checkbox = item.querySelector('input[type="checkbox"]');
      const qtyInput = item.querySelector('input[type="number"]');
      if (checkbox.checked) {
        const [itemName, pricestr] = checkbox.value.split("|");
        const quantity = parseInt(qtyInput.value) || 1;
        const price = parseInt(priceStr);
        const itemTotal = price * quantity;

        orderList.push(`${itemName} x ${quantity} = ₹${itemTotal}`);
        total += itemTotal;
      }
    });

    if (orderList.length === 0) {
      alert("Please select at least one item to order.");
      return;
    }
    const message = `Hello United Cravings! I'd like to place the following order:\n\n${orderList.join("\n")}\n\nTotal: ₹${total}\n\nPlease confirm availability.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/917036638497?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  }
