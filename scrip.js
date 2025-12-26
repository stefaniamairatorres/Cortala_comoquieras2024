const cart = [];
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const cartEl = document.getElementById('cart');

// *** CAMBIA ESTE NÚMERO POR EL NÚMERO DE WHATSAPP DEL VENDEDOR (con el código de país y sin símbolos) ***
const whatsappNumber = '5491130189153';

function updateCart() {
    cartItemsEl.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p>El carrito está vacío.</p>';
        checkoutBtn.style.display = 'none';
    } else {
        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            
            itemEl.innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; width:100%;">
                    <span>${item.nombre} - $${item.precio}</span>
                    <button class="quitar-btn" data-index="${index}">Quitar</button>
                </div>
            `;
            
            cartItemsEl.appendChild(itemEl);
            total += item.precio;
        });

        document.querySelectorAll('.quitar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.index);
                cart.splice(idx, 1);
                updateCart();
            });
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
        
        cart.forEach((item) => { 
            message += `* ${item.nombre} - $${item.precio}\n`;
            total += item.precio;
        });
        
        message += `\nTotal: $${total}\n`;
        message += '\n¡Gracias!';

        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

        window.open(whatsappURL, '_blank');
    }
});

updateCart();


/* --- FUNCIONALIDAD DEL CARRUSEL DE IMÁGENES --- */
document.querySelectorAll('.producto-card').forEach(card => {
    const carrusel = card.querySelector('.carrusel-imagenes');
    if (!carrusel) return; // Si no hay carrusel, salta esta tarjeta

    const imagenes = carrusel.querySelectorAll('.carrusel-img');
    const prevBtn = card.querySelector('.carrusel-btn.prev');
    const nextBtn = card.querySelector('.carrusel-btn.next');
    let currentIndex = 0;

    function updateCarrusel() {
        carrusel.style.transform = `translateX(${-currentIndex * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? imagenes.length - 1 : currentIndex - 1;
        updateCarrusel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === imagenes.length - 1) ? 0 : currentIndex + 1;
        updateCarrusel();
    });
});