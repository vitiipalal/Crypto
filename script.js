function updatePrice() {
    const trends = document.querySelectorAll('.trend');

    trends.forEach(trend => {
        const random = (Math.random() * 3).toFixed(2);

        if (trend.classList.contains('trendup')) {
            trend.innerText = `+${random}%`;
        } else {
            trend.innerText = `-${random}%`;
        }
    });
}

setInterval(updatePrice, 3000);