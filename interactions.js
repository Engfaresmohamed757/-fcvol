// ملف تفعيل جميع العناصر والتفاعلات في الموقع

// بيانات الوظائف (يمكن استبدالها بقاعدة بيانات لاحقاً)
const jobsData = [
    {
        id: 1,
        title: "مطور واجهات أمامية (React)",
        company: "شركة التقنية العربية",
        type: "تدريب",
        location: "مصر / القاهرة",
        category: "برمجة وتطوير",
        duration: "6 أشهر",
        salary: "",
        description: "مطلوب مطور واجهات أمامية بخبرة في React.js للانضمام لفريق تطوير منصات رقمية. نبحث عن شخص متحمس للتعلم والعمل في بيئة ديناميكية.",
        requirements: ["خبرة في React.js", "معرفة JavaScript و ES6+", "خبرة في CSS و HTML", "القدرة على العمل ضمن فريق"],
        skills: ["React", "JavaScript", "CSS"],
        postedDate: "منذ 3 أيام"
    },
    {
        id: 2,
        title: "مصمم واجهات مستخدم (UI/UX)",
        company: "منصة تعليمية إلكترونية",
        type: "وظيفة دائمة",
        location: "الرياض، السعودية",
        category: "تصميم",
        duration: "",
        salary: "5000-8000 ريال",
        description: "نبحث عن مصمم واجهات مستخدم مبتكر للانضمام لفريق التصميم لدينا. يجب أن يكون لديك خبرة في تصميم واجهات المستخدم وتجربة المستخدم.",
        requirements: ["خبرة في تصميم UI/UX", "إتقان أدوات Figma و Adobe XD", "معرفة مبادئ التصميم", "محفظة أعمال قوية"],
        skills: ["Figma", "Adobe XD", "UI/UX"],
        postedDate: "منذ 5 أيام"
    },
    {
        id: 3,
        title: "مطور تطبيقات الجوال",
        company: "شركة حلول الذكاء الاصطناعي",
        type: "تدريب",
        location: "عن بُعد",
        category: "برمجة وتطوير",
        duration: "3 أشهر",
        salary: "",
        description: "فرصة تدريب لمطوري تطبيقات الجوال (React Native) للانضمام لفريق التطوير. سنوفر لك بيئة تعليمية ممتازة ومشاريع حقيقية.",
        requirements: ["معرفة أساسية في React Native", "خبرة في JavaScript", "القدرة على التعلم السريع"],
        skills: ["React Native", "JavaScript", "Mobile"],
        postedDate: "منذ أسبوع"
    }
];

// إنشاء Modal لعرض تفاصيل الوظيفة
function createJobModal(job) {
    const modalHTML = `
        <div class="modal fade" id="jobModal" tabindex="-1" aria-labelledby="jobModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="jobModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-briefcase me-2 text-accent"></i>${job.title}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="mb-4">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <span class="badge ${job.type === 'تدريب' ? 'bg-success' : 'bg-primary'}">${job.type}</span>
                                <span class="text-muted">${job.postedDate}</span>
                            </div>
                            <h6 class="text-accent mb-3">
                                <i class="fas fa-building me-2"></i>${job.company}
                            </h6>
                        </div>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">الوصف الوظيفي</h6>
                            <p>${job.description}</p>
                        </div>
                        
                        <div class="row mb-4">
                            <div class="col-md-6 mb-3">
                                <h6 style="color: var(--accent);"><i class="fas fa-map-marker-alt me-2"></i>الموقع</h6>
                                <p>${job.location}</p>
                            </div>
                            <div class="col-md-6 mb-3">
                                <h6 style="color: var(--accent);"><i class="fas fa-briefcase me-2"></i>التخصص</h6>
                                <p>${job.category}</p>
                            </div>
                            ${job.duration ? `
                            <div class="col-md-6 mb-3">
                                <h6 style="color: var(--accent);"><i class="fas fa-calendar me-2"></i>المدة</h6>
                                <p>${job.duration}</p>
                            </div>
                            ` : ''}
                            ${job.salary ? `
                            <div class="col-md-6 mb-3">
                                <h6 style="color: var(--accent);"><i class="fas fa-money-bill me-2"></i>الراتب</h6>
                                <p>${job.salary}</p>
                            </div>
                            ` : ''}
                        </div>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">المتطلبات</h6>
                            <ul>
                                ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="mb-4">
                            <h6 style="color: var(--accent);">المهارات المطلوبة</h6>
                            <div class="d-flex flex-wrap gap-2">
                                ${job.skills.map(skill => `<span class="badge bg-secondary">${skill}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="applyForJob(${job.id})">
                            <i class="fas fa-paper-plane me-2"></i>تقديم الآن
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إزالة Modal القديم إن وجد
    const oldModal = document.getElementById('jobModal');
    if (oldModal) {
        oldModal.remove();
    }
    
    // إضافة Modal الجديد
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // عرض Modal
    const modal = new bootstrap.Modal(document.getElementById('jobModal'));
    modal.show();
}

