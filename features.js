// ملف تفعيل جميع مميزات المنصة

// 1. ملف شخصي متكامل
function showProfileBuilder() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        if (confirm('يجب تسجيل الدخول أولاً لإنشاء ملفك الشخصي. هل تريد الانتقال إلى صفحة تسجيل الدخول؟')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    const modalHTML = `
        <div class="modal fade" id="profileModal" tabindex="-1" aria-labelledby="profileModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="profileModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-user-graduate me-2 text-accent"></i>إنشاء ملف شخصي متكامل
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <form id="profileForm">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">الاسم الكامل</label>
                                    <input type="text" class="form-control form-control-custom" id="fullName" 
                                           value="${userData.name || ''}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">البريد الإلكتروني</label>
                                    <input type="email" class="form-control form-control-custom" id="profileEmail" 
                                           value="${userData.email || ''}" required>
                                </div>
                            </div>
                            
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">رقم الهاتف</label>
                                    <input type="tel" class="form-control form-control-custom" id="phone" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">المدينة</label>
                                    <input type="text" class="form-control form-control-custom" id="city" required>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">نبذة عنك</label>
                                <textarea class="form-control form-control-custom" id="bio" rows="3" 
                                          placeholder="اكتب نبذة مختصرة عنك ومهاراتك"></textarea>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">المهارات (مفصولة بفواصل)</label>
                                <input type="text" class="form-control form-control-custom" id="skills" 
                                       placeholder="مثال: JavaScript, React, CSS, HTML">
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">الخبرات العملية</label>
                                <textarea class="form-control form-control-custom" id="experience" rows="3" 
                                          placeholder="اذكر خبراتك العملية السابقة"></textarea>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">التعليم</label>
                                <input type="text" class="form-control form-control-custom" id="education" 
                                       placeholder="الجامعة والتخصص">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
                        <button type="button" class="btn btn-primary-custom" onclick="saveProfile()">
                            <i class="fas fa-save me-2"></i>حفظ الملف الشخصي
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const oldModal = document.getElementById('profileModal');
    if (oldModal) oldModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('profileModal'));
    modal.show();
}

function saveProfile() {
    const profileData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        bio: document.getElementById('bio').value,
        skills: document.getElementById('skills').value.split(',').map(s => s.trim()),
        experience: document.getElementById('experience').value,
        education: document.getElementById('education').value,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    showSuccessMessage('تم حفظ الملف الشخصي بنجاح!');
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
    if (modal) modal.hide();
}

// 2. بناء السيرة الذاتية
function showCVBuilder() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        if (confirm('يجب تسجيل الدخول أولاً لبناء سيرتك الذاتية. هل تريد الانتقال إلى صفحة تسجيل الدخول؟')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    const profileData = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    const modalHTML = `
        <div class="modal fade" id="cvBuilderModal" tabindex="-1" aria-labelledby="cvBuilderModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="cvBuilderModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-file-alt me-2 text-accent"></i>بناء السيرة الذاتية
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row">
                            <div class="col-md-4">
                                <h6 style="color: var(--accent);">اختر قالب السيرة الذاتية</h6>
                                <div class="cv-templates">
                                    <div class="cv-template-card active" data-template="modern">
                                        <div class="template-preview" style="background: linear-gradient(135deg, var(--accent), var(--secondary)); height: 100px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; margin-bottom: 10px;">
                                            <i class="fas fa-file-alt fa-3x"></i>
                                        </div>
                                        <p class="text-center mb-0">حديث</p>
                                    </div>
                                    <div class="cv-template-card" data-template="classic">
                                        <div class="template-preview" style="background: linear-gradient(135deg, #2c3e50, #34495e); height: 100px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; margin-bottom: 10px;">
                                            <i class="fas fa-file-alt fa-3x"></i>
                                        </div>
                                        <p class="text-center mb-0">كلاسيكي</p>
                                    </div>
                                    <div class="cv-template-card" data-template="creative">
                                        <div class="template-preview" style="background: linear-gradient(135deg, #e74c3c, #c0392b); height: 100px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; margin-bottom: 10px;">
                                            <i class="fas fa-file-alt fa-3x"></i>
                                        </div>
                                        <p class="text-center mb-0">إبداعي</p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-8">
                                <div id="cvPreview" style="background: white; padding: 2rem; border-radius: 8px; min-height: 400px; color: #333;">
                                    <h3 style="color: var(--accent);">${profileData.fullName || userData.name || 'الاسم الكامل'}</h3>
                                    <p>${profileData.email || userData.email || 'البريد الإلكتروني'}</p>
                                    <hr>
                                    <h5>نبذة شخصية</h5>
                                    <p>${profileData.bio || 'اكتب نبذة عنك هنا'}</p>
                                    <h5>المهارات</h5>
                                    <ul>
                                        ${(profileData.skills || []).map(skill => `<li>${skill}</li>`).join('')}
                                    </ul>
                                    <h5>الخبرات</h5>
                                    <p>${profileData.experience || 'اذكر خبراتك هنا'}</p>
                                    <h5>التعليم</h5>
                                    <p>${profileData.education || 'اذكر تعليمك هنا'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
                        <button type="button" class="btn btn-outline-custom" onclick="downloadCV()">
                            <i class="fas fa-download me-2"></i>تحميل PDF
                        </button>
                        <button type="button" class="btn btn-primary-custom" onclick="printCV()">
                            <i class="fas fa-print me-2"></i>طباعة
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const oldModal = document.getElementById('cvBuilderModal');
    if (oldModal) oldModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // تفعيل اختيار القوالب
    document.querySelectorAll('.cv-template-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('.cv-template-card').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            updateCVTemplate(this.dataset.template);
        });
    });
    
    const modal = new bootstrap.Modal(document.getElementById('cvBuilderModal'));
    modal.show();
}

