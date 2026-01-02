// ملف إدارة برامج التدريب والمواقع الخارجية

// بيانات برامج التدريب
const trainingPrograms = [
    {
        id: 1,
        title: "تدريب برمجي",
        description: "برامج تدريبية مكثفة في تطوير الويب والبرمجة مع مشاريع عملية حقيقية.",
        icon: "fas fa-code",
        features: ["مشاريع عملية", "شهادات معتمدة", "إرشاد من خبراء"],
        platforms: [
            { name: "Udemy", url: "https://www.udemy.com/", icon: "fas fa-graduation-cap" },
            { name: "Coursera", url: "https://www.coursera.org/", icon: "fas fa-book" },
            { name: "FreeCodeCamp", url: "https://www.freecodecamp.org/", icon: "fas fa-laptop-code" },
            { name: "Codecademy", url: "https://www.codecademy.com/", icon: "fas fa-code" }
        ]
    },
    {
        id: 2,
        title: "تدريب تصميم",
        description: "تعلم أساسيات التصميم الجرافيكي وواجهات المستخدم من خلال برامج تدريبية شاملة.",
        icon: "fas fa-palette",
        features: ["أدوات احترافية", "محفظة أعمال", "فرص توظيف"],
        platforms: [
            { name: "Behance", url: "https://www.behance.net/", icon: "fas fa-palette" },
            { name: "Dribbble", url: "https://dribbble.com/", icon: "fas fa-basketball" },
            { name: "Adobe Creative Cloud", url: "https://www.adobe.com/creativecloud.html", icon: "fas fa-cloud" },
            { name: "Canva Design School", url: "https://www.canva.com/designschool/", icon: "fas fa-paint-brush" }
        ]
    },
    {
        id: 3,
        title: "تدريب تسويق",
        description: "اكتسب مهارات التسويق الرقمي والتسويق عبر وسائل التواصل الاجتماعي.",
        icon: "fas fa-chart-bar",
        features: ["استراتيجيات حديثة", "حملات حقيقية", "شهادات معترف بها"],
        platforms: [
            { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage", icon: "fab fa-google" },
            { name: "HubSpot Academy", url: "https://academy.hubspot.com/", icon: "fas fa-graduation-cap" },
            { name: "Facebook Blueprint", url: "https://www.facebook.com/business/learn", icon: "fab fa-facebook" },
            { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning/", icon: "fab fa-linkedin" }
        ]
    }
];

// بيانات مواقع التوظيف
const jobPlatforms = [
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/jobs/",
        description: "أكبر منصة توظيف احترافية في العالم",
        icon: "fab fa-linkedin",
        category: "توظيف"
    },
    {
        name: "Bayt.com",
        url: "https://www.bayt.com/",
        description: "منصة التوظيف الرائدة في الشرق الأوسط",
        icon: "fas fa-briefcase",
        category: "توظيف"
    },
    {
        name: "Wuzzuf",
        url: "https://wuzzuf.net/",
        description: "منصة التوظيف الأولى في مصر",
        icon: "fas fa-search",
        category: "توظيف"
    },
    {
        name: "Indeed",
        url: "https://www.indeed.com/",
        description: "منصة توظيف عالمية",
        icon: "fas fa-briefcase",
        category: "توظيف"
    },
    {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/",
        description: "البحث عن الوظائف ومراجعات الشركات",
        icon: "fas fa-building",
        category: "توظيف"
    },
    {
        name: "Khan Academy",
        url: "https://www.khanacademy.org/",
        description: "تعليم مجاني عالي الجودة",
        icon: "fas fa-chalkboard-teacher",
        category: "تدريب"
    },
    {
        name: "edX",
        url: "https://www.edx.org/",
        description: "دورات من أفضل الجامعات العالمية",
        icon: "fas fa-university",
        category: "تدريب"
    },
    {
        name: "Pluralsight",
        url: "https://www.pluralsight.com/",
        description: "تدريب تقني متقدم",
        icon: "fas fa-laptop",
        category: "تدريب"
    }
];

// عرض تفاصيل برنامج التدريب
function showTrainingDetails(trainingId) {
    const training = trainingPrograms.find(t => t.id === trainingId);
    if (!training) return;
    
    const modalHTML = `
        <div class="modal fade" id="trainingModal" tabindex="-1" aria-labelledby="trainingModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="trainingModalLabel" style="color: var(--text-primary);">
                            <i class="${training.icon} me-2 text-accent"></i>${training.title}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <p class="mb-4">${training.description}</p>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">المميزات</h6>
                            <ul>
                                ${training.features.map(feature => `<li><i class="fas fa-check text-accent me-2"></i>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">منصات التدريب الموصى بها</h6>
                            <div class="row g-3">
                                ${training.platforms.map(platform => `
                                    <div class="col-md-6">
                                        <a href="${platform.url}" target="_blank" class="card-custom text-decoration-none" style="display: block; padding: 1rem;">
                                            <div class="d-flex align-items-center">
                                                <i class="${platform.icon} fa-2x text-accent me-3"></i>
                                                <div>
                                                    <h6 class="mb-0" style="color: var(--text-primary);">${platform.name}</h6>
                                                    <small class="text-secondary">زيارة الموقع</small>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إزالة Modal القديم إن وجد
    const oldModal = document.getElementById('trainingModal');
    if (oldModal) {
        oldModal.remove();
    }
    
    // إضافة Modal الجديد
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // عرض Modal
    const modal = new bootstrap.Modal(document.getElementById('trainingModal'));
    modal.show();
}

// عرض قائمة مواقع التوظيف والتدريب
function showJobPlatforms() {
    const modalHTML = `
        <div class="modal fade" id="platformsModal" tabindex="-1" aria-labelledby="platformsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="platformsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-globe me-2 text-accent"></i>منصات التوظيف والتدريب الموصى بها
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">منصات التوظيف</h6>
                            <div class="row g-3">
                                ${jobPlatforms.filter(p => p.category === 'توظيف').map(platform => `
                                    <div class="col-md-6 col-lg-4">
                                        <a href="${platform.url}" target="_blank" class="card-custom text-decoration-none" style="display: block; padding: 1.5rem; height: 100%;">
                                            <div class="text-center mb-3">
                                                <i class="${platform.icon} fa-3x text-accent"></i>
                                            </div>
                                            <h6 class="text-center mb-2" style="color: var(--text-primary);">${platform.name}</h6>
                                            <p class="text-center text-secondary small mb-0">${platform.description}</p>
                                        </a>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">منصات التدريب</h6>
                            <div class="row g-3">
                                ${jobPlatforms.filter(p => p.category === 'تدريب').map(platform => `
                                    <div class="col-md-6 col-lg-4">
                                        <a href="${platform.url}" target="_blank" class="card-custom text-decoration-none" style="display: block; padding: 1.5rem; height: 100%;">
                                            <div class="text-center mb-3">
                                                <i class="${platform.icon} fa-3x text-accent"></i>
                                            </div>
                                            <h6 class="text-center mb-2" style="color: var(--text-primary);">${platform.name}</h6>
                                            <p class="text-center text-secondary small mb-0">${platform.description}</p>
                                        </a>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إزالة Modal القديم إن وجد
    const oldModal = document.getElementById('platformsModal');
    if (oldModal) {
        oldModal.remove();
    }
    
    // إضافة Modal الجديد
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // عرض Modal
    const modal = new bootstrap.Modal(document.getElementById('platformsModal'));
    modal.show();
}

// تفعيل النقر على بطاقات التدريب
document.addEventListener('DOMContentLoaded', function() {
    // إضافة أزرار للبطاقات
    document.querySelectorAll('.card-custom').forEach((card, index) => {
        const trainingSection = card.closest('#training');
        if (trainingSection) {
            const trainingId = Math.floor(index / 3) + 1;
            if (trainingId <= 3) {
                // إضافة زر "عرض التفاصيل"
                const cardBody = card.querySelector('.card-body-custom');
                if (cardBody && !cardBody.querySelector('.btn')) {
                    const button = document.createElement('button');
                    button.className = 'btn btn-primary-custom w-100 mt-3';
                    button.innerHTML = '<i class="fas fa-info-circle me-2"></i>عرض التفاصيل';
                    button.onclick = () => showTrainingDetails(trainingId);
                    cardBody.appendChild(button);
                }
            }
        }
    });
});

