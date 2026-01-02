// ملف تسجيل الدخول عبر Google

// تهيئة Google Sign-In
let googleUser = null;

// تحميل Google Identity Services
function loadGoogleSignIn() {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogleSignIn;
    document.head.appendChild(script);
}

// تهيئة Google Sign-In
function initializeGoogleSignIn() {
    if (typeof google !== 'undefined' && google.accounts) {
        google.accounts.id.initialize({
            client_id: 'YOUR_GOOGLE_CLIENT_ID', // يجب استبدالها بـ Client ID الخاص بك
            callback: handleGoogleSignIn,
            auto_select: false,
            cancel_on_tap_outside: true,
            ux_mode: 'popup',
            context: 'signin'
        });
        
        // عرض زر Google Sign-In إذا كان موجوداً
        const googleButton = document.getElementById('googleSignInButton');
        if (googleButton) {
            try {
                google.accounts.id.renderButton(
                    googleButton,
                    {
                        theme: 'outline',
                        size: 'large',
                        width: '100%',
                        text: 'signin_with',
                        locale: 'ar',
                        shape: 'rectangular',
                        logo_alignment: 'left'
                    }
                );
            } catch (error) {
                console.log('Google button rendering error:', error);
            }
        }
        
        // عرض نافذة اختيار الحساب (اختياري - يمكن تفعيله)
        // google.accounts.id.prompt((notification) => {
        //     if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        //         console.log('Google prompt not displayed');
        //     }
        // });
    } else {
        console.log('Google accounts not loaded yet');
    }
}

// معالجة تسجيل الدخول عبر Google
function handleGoogleSignIn(response) {
    // فك تشفير JWT للحصول على معلومات المستخدم
    const payload = parseJwt(response.credential);
    
    // حفظ معلومات المستخدم
    const userData = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        loginMethod: 'google',
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('authToken', response.credential);
    
    // تحديد نوع الحساب (يمكن إضافة منطق لاختيار نوع الحساب)
    const accountType = determineAccountType(userData);
    
    // توجيه المستخدم حسب نوع الحساب
    redirectUser(accountType);
}

// فك تشفير JWT
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error('Error parsing JWT:', e);
        return null;
    }
}

// تحديد نوع الحساب
function determineAccountType(userData) {
    // يمكن إضافة منطق لتحديد نوع الحساب
    // حالياً نستخدم نوع الحساب المحدد في الصفحة
    const userTypeSelect = document.getElementById('userType');
    const accountTypeBtn = document.querySelector('.account-type-btn.active');
    
    if (userTypeSelect) {
        return userTypeSelect.value;
    } else if (accountTypeBtn) {
        return accountTypeBtn.dataset.type;
    }
    
    return 'student'; // افتراضي
}

// توجيه المستخدم
function redirectUser(accountType) {
    showSuccessMessage('تم تسجيل الدخول بنجاح عبر Google!');
    
    setTimeout(() => {
        if (accountType === 'student') {
            window.location.href = 'dashboard-student.html';
        } else if (accountType === 'company') {
            window.location.href = 'dashboard-company.html';
        } else if (accountType === 'admin') {
            window.location.href = 'dashboard-admin.html';
        } else {
            window.location.href = 'dashboard-student.html';
        }
    }, 1000);
}

// تسجيل الدخول عبر Google مع اختيار الحساب
function signInWithGoogle() {
    if (typeof google !== 'undefined' && google.accounts) {
        google.accounts.oauth2.initTokenClient({
            client_id: 'YOUR_GOOGLE_CLIENT_ID',
            scope: 'email profile',
            callback: (response) => {
                if (response.access_token) {
                    // الحصول على معلومات المستخدم
                    fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
                        headers: {
                            'Authorization': `Bearer ${response.access_token}`
                        }
                    })
                    .then(res => res.json())
                    .then(data => {
                        const userData = {
                            id: data.id,
                            email: data.email,
                            name: data.name,
                            picture: data.picture,
                            loginMethod: 'google',
                            loginTime: new Date().toISOString()
                        };
                        
                        localStorage.setItem('userData', JSON.stringify(userData));
                        localStorage.setItem('isLoggedIn', 'true');
                        localStorage.setItem('accessToken', response.access_token);
                        
                        const accountType = determineAccountType(userData);
                        redirectUser(accountType);
                    })
                    .catch(error => {
                        console.error('Error fetching user info:', error);
                        showErrorMessage('حدث خطأ أثناء تسجيل الدخول');
                    });
                }
            }
        }).requestAccessToken();
    } else {
        showErrorMessage('لم يتم تحميل خدمة Google. يرجى المحاولة مرة أخرى.');
    }
}

// تسجيل الخروج من Google
function signOutFromGoogle() {
    if (typeof google !== 'undefined' && google.accounts) {
        google.accounts.id.disableAutoSelect();
    }
    
    localStorage.removeItem('userData');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
    localStorage.removeItem('accessToken');
    
    window.location.href = 'index.html';
}

// عرض رسالة نجاح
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

// عرض رسالة خطأ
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

// تحميل Google Sign-In عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        // انتظار قليلاً لضمان تحميل الصفحة بالكامل
        setTimeout(loadGoogleSignIn, 500);
    });
} else {
    setTimeout(loadGoogleSignIn, 500);
}

// إعادة محاولة التهيئة إذا فشلت المحاولة الأولى
let initAttempts = 0;
const maxInitAttempts = 3;

function retryGoogleInit() {
    if (initAttempts < maxInitAttempts) {
        initAttempts++;
        setTimeout(() => {
            if (typeof google !== 'undefined' && google.accounts) {
                initializeGoogleSignIn();
            } else {
                retryGoogleInit();
            }
        }, 1000);
    }
}

// إعادة المحاولة بعد تحميل الصفحة
window.addEventListener('load', function() {
    if (typeof google === 'undefined' || !google.accounts) {
        retryGoogleInit();
    }
});

