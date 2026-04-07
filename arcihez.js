let selectedMap = 'Bermuda';

document.addEventListener('DOMContentLoaded', function() {
    // Map selection
    document.querySelectorAll('.map-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectedMap = this.dataset.map;
            
            // Update active class
            document.querySelectorAll('.map-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Room order buttons
    document.querySelectorAll('.order-btn:not(.tournament-btn)').forEach(btn => {
        btn.addEventListener('click', function() {
            const rank = this.dataset.rank;
            const price = this.dataset.price;
            orderRoom(rank, price);
        });
    });

    // Tournament button
    const tournamentBtn = document.querySelector('.tournament-btn');
    if (tournamentBtn