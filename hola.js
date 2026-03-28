const cuadrado = document.createElement('div');

    cuadrado.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 200px;
        padding: 15px;
        background-color: #ffffff;
        border: 2px solid #333;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif;
        font-size: 14px;
        color: #333;
        z-index: 999999;
    `;

    cuadrado.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <strong>📌 Mi Script</strong>
            <button id="cerrar-cuadrado" style="
                background: none;
                border: none;
                font-size: 18px;
                cursor: pointer;
                color: #888;
                line-height: 1;
                padding: 0;
            ">✕</button>
        </div>
        ¡Hola! Este cuadrado fue creado con Tampermonkey.
    `;

    document.body.appendChild(cuadrado);

    // Cerrar al hacer clic en el botón
    document.getElementById('cerrar-cuadrado').addEventListener('click', () => {
        cuadrado.remove();
    });


