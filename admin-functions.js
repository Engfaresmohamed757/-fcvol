// ملف وظائف الأدمن

// هذه الوظائف تم نقلها إلى admin-management.js
// يتم استدعاؤها من هناك

// تفعيل أزرار الموافقة والرفض
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل أزرار الموافقة
    document.querySelectorAll('.btn-success').forEach(btn => {
        if (btn.textContent.includes('موافقة')) {
            btn.addEventListener('click', function() {
                const jobCard = this.closest('.job-card');
                if (jobCard) {
                    const jobTitle = jobCard.querySelector('h6').textContent;
                    showSuccessMessage(`تم الموافقة على وظيفة "${jobTitle}"`);
                    jobCard.querySelector('.badge').textContent = 'نشطة';
                    jobCard.querySelector('.badge').className = 'badge bg-success';
                    this.closest('.d-flex').remove();
                }
            });
        }
    });
    
    // تفعيل أزرار الرفض
    document.querySelectorAll('.btn-danger').forEach(btn => {
        if (btn.textContent.includes('رفض')) {
            btn.addEventListener('click', function() {
                const jobCard = this.closest('.job-card');
                if (jobCard) {
                    const jobTitle = jobCard.querySelector('h6').textContent;
                    if (confirm(`هل أنت متأكد من رفض وظيفة "${jobTitle}"؟`)) {
                        showSuccessMessage(`تم رفض وظيفة "${jobTitle}"`);
                        jobCard.remove();
                    }
                }
            });
        }
    });
    
    // تفعيل أزرار الحظر
    document.querySelectorAll('.text-danger').forEach(link => {
        if (link.querySelector('.fa-ban')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const row = this.closest('tr');
                const userName = row.querySelector('td').textContent;
                if (confirm(`هل تريد حظر المستخدم "${userName}"؟`)) {
                    showSuccessMessage(`تم حظر المستخدم "${userName}"`);
                    row.style.opacity = '0.5';
                }
            });
        }
    });
    
    // تفعيل أزرار الموافقة على المستخدمين الجدد
    document.querySelectorAll('.text-accent').forEach(link => {
        if (link.querySelector('.fa-check')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const row = this.closest('tr');
                const companyName = row.querySelector('td').textContent;
                showSuccessMessage(`تم الموافقة على "${companyName}"`);
                row.querySelector('.badge').textContent = 'نشط';
                row.querySelector('.badge').className = 'badge bg-success';
            });
        }
    });
});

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

