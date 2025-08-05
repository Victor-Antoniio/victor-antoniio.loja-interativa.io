// Aguarda o carregamento completo do DOM para garantir que todos os elementos existam.
document.addEventListener('DOMContentLoaded', () => {

    // ------------------- ESTADO DA APLICAÇÃO (FONTE ÚNICA DE VERDADE) -------------------
    const products = [
        {
            id: 1,
            name: 'Smartphone Pro X',
            price: 'R$ 2.499,90',
            description: 'Um smartphone de última geração com câmera tripla, 128GB de armazenamento e tela Super AMOLED.',
            image: 'img/smartphone.png',
            hoverImage: 'img/smartphone.png'
        },
        {
            id: 2,
            name: 'Notebook Ultra Slim LG',
            price: 'R$ 4.799,00',
            description: 'Leve, potente e perfeito para trabalho e estudos. Processador i7, 16GB RAM e SSD de 512GB.',
            image: 'img/notebook-ultra-slim.jpg',
            hoverImage: 'img/notebook-2.jpg'
        },
        {
            id: 3,
            name: 'Fone de Ouvido JBL',
            price: 'R$ 349,90',
            description: 'Cancelamento de ruído ativo, bateria de longa duração e qualidade de som imersiva.',
            image: 'img/fone-ouvido-jbl.jpg',
            hoverImage: 'img/caixa-fone-jbl.jpg'
        }
    ];
    let currentProductIndex = 0;
    let isEmailValid = false;
    let isPasswordValid = false;

    // ------------------- SELETORES DE ELEMENTOS DOM -------------------
    // Produto
    const productSection = document.getElementById('product-section');
    const productImage = document.getElementById('product-image');
    const productTitle = document.getElementById('product-title');
    const productPrice = document.getElementById('product-price');
    const productDescription = document.getElementById('product-description');
    const toggleDetailsBtn = document.getElementById('toggle-details-btn');
    const productDetails = document.getElementById('product-details');

    // Carrinho e Quantidade
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const increaseQtyBtn = document.getElementById('increase-qty');
    const decreaseQtyBtn = document.getElementById('decrease-qty');
    const quantityInput = document.getElementById('quantity');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const cartStatus = document.getElementById('cart-status');

    // Busca
    const searchBox = document.getElementById('search-box');

    // Formulário
    const checkoutForm = document.getElementById('checkout-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordStrength = document.getElementById('password-strength');
    const commentsTextarea = document.getElementById('comments');
    const charCounter = document.getElementById('char-counter');
    const productColorSelect = document.getElementById('product-color');

    // ------------------- FUNÇÕES PRINCIPAIS -------------------

    /**
     * Atualiza a exibição do produto na tela com base no índice fornecido.
     * @param {number} index - O índice do produto no array `products`.
     */
    function updateProductDisplay(index) {
        const product = products[index];
        productTitle.textContent = product.name;
        productPrice.textContent = product.price;
        productDescription.textContent = product.description;
        productImage.src = product.image;
        productImage.alt = `Imagem do ${product.name}`;
        
        // Armazena os URLs nos atributos data-* para o hover
        productImage.dataset.originalSrc = product.image;
        productImage.dataset.hoverSrc = product.hoverImage;

        // Garante que a busca seja re-validada ao trocar de produto
        validateSearch();
    }

    /**
     * Valida o campo de busca e aplica/remove a classe de filtro.
     */
    function validateSearch() {
        const searchTerm = searchBox.value.toLowerCase().trim();
        const currentProductName = products[currentProductIndex].name.toLowerCase();

        if (searchTerm && !currentProductName.includes(searchTerm)) {
            productSection.classList.add('filtered-out');
        } else {
            productSection.classList.remove('filtered-out');
        }
    }

    // ------------------- VINCULAÇÃO DE EVENTOS (EVENT LISTENERS) -------------------

    // --- Eventos de Produto e Carrinho (Atividades 1, 2, 4) ---
    addToCartBtn.addEventListener('click', () => {
        alert(`${quantityInput.value}x "${products[currentProductIndex].name}" adicionado(s) ao carrinho!`);
        cartStatus.textContent = `Carrinho com ${quantityInput.value} item(ns).`;
    });

    toggleDetailsBtn.addEventListener('click', () => {
        productDetails.classList.toggle('hidden');
        toggleDetailsBtn.textContent = productDetails.classList.contains('hidden') ? 'Ver Detalhes' : 'Ocultar Detalhes';
    });

    increaseQtyBtn.addEventListener('click', () => quantityInput.value++);
    decreaseQtyBtn.addEventListener('click', () => {
        if (quantityInput.value > 1) quantityInput.value--;
    });

    clearCartBtn.addEventListener('click', () => {
        if (confirm('Tem certeza que deseja esvaziar o carrinho?')) {
            cartStatus.textContent = 'O carrinho está vazio.';
            quantityInput.value = 1;
            alert('Carrinho esvaziado!');
        }
    });

    // --- Eventos de Mouse (Atividade 2) ---
    productImage.addEventListener('mouseover', () => productImage.src = productImage.dataset.hoverSrc);
    productImage.addEventListener('mouseout', () => productImage.src = productImage.dataset.originalSrc);
    productSection.addEventListener('mouseenter', () => productSection.classList.add('highlight'));
    productSection.addEventListener('mouseleave', () => productSection.classList.remove('highlight'));

    // --- Eventos de Teclado (Atividade 4) ---
    searchBox.addEventListener('keyup', validateSearch);
    
    commentsTextarea.addEventListener('keyup', () => {
        charCounter.textContent = `${commentsTextarea.value.length} / ${commentsTextarea.maxLength}`;
    });

    document.addEventListener('keydown', (event) => {
        if (event.ctrlKey && event.key === 'Enter') {
            event.preventDefault();
            addToCartBtn.click();
        }
        if (event.key === 'ArrowRight') {
            currentProductIndex = (currentProductIndex + 1) % products.length;
            updateProductDisplay(currentProductIndex);
        } else if (event.key === 'ArrowLeft') {
            currentProductIndex = (currentProductIndex - 1 + products.length) % products.length;
            updateProductDisplay(currentProductIndex);
        }
    });

    // --- Eventos de Formulário (Atividade 3) ---
    emailInput.addEventListener('keyup', () => {
        isEmailValid = emailInput.checkValidity();
        emailError.style.display = isEmailValid ? 'none' : 'block';
        emailError.textContent = isEmailValid ? '' : 'Por favor, insira um email válido.';
        emailInput.classList.toggle('invalid', !isEmailValid);
    });

    passwordInput.addEventListener('keyup', () => {
        const pass = passwordInput.value;
        let strength = 0;
        if (pass.length >= 8) strength++;
        if (pass.match(/[a-z]/) && pass.match(/[A-Z]/)) strength++;
        if (pass.match(/[0-9]/)) strength++;
        
        isPasswordValid = (pass.length >= 8);
        passwordStrength.style.display = pass.length > 0 ? 'block' : 'none';

        if (!isPasswordValid) {
            passwordStrength.className = 'weak';
            passwordStrength.textContent = 'Senha deve ter no mínimo 8 caracteres.';
        } else if (strength < 3) {
            passwordStrength.className = 'medium';
            passwordStrength.textContent = 'Senha Média';
        } else {
            passwordStrength.className = 'strong';
            passwordStrength.textContent = 'Senha Forte';
        }
    });

    productColorSelect.addEventListener('change', () => {
        if (productColorSelect.value) {
            alert(`Cor selecionada: ${productColorSelect.value}`);
        }
    });

    checkoutForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (isEmailValid && isPasswordValid) {
            alert('Formulário enviado com sucesso!');
            checkoutForm.reset();
            isEmailValid = isPasswordValid = false;
            passwordStrength.style.display = 'none';
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    });

    // ------------------- INICIALIZAÇÃO DA APLICAÇÃO -------------------
    updateProductDisplay(currentProductIndex);
});