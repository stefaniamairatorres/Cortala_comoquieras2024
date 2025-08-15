<script>
        const cart = [];
        const cartItemsEl = document.getElementById('cart-items');
        const cartCountEl = document.getElementById('cart-count');
        const totalPriceEl = document.getElementById('total-price');
        const checkoutBtn = document.getElementById('checkout-btn');
        const cartEl = document.getElementById('cart');

        // *** CAMBIA ESTE NÚMERO POR EL NÚMERO DE WHATSAPP DEL VENDEDOR (con el código de país y sin símbolos) ***
        const whatsappNumber = '5491100000000'; // Ejemplo para Argentina

        function updateCart() {
            cartItemsEl.innerHTML = '';
            let total = 0;
            if (cart.length === 0) {
                cartItemsEl.innerHTML = '<p>El carrito está vacío.</p>';
                checkoutBtn.style.display = 'none';
            } else {
                cart.forEach(item => {
                    const itemEl = document.createElement('div');
                    itemEl.classList.add('cart-item');
                    itemEl.innerHTML = `
                        <span>${item.nombre}</span>
                        <span>$${item.precio}</span>
                    `;
                    cartItemsEl.appendChild(itemEl);
                    total += item.precio;
                });
                checkoutBtn.style.display = 'block';
            }
            totalPriceEl.textContent = `$${total}`;
            cartCountEl.textContent = cart.length;
        }

        function toggleCart() {
            cartEl.classList.toggle('open');
        }

        document.querySelectorAll('.agregar-carrito-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.producto-card');
                const product = {
                    id: card.dataset.id,
                    nombre: card.dataset.nombre,
                    precio: parseInt(card.dataset.precio)
                };
                cart.push(product);
                updateCart();
                toggleCart();
            });
        });

        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                let message = '¡Hola! Me gustaría hacer un pedido.\n\n';
                message += 'Nombre del cliente:\n';
                message += 'Número de teléfono:\n\n';
                
                message += 'Detalle del pedido:\n';
                let total = 0;
                
                cart.forEach((item, index) => {
                    message += `* ${item.nombre} - $${item.precio}\n`;
                    total += item.precio;
                });
                
                message += `\nTotal: $${total}\n`;
                message += '\n¡Gracias!';

                
                const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

                window.open(whatsappURL, '_blank');
            }
        });

        // Inicializar el carrito
        updateCart();
    </script>