// وظيفة التقديم على الوظيفة
function applyForJob(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    // التحقق من تسجيل الدخول
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        if (confirm('يجب تسجيل الدخول أولاً. هل تريد الانتقال إلى صفحة تسجيل الدخول؟')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    // محاكاة التقديم
    const applications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
    const newApplication = {
        jobId: jobId,
        jobTitle: job.title,
        company: job.company,
        appliedDate: new Date().toISOString(),
        status: 'قيد المراجعة'
    };
    
    applications.push(newApplication);
    localStorage.setItem('jobApplications', JSON.stringify(applications));
    
    alert(`تم تقديم طلبك بنجاح على وظيفة "${job.title}" في ${job.company}`);
    
    // إغلاق Modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('jobModal'));
    if (modal) {
        modal.hide();
    }
}

// تفعيل أزرار عرض التفاصيل والتقديم
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل أزرار "تقديم الآن" في بطاقات الوظائف
    document.querySelectorAll('a[href*="jobs.html"], .text-accent').forEach(link => {
        if (link.textContent.includes('تقديم الآن') || link.textContent.includes('Apply Now')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // البحث عن الوظيفة المناسبة
                const jobCard = this.closest('.card-custom, .job-card');
                if (jobCard) {
                    const jobTitle = jobCard.querySelector('h4, h6')?.textContent || '';
                    const job = jobsData.find(j => jobTitle.includes(j.title.split('(')[0]));
                    
                    if (job) {
                        createJobModal(job);
                    } else {
                        // إذا لم نجد الوظيفة، نستخدم بيانات افتراضية
                        const defaultJob = {
                            id: Date.now(),
                            title: jobTitle || "وظيفة",
                            company: jobCard.querySelector('.company, .text-accent')?.textContent || "شركة",
                            type: jobCard.querySelector('.badge')?.textContent || "وظيفة",
                            location: jobCard.querySelector('[class*="location"], [class*="map"]')?.textContent || "غير محدد",
                            category: "عام",
                            duration: "",
                            salary: "",
                            description: jobCard.querySelector('p')?.textContent || "لا توجد تفاصيل متاحة",
                            requirements: ["يرجى التواصل مع الشركة للحصول على التفاصيل"],
                            skills: [],
                            postedDate: "حديث"
                        };
                        createJobModal(defaultJob);
                    }
                }
            });
        }
    });
    
    // تفعيل البحث في صفحة الوظائف
    const searchInput = document.querySelector('.job-filter input[type="text"]');
    const searchButton = document.querySelector('.job-filter button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.toLowerCase();
            filterJobs(searchTerm);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchButton.click();
            }
        });
    }
    
    // تفعيل أزرار التصفية
    const filterButton = document.querySelector('.job-filter + .row button, .card-custom button');
    if (filterButton && filterButton.textContent.includes('تطبيق')) {
        filterButton.addEventListener('click', function(e) {
            e.preventDefault();
            applyFilters();
        });
    }
    
    // تفعيل النقر على بطاقات الوظائف لعرض التفاصيل
    document.querySelectorAll('.job-card, .card-custom').forEach(card => {
        if (card.querySelector('h4, h6') && !card.querySelector('a[href*="apply"]')) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function(e) {
                // تجنب فتح Modal عند النقر على الروابط
                if (e.target.tagName === 'A' || e.target.closest('a')) {
                    return;
                }
                
                const jobTitle = this.querySelector('h4, h6')?.textContent || '';
                const job = jobsData.find(j => jobTitle.includes(j.title.split('(')[0]));
                
                if (job) {
                    createJobModal(job);
                }
            });
        }
    });
});

// وظيفة تصفية الوظائف
function filterJobs(searchTerm) {
    const jobCards = document.querySelectorAll('.job-card, .card-custom');
    
    jobCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm) || searchTerm === '') {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// وظيفة تطبيق الفلاتر
function applyFilters() {
    const selectedCities = Array.from(document.querySelectorAll('.form-check-input:checked'))
        .map(cb => cb.nextElementSibling.textContent);
    
    const jobCards = document.querySelectorAll('.job-card, .card-custom');
    
    jobCards.forEach(card => {
        const location = card.textContent;
        if (selectedCities.length === 0 || selectedCities.some(city => location.includes(city))) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// تفعيل جميع الروابط
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل روابط "عرض جميع الوظائف"
    document.querySelectorAll('a[href="jobs.html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            // الروابط تعمل بشكل طبيعي
        });
    });
    
    // تفعيل روابط "الدعم الفني"
    document.querySelectorAll('a[href="#"]').forEach(link => {
        if (link.textContent.includes('الدعم الفني') || link.textContent.includes('Support')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                window.open('https://wa.me/2001010514741', '_blank');
            });
        }
    });
});

// وظيفة لعرض رسالة نجاح
function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// وظيفة لعرض رسالة خطأ
function showErrorMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

