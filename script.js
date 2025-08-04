// Toggle sidebar
document.getElementById('toggleSidebar').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.toggle('collapsed');
});

// Set fixed size for all chart canvases
const chartIds = ['revenueChart', 'productChart', 'customerChart', 'geoChart'];
chartIds.forEach(id => {
    const canvas = document.getElementById(id);
    if (canvas) {
        canvas.width = 400; // fixed width in px
        canvas.height = 300; // fixed height in px
        canvas.style.width = '400px';
        canvas.style.height = '300px';
    }
});

// Revenue Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Revenue',
            data: [32000, 28000, 35000, 41000, 38000, 42000, 45000, 43000, 47000, 52000, 49000, 55000],
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            borderColor: 'rgba(79, 70, 229, 1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    drawBorder: false
                },
                ticks: {
                    callback: function(value) {
                        return '$' + (value / 1000) + 'k';
                    }
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Product Sales Chart
const productCtx = document.getElementById('productChart').getContext('2d');
const productChart = new Chart(productCtx, {
    type: 'doughnut',
    data: {
        labels: ['Electronics', 'Clothing', 'Home Goods', 'Books', 'Other'],
        datasets: [{
            data: [35, 25, 20, 12, 8],
            backgroundColor: [
                'rgba(79, 70, 229, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(16, 185, 129, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(139, 92, 246, 0.8)'
            ],
            borderWidth: 0
        }]
    },
    options: {
        responsive: false,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'right',
            }
        }
    }
});

// Customer Segmentation Chart
const customerCtx = document.getElementById('customerChart').getContext('2d');
const customerChart = new Chart(customerCtx, {
    type: 'bar',
    data: {
        labels: ['New', 'Occasional', 'Regular', 'Loyal', 'VIP'],
        datasets: [{
            label: 'Customers',
            data: [120, 85, 60, 40, 15],
            backgroundColor: 'rgba(79, 70, 229, 0.8)',
            borderRadius: 4
        }]
    },
    options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    drawBorder: false
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Geographical Performance Chart
const geoCtx = document.getElementById('geoChart').getContext('2d');
const geoChart = new Chart(geoCtx, {
    type: 'polarArea',
    data: {
        labels: ['North America', 'Europe', 'Asia', 'South America', 'Africa'],
        datasets: [{
            data: [45, 30, 15, 7, 3],
            backgroundColor: [
                'rgba(79, 70, 229, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(16, 185, 129, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(139, 92, 246, 0.8)'
            ],
            borderWidth: 0
        }]
    },
    options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
            }
        },
        scales: {
            r: {
                grid: {
                    display: false
                }
            }
        }
    }
});
