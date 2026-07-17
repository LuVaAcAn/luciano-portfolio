# Luciano V. Achin Angeles — Personal Portfolio
Un portafolio web personal minimalista, fluido y directo, diseñado para mostrar mi trayectoria profesional y creativa.
[**Visita el portafolio en vivo aquí**](https://LuVaAcAn.github.io/luciano-portfolio)

## Stack Tecnológico
El proyecto está construido desde cero sin frameworks pesados para garantizar tiempos de carga mínimos y control total del DOM:
*   **HTML5:** Estructura semántica.
*   **CSS3:** Flexbox, CSS Grid (Bento layout), variables nativas y animaciones personalizadas (efecto *wiggle*, layout dinámico `100vh`).
*   **Vanilla JavaScript:** Intersection Observers para animaciones al hacer scroll/cargar, manejo del portapapeles y control de tooltips (toasts).
*   **Font Awesome (v6):** Iconografía vectorizada escalable.

## Características Destacadas
*   **Zero-Scroll Desktop:** El diseño calcula dinámicamente el espacio en pantallas de escritorio mediante `flex-grow` para ajustarse perfectamente al 100% del alto de la ventana (`100vh`), eliminando la necesidad de hacer scroll.
*   **Responsive Real:** En dispositivos móviles, la cuadrícula se rompe elegantemente a una sola columna y habilita el scroll natural para evitar comprimir el contenido.
*   **Motion Safe:** Soporte integrado para `prefers-reduced-motion`, desactivando el loader y las animaciones de entrada si el usuario tiene configurada la reducción de movimiento en su sistema operativo.

## 📥 Instalación Local
Si deseas clonar este proyecto para verlo en local:

1. Clona el repositorio:
   ```bash
   git clone [https://github.com/LuVaAcAn/luciano-portfolio.git](https://github.com/LuVaAcAn/luciano-portfolio.git)
