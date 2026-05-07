/**
 * NexGen Dashboard - Lógica de Interfaz y Gráficos
 * Utilizamos Chart.js para visualización de datos y manipulamos el DOM 
 * para simular una experiencia dinámica y moderna.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Configuración y Renderizado del Gráfico Principal (Chart.js)
    const ctx = document.getElementById('mainChart').getContext('2d');
    
    // Crear gradiente para la línea del gráfico (apariencia premium)
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.5)'); // Morado
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0.0)');

    const mainChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            datasets: [{
                label: 'Interacciones',
                data: [65, 78, 60, 92, 115, 105, 130],
                borderColor: '#8b5cf6', // Acento morado
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#0f1016',
                pointBorderColor: '#8b5cf6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4 // Curvas suaves
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(25, 27, 36, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#8b8d98',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' interacciones';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    ticks: { color: '#8b8d98', padding: 10 }
                },
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { color: '#8b8d98', padding: 10 }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    });

    // 2. Generación Dinámica de la Lista de Actividades
    const activities = [
        { title: 'Nuevo usuario registrado', desc: 'Carlos M. se ha unido', time: 'Hace 5 min', icon: 'bx-user', color: '#3b82f6' },
        { title: 'Venta completada', desc: 'Suscripción Pro ($49)', time: 'Hace 12 min', icon: 'bx-cart', color: '#10b981' },
        { title: 'Actualización del sistema', desc: 'Versión 2.4 instalada', time: 'Hace 2 horas', icon: 'bx-cloud-upload', color: '#8b5cf6' },
        { title: 'Alerta de seguridad', desc: 'Inicio de sesión inusual', time: 'Hace 5 horas', icon: 'bx-shield-quarter', color: '#ef4444' }
    ];

    const activityList = document.querySelector('.activity-list');

    activities.forEach(act => {
        const li = document.createElement('li');
        li.className = 'activity-item';
        
        li.innerHTML = `
            <div class="activity-icon" style="color: ${act.color}; background: ${act.color}20;">
                <i class='bx ${act.icon}'></i>
            </div>
            <div class="activity-details">
                <h4>${act.title}</h4>
                <p>${act.desc}</p>
            </div>
            <span class="activity-time">${act.time}</span>
        `;
        
        activityList.appendChild(li);
    });

    // 3. Pequeña animación interactiva en las tarjetas (sutil)
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.stat-icon i');
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        });
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.stat-icon i');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});
