document.addEventListener('DOMContentLoaded', function() {
    const colorPicker = document.getElementById('colorPicker');
    const colorDisplay = document.getElementById('colorDisplay');
    
    // Elementos de código
    const hexCode = document.getElementById('hexCode');
    const rgbCode = document.getElementById('rgbCode');
    const normalizedCode = document.getElementById('normalizedCode');
    const hslCode = document.getElementById('hslCode');
    const hsvCode = document.getElementById('hsvCode');
    
    // Actualizar todo al cambiar el color
    colorPicker.addEventListener('input', function() {
        const color = this.value;
        updateColorDisplay(color);
    });
    
    // Función para actualizar la visualización del color y los códigos
    function updateColorDisplay(color) {
        // Mostrar el color
        colorDisplay.style.backgroundColor = color;
        
        // Obtener componentes RGB
        const r = parseInt(color.substr(1, 2), 16);
        const g = parseInt(color.substr(3, 2), 16);
        const b = parseInt(color.substr(5, 2), 16);
        
        // Actualizar códigos
        hexCode.textContent = color.toUpperCase();
        rgbCode.textContent = `rgb(${r}, ${g}, ${b})`;
        
        // Código normalizado (0-1)
        const rNorm = (r / 255).toFixed(2);
        const gNorm = (g / 255).toFixed(2);
        const bNorm = (b / 255).toFixed(2);
        normalizedCode.textContent = `(${rNorm}, ${gNorm}, ${bNorm})`;
        
        // Convertir a HSL
        const hsl = rgbToHsl(r, g, b);
        hslCode.textContent = `hsl(${Math.round(hsl[0])}, ${Math.round(hsl[1])}%, ${Math.round(hsl[2])}%)`;
        
        // Convertir a HSV
        const hsv = rgbToHsv(r, g, b);
        hsvCode.textContent = `hsv(${Math.round(hsv[0])}, ${Math.round(hsv[1])}%, ${Math.round(hsv[2])}%)`;
    }
    
    // Función para copiar al portapapeles
    window.copyToClipboard = function(elementId) {
        const element = document.getElementById(elementId);
        const text = element.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            // Mostrar feedback visual
            const btn = element.nextElementSibling;
            const originalText = btn.textContent;
            btn.textContent = '¡Copiado!';
            
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        });
    }
    
    // Conversión de RGB a HSL
    function rgbToHsl(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // achromatic
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }

        return [h * 360, s * 100, l * 100];
    }
    
    // Conversión de RGB a HSV
    function rgbToHsv(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, v = max;
        const d = max - min;
        
        s = max === 0 ? 0 : d / max;
        
        if (max === min) {
            h = 0; // achromatic
        } else {
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        return [h * 360, s * 100, v * 100];
    }
    
    // Inicializar con el color por defecto
    updateColorDisplay(colorPicker.value);
});