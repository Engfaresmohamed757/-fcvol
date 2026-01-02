// تبديل الوضع الداكن/الفاتح
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // استعادة الوضع من التخزين المحلي
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

// تأثير التمرير الناعم للروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// إضافة تأثيرات عند التمرير
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar-custom');
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.padding = '0.5rem 0';
            nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            nav.style.padding = '1rem 0';
            nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    }
});

// تحديد نوع الحساب في صفحة التسجيل
const urlParams = new URLSearchParams(window.location.search);
const accountType = urlParams.get('type');

if (accountType) {
    const accountTypeBtns = document.querySelectorAll('.account-type-btn');
    accountTypeBtns.forEach(btn => {
        if (btn.dataset.type === accountType) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // إظهار/إخفاء الحقول حسب نوع الحساب
    const companyFields = document.querySelectorAll('.company-field');
    const studentFields = document.querySelectorAll('.student-field');
    
    if (accountType === 'company') {
        companyFields.forEach(field => field.style.display = 'block');
        studentFields.forEach(field => field.style.display = 'none');
    } else {
        companyFields.forEach(field => field.style.display = 'none');
        studentFields.forEach(field => field.style.display = 'block');
    }
}

// معالجة اختيار نوع الحساب
document.querySelectorAll('.account-type-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.account-type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const type = this.dataset.type;
        const companyFields = document.querySelectorAll('.company-field');
        const studentFields = document.querySelectorAll('.student-field');
        
        if (type === 'company') {
            companyFields.forEach(field => field.style.display = 'block');
            studentFields.forEach(field => field.style.display = 'none');
        } else {
            companyFields.forEach(field => field.style.display = 'none');
            studentFields.forEach(field => field.style.display = 'block');
        }
    });
});

// بيانات تسجيل دخول الأدمن
const adminCredentials = {
    username: 'fares',
    password: '52175700'
};

// معالجة نموذج تسجيل الدخول
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userType = document.getElementById('userType').value;
        const email = document.getElementById('email').value;
        const username = document.getElementById('username')?.value || '';
        const password = document.getElementById('password').value;
        
        // التحقق من تسجيل دخول الأدمن
        if (userType === 'admin') {
            if (username === adminCredentials.username && password === adminCredentials.password) {
                // حفظ بيانات تسجيل الدخول
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userType', 'admin');
                localStorage.setItem('userData', JSON.stringify({
                    username: username,
                    type: 'admin',
                    loginTime: new Date().toISOString()
                }));
                
                showSuccessMessage('تم تسجيل الدخول كأدمن بنجاح!');
                setTimeout(() => {
                    window.location.href = 'dashboard-admin.html';
                }, 1000);
            } else {
                showErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة!');
            }
        } else {
            // تسجيل الدخول للطلاب والشركات
            if (email && password) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userType', userType);
                localStorage.setItem('userData', JSON.stringify({
                    email: email,
                    type: userType,
                    loginTime: new Date().toISOString()
                }));
                
                showSuccessMessage('تم تسجيل الدخول بنجاح!');
                setTimeout(() => {
                    if (userType === 'student') {
                        window.location.href = 'dashboard-student.html';
                    } else if (userType === 'company') {
                        window.location.href = 'dashboard-company.html';
                    }
                }, 1000);
            } else {
                showErrorMessage('يرجى إدخال البريد الإلكتروني وكلمة المرور');
            }
        }
    });
}

// وظيفة عرض رسالة نجاح
function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// وظيفة عرض رسالة خطأ
function showErrorMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-circle me-2"></i>${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// معالجة نموذج التسجيل
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const accountType = document.querySelector('.account-type-btn.active')?.dataset.type || 'student';
        
        if (accountType === 'company') {
            alert('تم إنشاء حساب الشركة بنجاح!');
            window.location.href = 'dashboard-company.html';
        } else {
            alert('تم إنشاء حساب الطالب بنجاح!');
            window.location.href = 'dashboard-student.html';
        }
    });
}