function updateCVTemplate(template) {
    // تحديث معاينة السيرة الذاتية حسب القالب
    const preview = document.getElementById('cvPreview');
    // يمكن إضافة منطق لتغيير التصميم حسب القالب
}

function downloadCV() {
    showSuccessMessage('جاري تحميل السيرة الذاتية...');
    // يمكن استخدام مكتبة jsPDF لإنشاء PDF
}

function printCV() {
    window.print();
}

// 3. عرض الوظائف
function showJobsFeature() {
    window.location.href = 'jobs.html';
}

// 4. تتبع التقدم
function showProgressTracker() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        if (confirm('يجب تسجيل الدخول أولاً لمتابعة طلباتك. هل تريد الانتقال إلى صفحة تسجيل الدخول؟')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    const applications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
    
    const modalHTML = `
        <div class="modal fade" id="progressModal" tabindex="-1" aria-labelledby="progressModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="progressModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-chart-line me-2 text-accent"></i>تتبع التقدم
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        ${applications.length === 0 ? `
                            <div class="text-center py-5">
                                <i class="fas fa-inbox fa-4x text-secondary mb-3"></i>
                                <p class="text-secondary">لم تتقدم على أي وظائف بعد</p>
                                <a href="jobs.html" class="btn btn-primary-custom">تصفح الوظائف</a>
                            </div>
                        ` : `
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>الوظيفة</th>
                                            <th>الشركة</th>
                                            <th>تاريخ التقديم</th>
                                            <th>الحالة</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${applications.map(app => `
                                            <tr>
                                                <td>${app.jobTitle}</td>
                                                <td>${app.company}</td>
                                                <td>${new Date(app.appliedDate).toLocaleDateString('ar-EG')}</td>
                                                <td>
                                                    <span class="badge ${getStatusBadgeClass(app.status)}">${app.status}</span>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                            
                            <div class="mt-4">
                                <h6 style="color: var(--accent);">نصائح لتحسين فرصك:</h6>
                                <ul>
                                    <li>تأكد من تحديث ملفك الشخصي بانتظام</li>
                                    <li>أضف مهارات جديدة تتناسب مع الوظائف التي تتقدم لها</li>
                                    <li>تابع الشركات التي تهمك على LinkedIn</li>
                                    <li>حسّن سيرتك الذاتية بناءً على ملاحظات أصحاب العمل</li>
                                </ul>
                            </div>
                        `}
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        ${applications.length > 0 ? `
                            <button type="button" class="btn btn-primary-custom" onclick="window.location.href='jobs.html'">
                                <i class="fas fa-briefcase me-2"></i>تصفح المزيد من الوظائف
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const oldModal = document.getElementById('progressModal');
    if (oldModal) oldModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('progressModal'));
    modal.show();
}

function getStatusBadgeClass(status) {
    const statusClasses = {
        'قيد المراجعة': 'bg-warning',
        'مقبولة': 'bg-success',
        'مرفوضة': 'bg-danger',
        'تمت المقابلة': 'bg-info'
    };
    return statusClasses[status] || 'bg-secondary';
}

// تفعيل النقر على بطاقات المميزات
document.addEventListener('DOMContentLoaded', function() {
    // إضافة أزرار تفاعلية لبطاقات المميزات
    const featureCards = document.querySelectorAll('#features .card-custom');
    
    featureCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        
        const cardBody = card.querySelector('.card-body-custom');
        if (cardBody && !cardBody.querySelector('.btn')) {
            const button = document.createElement('button');
            button.className = 'btn btn-primary-custom w-100 mt-3';
            
            switch(index) {
                case 0:
                    button.innerHTML = '<i class="fas fa-user-edit me-2"></i>إنشاء ملف شخصي';
                    button.onclick = () => showProfileBuilder();
                    break;
                case 1:
                    button.innerHTML = '<i class="fas fa-file-download me-2"></i>بناء السيرة الذاتية';
                    button.onclick = () => showCVBuilder();
                    break;
                case 2:
                    button.innerHTML = '<i class="fas fa-search me-2"></i>تصفح الوظائف';
                    button.onclick = () => showJobsFeature();
                    break;
                case 3:
                    button.innerHTML = '<i class="fas fa-chart-bar me-2"></i>تتبع التقدم';
                    button.onclick = () => showProgressTracker();
                    break;
            }
            
            cardBody.appendChild(button);
        }
        
        // إضافة تأثير hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// وظيفة عرض رسالة نجاح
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

