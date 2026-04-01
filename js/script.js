class BOGOProduct {
    constructor() {
        this.selectedUnits = 2;
        this.selectedSize = 'standard';
        this.selectedColor = 'black';
        this.pricing = {
            1: { price: 10.00, discount: '10% off' },
            2: { price: 18.00, discount: '20% off' },
            3: { price: 24.00, discount: '30% off' }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateTotal();
        this.initializeDropdowns();
    }
    
    bindEvents() {
        // Tier selection using radio buttons
        document.querySelectorAll('input[name="pricing"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.selectTier(e.target.value);
            });
        });
        
        // Also allow clicking on the entire tier
        document.querySelectorAll('.tier').forEach(tier => {
            tier.addEventListener('click', (e) => {
                // Don't trigger if clicking on dropdowns
                if (!e.target.closest('select')) {
                    const radio = tier.querySelector('input[type="radio"]');
                    radio.checked = true;
                    this.selectTier(radio.value);
                }
            });
        });
        
        // Dropdown changes
        document.querySelectorAll('.size-dropdown, .color-dropdown').forEach(dropdown => {
            dropdown.addEventListener('change', (e) => {
                this.handleDropdownChange(e.target);
            });
        });
        
        // Add to cart
        document.getElementById('addToCart').addEventListener('click', () => {
            this.addToCart();
        });
    }
    
    initializeDropdowns() {
        // Set initial values for active tier dropdowns
        const activeTier = document.querySelector('.tier.active');
        if (activeTier) {
            const sizeDropdown = activeTier.querySelector('.size-dropdown');
            const colorDropdown = activeTier.querySelector('.color-dropdown');
            
            if (sizeDropdown) sizeDropdown.value = this.selectedSize;
            if (colorDropdown) colorDropdown.value = this.selectedColor;
        }
    }
    
    selectTier(units) {
        // Remove active class from all tiers
        document.querySelectorAll('.tier').forEach(t => {
            t.classList.remove('active');
        });
        
        // Add active class to selected tier
        const selectedTier = document.querySelector(`.tier[data-units="${units}"]`);
        if (selectedTier) {
            selectedTier.classList.add('active');
        }
        
        // Update selected units
        this.selectedUnits = parseInt(units);
        
        // Update total price
        this.updateTotal();
    }
    
    handleDropdownChange(dropdown) {
        const tier = dropdown.closest('.tier');
        const sizeDropdown = tier.querySelector('.size-dropdown');
        const colorDropdown = tier.querySelector('.color-dropdown');
        
        if (dropdown.classList.contains('size-dropdown')) {
            this.selectedSize = dropdown.value;
        } else if (dropdown.classList.contains('color-dropdown')) {
            this.selectedColor = dropdown.value;
        }
        
        console.log('Selection updated:', {
            units: this.selectedUnits,
            size: this.selectedSize,
            color: this.selectedColor
        });
    }
    
    updateTotal() {
        const totalPrice = this.pricing[this.selectedUnits].price;
        const totalElement = document.querySelector('.total-price');
        
        if (totalElement) {
            totalElement.textContent = `$${totalPrice.toFixed(2)} USD`;
        }
    }
    
    addToCart() {
        const cartItem = {
            units: this.selectedUnits,
            size: this.selectedSize,
            color: this.selectedColor,
            price: this.pricing[this.selectedUnits].price,
            total: this.pricing[this.selectedUnits].price
        };
        
        // Here you would typically send this data to your cart system
        console.log('Added to cart:', cartItem);
        
        // Show success message
        this.showSuccessMessage();
    }
    
    showSuccessMessage() {
        const button = document.getElementById('addToCart');
        const originalText = button.querySelector('span').textContent;
        
        // Change button text temporarily
        button.querySelector('span').textContent = 'Added to Cart!';
        button.style.backgroundColor = '#27ae60';
        
        // Reset button after 2 seconds
        setTimeout(() => {
            button.querySelector('span').textContent = originalText;
            button.style.backgroundColor = '#e74c3c';
        }, 2000);
    }
}

// Initialize the product when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BOGOProduct();
});