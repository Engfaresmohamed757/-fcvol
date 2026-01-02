// ملف إدارة شاملة للأدمن - تفعيل جميع القوائم

// بيانات المستخدمين
const usersData = [
    { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', type: 'طالب', date: '2024-01-15', status: 'نشط', phone: '01012345678', city: 'القاهرة' },
    { id: 2, name: 'شركة التقنية', email: 'info@tech.com', type: 'شركة', date: '2024-01-14', status: 'قيد المراجعة', phone: '0223456789', city: 'القاهرة' },
    { id: 3, name: 'سارة أحمد', email: 'sara@example.com', type: 'طالب', date: '2024-01-13', status: 'نشط', phone: '01123456789', city: 'الإسكندرية' },
    { id: 4, name: 'شركة الحلول الذكية', email: 'info@smart.com', type: 'شركة', date: '2024-01-12', status: 'نشط', phone: '0234567890', city: 'الجيزة' },
    { id: 5, name: 'محمد علي', email: 'mohamed@example.com', type: 'طالب', date: '2024-01-11', status: 'معلق', phone: '01234567890', city: 'القاهرة' }
];

// بيانات الطلاب
const studentsData = usersData.filter(u => u.type === 'طالب');

// بيانات الشركات
const companiesData = usersData.filter(u => u.type === 'شركة');

// بيانات الوظائف
const adminJobsData = [
    { id: 1, title: 'مطور واجهات أمامية (React)', company: 'شركة التقنية العربية', type: 'تدريب', status: 'نشطة', posted: '2024-01-15', applicants: 24 },
    { id: 2, title: 'مصمم UI/UX', company: 'منصة تعليمية إلكترونية', type: 'وظيفة دائمة', status: 'نشطة', posted: '2024-01-12', applicants: 18 },
    { id: 3, title: 'مطور Full Stack', company: 'شركة الحلول الذكية', type: 'وظيفة دائمة', status: 'معلقة', posted: '2024-01-10', applicants: 0 },
    { id: 4, title: 'مسوق رقمي', company: 'وكالة التسويق الرقمي', type: 'وظيفة دائمة', status: 'معلقة', posted: '2024-01-08', applicants: 0 },
    { id: 5, title: 'مطور Backend', company: 'شركة التقنية المتقدمة', type: 'تدريب', status: 'مغلقة', posted: '2024-01-05', applicants: 12 }
];

// بيانات الموافقات المعلقة
const pendingApprovals = adminJobsData.filter(j => j.status === 'معلقة');

// 1. عرض إدارة المستخدمين
function showUsersManagement() {
    const modalHTML = `
        <div class="modal fade" id="usersModal" tabindex="-1" aria-labelledby="usersModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="usersModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-users me-2 text-accent"></i>إدارة المستخدمين
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="mb-3">
                            <input type="text" class="form-control form-control-custom" id="searchUsers" 
                                   placeholder="ابحث عن مستخدم...">
                        </div>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>الاسم</th>
                                        <th>البريد الإلكتروني</th>
                                        <th>النوع</th>
                                        <th>الهاتف</th>
                                        <th>المدينة</th>
                                        <th>تاريخ التسجيل</th>
                                        <th>الحالة</th>
                                        <th>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody id="usersTableBody">
                                    ${usersData.map(user => `
                                        <tr>
                                            <td>${user.name}</td>
                                            <td>${user.email}</td>
                                            <td><span class="badge ${user.type === 'طالب' ? 'bg-info' : 'bg-warning'}">${user.type}</span></td>
                                            <td>${user.phone}</td>
                                            <td>${user.city}</td>
                                            <td>${user.date}</td>
                                            <td><span class="badge ${getStatusBadge(user.status)}">${user.status}</span></td>
                                            <td>
                                                <a href="#" class="text-accent me-2" onclick="viewUserDetails(${user.id}); return false;"><i class="fas fa-eye"></i></a>
                                                <a href="#" class="text-danger" onclick="banUser(${user.id}); return false;"><i class="fas fa-ban"></i></a>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="exportUsers()">
                            <i class="fas fa-download me-2"></i>تصدير البيانات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('usersModal', modalHTML);
    
    // تفعيل البحث
    document.getElementById('searchUsers')?.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#usersTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

// 2. عرض إدارة الطلاب
function showStudentsManagement() {
    const modalHTML = `
        <div class="modal fade" id="studentsModal" tabindex="-1" aria-labelledby="studentsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="studentsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-user-graduate me-2 text-accent"></i>إدارة الطلاب
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <input type="text" class="form-control form-control-custom" id="searchStudents" 
                                       placeholder="ابحث عن طالب...">
                            </div>
                            <div class="col-md-3">
                                <select class="form-select-custom" id="filterStudentsStatus">
                                    <option value="">جميع الحالات</option>
                                    <option value="نشط">نشط</option>
                                    <option value="معلق">معلق</option>
                                </select>
                            </div>
                            <div class="col-md-3">
                                <select class="form-select-custom" id="filterStudentsCity">
                                    <option value="">جميع المدن</option>
                                    <option value="القاهرة">القاهرة</option>
                                    <option value="الإسكندرية">الإسكندرية</option>
                                    <option value="الجيزة">الجيزة</option>
                                </select>
                            </div>
                        </div>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>الاسم</th>
                                        <th>البريد الإلكتروني</th>
                                        <th>الهاتف</th>
                                        <th>المدينة</th>
                                        <th>تاريخ التسجيل</th>
                                        <th>الحالة</th>
                                        <th>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody id="studentsTableBody">
                                    ${studentsData.map(student => `
                                        <tr>
                                            <td>${student.name}</td>
                                            <td>${student.email}</td>
                                            <td>${student.phone}</td>
                                            <td>${student.city}</td>
                                            <td>${student.date}</td>
                                            <td><span class="badge ${getStatusBadge(student.status)}">${student.status}</span></td>
                                            <td>
                                                <a href="#" class="text-accent me-2" onclick="viewUserDetails(${student.id}); return false;"><i class="fas fa-eye"></i></a>
                                                <a href="#" class="text-primary me-2" onclick="editUser(${student.id}); return false;"><i class="fas fa-edit"></i></a>
                                                <a href="#" class="text-danger" onclick="banUser(${student.id}); return false;"><i class="fas fa-ban"></i></a>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="exportStudents()">
                            <i class="fas fa-download me-2"></i>تصدير البيانات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('studentsModal', modalHTML);
    
    // تفعيل البحث والتصفية
    setupSearchAndFilter('searchStudents', 'filterStudentsStatus', 'filterStudentsCity', 'studentsTableBody');
}

// 3. عرض إدارة الشركات
function showCompaniesManagement() {
    const modalHTML = `
        <div class="modal fade" id="companiesModal" tabindex="-1" aria-labelledby="companiesModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="companiesModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-building me-2 text-accent"></i>إدارة الشركات
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <input type="text" class="form-control form-control-custom" id="searchCompanies" 
                                       placeholder="ابحث عن شركة...">
                            </div>
                            <div class="col-md-3">
                                <select class="form-select-custom" id="filterCompaniesStatus">
                                    <option value="">جميع الحالات</option>
                                    <option value="نشط">نشط</option>
                                    <option value="قيد المراجعة">قيد المراجعة</option>
                                </select>
                            </div>
                            <div class="col-md-3">
                                <button class="btn btn-primary-custom w-100" onclick="approveAllPending()">
                                    <i class="fas fa-check-double me-2"></i>موافقة على الجميع
                                </button>
                            </div>
                        </div>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>اسم الشركة</th>
                                        <th>البريد الإلكتروني</th>
                                        <th>الهاتف</th>
                                        <th>المدينة</th>
                                        <th>تاريخ التسجيل</th>
                                        <th>الحالة</th>
                                        <th>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody id="companiesTableBody">
                                    ${companiesData.map(company => `
                                        <tr>
                                            <td>${company.name}</td>
                                            <td>${company.email}</td>
                                            <td>${company.phone}</td>
                                            <td>${company.city}</td>
                                            <td>${company.date}</td>
                                            <td><span class="badge ${getStatusBadge(company.status)}">${company.status}</span></td>
                                            <td>
                                                <a href="#" class="text-accent me-2" onclick="viewUserDetails(${company.id}); return false;"><i class="fas fa-eye"></i></a>
                                                ${company.status === 'قيد المراجعة' ? `
                                                    <a href="#" class="text-success me-2" onclick="approveCompany(${company.id}); return false;"><i class="fas fa-check"></i></a>
                                                    <a href="#" class="text-danger me-2" onclick="rejectCompany(${company.id}); return false;"><i class="fas fa-times"></i></a>
                                                ` : ''}
                                                <a href="#" class="text-danger" onclick="banUser(${company.id}); return false;"><i class="fas fa-ban"></i></a>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="exportCompanies()">
                            <i class="fas fa-download me-2"></i>تصدير البيانات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('companiesModal', modalHTML);
    
    // تفعيل البحث والتصفية
    setupSearchAndFilter('searchCompanies', 'filterCompaniesStatus', null, 'companiesTableBody');
}

// 4. عرض إدارة الوظائف
function showJobsManagement() {
    const modalHTML = `
        <div class="modal fade" id="jobsModal" tabindex="-1" aria-labelledby="jobsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="jobsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-briefcase me-2 text-accent"></i>إدارة الوظائف
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row mb-3">
                            <div class="col-md-4">
                                <input type="text" class="form-control form-control-custom" id="searchJobs" 
                                       placeholder="ابحث عن وظيفة...">
                            </div>
                            <div class="col-md-3">
                                <select class="form-select-custom" id="filterJobsStatus">
                                    <option value="">جميع الحالات</option>
                                    <option value="نشطة">نشطة</option>
                                    <option value="معلقة">معلقة</option>
                                    <option value="مغلقة">مغلقة</option>
                                </select>
                            </div>
                            <div class="col-md-3">
                                <select class="form-select-custom" id="filterJobsType">
                                    <option value="">جميع الأنواع</option>
                                    <option value="وظيفة دائمة">وظيفة دائمة</option>
                                    <option value="تدريب">تدريب</option>
                                </select>
                            </div>
                            <div class="col-md-2">
                                <button class="btn btn-primary-custom w-100" onclick="applyJobFilters()">
                                    <i class="fas fa-filter me-2"></i>تصفية
                                </button>
                            </div>
                        </div>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>الوظيفة</th>
                                        <th>الشركة</th>
                                        <th>النوع</th>
                                        <th>تاريخ النشر</th>
                                        <th>المتقدمين</th>
                                        <th>الحالة</th>
                                        <th>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody id="jobsTableBody">
                                    ${adminJobsData.map(job => `
                                        <tr>
                                            <td>${job.title}</td>
                                            <td>${job.company}</td>
                                            <td><span class="badge ${job.type === 'تدريب' ? 'bg-success' : 'bg-primary'}">${job.type}</span></td>
                                            <td>${job.posted}</td>
                                            <td>${job.applicants}</td>
                                            <td><span class="badge ${getJobStatusBadge(job.status)}">${job.status}</span></td>
                                            <td>
                                                <a href="#" class="text-accent me-2" onclick="viewJobDetails(${job.id}); return false;"><i class="fas fa-eye"></i></a>
                                                <a href="#" class="text-primary me-2" onclick="editJob(${job.id}); return false;"><i class="fas fa-edit"></i></a>
                                                ${job.status === 'معلقة' ? `
                                                    <a href="#" class="text-success me-2" onclick="approveJob(${job.id}); return false;"><i class="fas fa-check"></i></a>
                                                    <a href="#" class="text-danger me-2" onclick="rejectJob(${job.id}); return false;"><i class="fas fa-times"></i></a>
                                                ` : ''}
                                                <a href="#" class="text-danger" onclick="deleteJob(${job.id}); return false;"><i class="fas fa-trash"></i></a>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="exportJobs()">
                            <i class="fas fa-download me-2"></i>تصدير البيانات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('jobsModal', modalHTML);
    
    // تفعيل البحث
    document.getElementById('searchJobs')?.addEventListener('input', function(e) {
        filterJobsTable(e.target.value);
    });
}

// 5. عرض الموافقات
function showApprovals() {
    const modalHTML = `
        <div class="modal fade" id="approvalsModal" tabindex="-1" aria-labelledby="approvalsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="approvalsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-check-circle me-2 text-accent"></i>الموافقات المعلقة
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row g-3" id="approvalsContainer">
                            ${pendingApprovals.map(job => `
                                <div class="col-md-6">
                                    <div class="job-card">
                                        <div class="d-flex justify-content-between align-items-start mb-2">
                                            <h6 class="mb-0">${job.title}</h6>
                                            <span class="badge bg-warning">معلقة</span>
                                        </div>
                                        <p class="company mb-2">${job.company}</p>
                                        <p class="text-secondary small mb-3">تم النشر: ${job.posted}</p>
                                        <div class="d-flex gap-2">
                                            <button class="btn btn-sm btn-success flex-fill" onclick="approveJob(${job.id})">
                                                <i class="fas fa-check me-1"></i>موافقة
                                            </button>
                                            <button class="btn btn-sm btn-danger flex-fill" onclick="rejectJob(${job.id})">
                                                <i class="fas fa-times me-1"></i>رفض
                                            </button>
                                            <button class="btn btn-sm btn-outline-custom" onclick="viewJobDetails(${job.id})">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        ${pendingApprovals.length === 0 ? `
                            <div class="text-center py-5">
                                <i class="fas fa-check-circle fa-4x text-success mb-3"></i>
                                <p class="text-secondary">لا توجد موافقات معلقة</p>
                            </div>
                        ` : ''}
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        ${pendingApprovals.length > 0 ? `
                            <button type="button" class="btn btn-success" onclick="approveAllJobs()">
                                <i class="fas fa-check-double me-2"></i>موافقة على الجميع
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('approvalsModal', modalHTML);
}

// 6. عرض الإحصائيات
function showStatistics() {
    const totalUsers = usersData.length;
    const totalStudents = studentsData.length;
    const totalCompanies = companiesData.length;
    const totalJobs = adminJobsData.length;
    const activeJobs = adminJobsData.filter(j => j.status === 'نشطة').length;
    const pendingJobs = adminJobsData.filter(j => j.status === 'معلقة').length;
    const totalApplicants = adminJobsData.reduce((sum, job) => sum + job.applicants, 0);
    
    const modalHTML = `
        <div class="modal fade" id="statisticsModal" tabindex="-1" aria-labelledby="statisticsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="statisticsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-chart-bar me-2 text-accent"></i>الإحصائيات الشاملة
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row g-4 mb-4">
                            <div class="col-md-3">
                                <div class="stats-card">
                                    <div class="icon"><i class="fas fa-users"></i></div>
                                    <div class="number">${totalUsers}</div>
                                    <div class="label">إجمالي المستخدمين</div>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="stats-card">
                                    <div class="icon"><i class="fas fa-user-graduate"></i></div>
                                    <div class="number">${totalStudents}</div>
                                    <div class="label">الطلاب</div>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="stats-card">
                                    <div class="icon"><i class="fas fa-building"></i></div>
                                    <div class="number">${totalCompanies}</div>
                                    <div class="label">الشركات</div>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="stats-card">
                                    <div class="icon"><i class="fas fa-briefcase"></i></div>
                                    <div class="number">${totalJobs}</div>
                                    <div class="label">الوظائف</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="row g-4 mb-4">
                            <div class="col-md-4">
                                <div class="card-custom">
                                    <div class="card-header-custom">
                                        <h6><i class="fas fa-chart-pie me-2"></i>توزيع الوظائف</h6>
                                    </div>
                                    <div class="card-body-custom">
                                        <p>الوظائف النشطة: <strong class="text-success">${activeJobs}</strong></p>
                                        <p>الوظائف المعلقة: <strong class="text-warning">${pendingJobs}</strong></p>
                                        <p>الوظائف المغلقة: <strong class="text-secondary">${totalJobs - activeJobs - pendingJobs}</strong></p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="card-custom">
                                    <div class="card-header-custom">
                                        <h6><i class="fas fa-users me-2"></i>المتقدمين</h6>
                                    </div>
                                    <div class="card-body-custom">
                                        <p>إجمالي المتقدمين: <strong class="text-accent">${totalApplicants}</strong></p>
                                        <p>متوسط المتقدمين لكل وظيفة: <strong>${Math.round(totalApplicants / totalJobs)}</strong></p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="card-custom">
                                    <div class="card-header-custom">
                                        <h6><i class="fas fa-calendar me-2"></i>النشاط الأخير</h6>
                                    </div>
                                    <div class="card-body-custom">
                                        <p>مستخدمين جدد هذا الشهر: <strong>${totalUsers}</strong></p>
                                        <p>وظائف جديدة هذا الشهر: <strong>${totalJobs}</strong></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary-custom" onclick="exportStatistics()">
                            <i class="fas fa-download me-2"></i>تصدير التقرير
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('statisticsModal', modalHTML);
}

// 7. عرض الإعدادات
function showSettings() {
    const modalHTML = `
        <div class="modal fade" id="settingsModal" tabindex="-1" aria-labelledby="settingsModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" id="settingsModalLabel" style="color: var(--text-primary);">
                            <i class="fas fa-cog me-2 text-accent"></i>إعدادات المنصة
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <form id="settingsForm">
                            <div class="mb-3">
                                <label class="form-label">اسم المنصة</label>
                                <input type="text" class="form-control form-control-custom" value="طالب شغل">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">البريد الإلكتروني للدعم</label>
                                <input type="email" class="form-control form-control-custom" value="faresmohamed444dd@gmail.com">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">رقم الهاتف</label>
                                <input type="tel" class="form-control form-control-custom" value="+20 01010514741">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">الموافقة التلقائية على الوظائف</label>
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" id="autoApproveJobs">
                                    <label class="form-check-label" for="autoApproveJobs">تفعيل الموافقة التلقائية</label>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">الموافقة التلقائية على الشركات</label>
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" id="autoApproveCompanies">
                                    <label class="form-check-label" for="autoApproveCompanies">تفعيل الموافقة التلقائية</label>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">عدد الوظائف في الصفحة</label>
                                <input type="number" class="form-control form-control-custom" value="10" min="5" max="50">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer" style="border-top: 1px solid var(--border);">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
                        <button type="button" class="btn btn-primary-custom" onclick="saveSettings()">
                            <i class="fas fa-save me-2"></i>حفظ الإعدادات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('settingsModal', modalHTML);
}

// وظائف مساعدة
function showModal(modalId, modalHTML) {
    const oldModal = document.getElementById(modalId);
    if (oldModal) oldModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
}

function getStatusBadge(status) {
    const badges = {
        'نشط': 'bg-success',
        'قيد المراجعة': 'bg-warning',
        'معلق': 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
}

function getJobStatusBadge(status) {
    const badges = {
        'نشطة': 'bg-success',
        'معلقة': 'bg-warning',
        'مغلقة': 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
}

function setupSearchAndFilter(searchId, statusFilterId, cityFilterId, tableBodyId) {
    const searchInput = document.getElementById(searchId);
    const statusFilter = document.getElementById(statusFilterId);
    const cityFilter = document.getElementById(cityFilterId);
    
    function applyFilters() {
        const searchTerm = searchInput?.value.toLowerCase() || '';
        const statusValue = statusFilter?.value || '';
        const cityValue = cityFilter?.value || '';
        
        const rows = document.querySelectorAll(`#${tableBodyId} tr`);
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const status = row.querySelector('.badge')?.textContent || '';
            const city = row.querySelectorAll('td')[cityFilterId ? 3 : 2]?.textContent || '';
            
            const matchesSearch = !searchTerm || text.includes(searchTerm);
            const matchesStatus = !statusValue || status.includes(statusValue);
            const matchesCity = !cityValue || city.includes(cityValue);
            
            row.style.display = (matchesSearch && matchesStatus && matchesCity) ? '' : 'none';
        });
    }
    
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (statusFilter) statusFilter.addEventListener('change', applyFilters);
    if (cityFilter) cityFilter.addEventListener('change', applyFilters);
}

function filterJobsTable(searchTerm) {
    const rows = document.querySelectorAll('#jobsTableBody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

function applyJobFilters() {
    const searchTerm = document.getElementById('searchJobs').value.toLowerCase();
    const statusValue = document.getElementById('filterJobsStatus').value;
    const typeValue = document.getElementById('filterJobsType').value;
    
    const rows = document.querySelectorAll('#jobsTableBody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const status = row.querySelectorAll('.badge')[1]?.textContent || '';
        const type = row.querySelectorAll('.badge')[0]?.textContent || '';
        
        const matchesSearch = !searchTerm || text.includes(searchTerm);
        const matchesStatus = !statusValue || status.includes(statusValue);
        const matchesType = !typeValue || type.includes(typeValue);
        
        row.style.display = (matchesSearch && matchesStatus && matchesType) ? '' : 'none';
    });
}

// وظائف الإجراءات
function viewUserDetails(userId) {
    const user = usersData.find(u => u.id === userId);
    if (!user) return;
    
    const modalHTML = `
        <div class="modal fade" id="userDetailsModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content" style="background-color: var(--card-bg); border: 1px solid var(--border);">
                    <div class="modal-header" style="border-bottom: 1px solid var(--border);">
                        <h5 class="modal-title" style="color: var(--text-primary);">تفاصيل المستخدم</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" style="filter: invert(1);"></button>
                    </div>
                    <div class="modal-body" style="color: var(--text-primary);">
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <strong>الاسم:</strong> ${user.name}
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>البريد:</strong> ${user.email}
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>الهاتف:</strong> ${user.phone}
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>المدينة:</strong> ${user.city}
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>النوع:</strong> ${user.type}
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>الحالة:</strong> <span class="badge ${getStatusBadge(user.status)}">${user.status}</span>
                            </div>
                            <div class="col-md-6 mb-3">
                                <strong>تاريخ التسجيل:</strong> ${user.date}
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
    
    showModal('userDetailsModal', modalHTML);
}

function viewJobDetails(jobId) {
    const job = adminJobsData.find(j => j.id === jobId);
    if (!job) return;
    
    showSuccessMessage(`عرض تفاصيل وظيفة "${job.title}"`);
    // يمكن فتح Modal مع تفاصيل الوظيفة
}

function editUser(userId) {
    showSuccessMessage(`تعديل بيانات المستخدم #${userId}`);
}

function editJob(jobId) {
    showSuccessMessage(`تعديل بيانات الوظيفة #${jobId}`);
}

function banUser(userId) {
    const user = usersData.find(u => u.id === userId);
    if (!user) return;
    
    if (confirm(`هل تريد حظر المستخدم "${user.name}"؟`)) {
        showSuccessMessage(`تم حظر المستخدم "${user.name}"`);
        // تحديث حالة المستخدم
    }
}

function approveCompany(companyId) {
    const company = companiesData.find(c => c.id === companyId);
    if (!company) return;
    
    showSuccessMessage(`تم الموافقة على "${company.name}"`);
    // تحديث حالة الشركة
}

function rejectCompany(companyId) {
    const company = companiesData.find(c => c.id === companyId);
    if (!company) return;
    
    if (confirm(`هل تريد رفض "${company.name}"؟`)) {
        showSuccessMessage(`تم رفض "${company.name}"`);
    }
}

function approveJob(jobId) {
    const job = adminJobsData.find(j => j.id === jobId);
    if (!job) return;
    
    showSuccessMessage(`تم الموافقة على وظيفة "${job.title}"`);
    // تحديث حالة الوظيفة
    const jobRow = document.querySelector(`tr:has(td:contains("${job.title}"))`);
    if (jobRow) {
        const statusBadge = jobRow.querySelectorAll('.badge')[1];
        if (statusBadge) {
            statusBadge.textContent = 'نشطة';
            statusBadge.className = 'badge bg-success';
        }
    }
}

function rejectJob(jobId) {
    const job = adminJobsData.find(j => j.id === jobId);
    if (!job) return;
    
    if (confirm(`هل تريد رفض وظيفة "${job.title}"؟`)) {
        showSuccessMessage(`تم رفض وظيفة "${job.title}"`);
        // إزالة الوظيفة من القائمة
    }
}

function deleteJob(jobId) {
    const job = adminJobsData.find(j => j.id === jobId);
    if (!job) return;
    
    if (confirm(`هل تريد حذف وظيفة "${job.title}"؟`)) {
        showSuccessMessage(`تم حذف وظيفة "${job.title}"`);
    }
}

function approveAllPending() {
    if (confirm('هل تريد الموافقة على جميع الشركات المعلقة؟')) {
        showSuccessMessage('تم الموافقة على جميع الشركات المعلقة');
    }
}

function approveAllJobs() {
    if (confirm('هل تريد الموافقة على جميع الوظائف المعلقة؟')) {
        showSuccessMessage('تم الموافقة على جميع الوظائف المعلقة');
    }
}

function saveSettings() {
    showSuccessMessage('تم حفظ الإعدادات بنجاح!');
    const modal = bootstrap.Modal.getInstance(document.getElementById('settingsModal'));
    if (modal) modal.hide();
}

function exportUsers() {
    showSuccessMessage('جاري تصدير بيانات المستخدمين...');
}

function exportStudents() {
    showSuccessMessage('جاري تصدير بيانات الطلاب...');
}

function exportCompanies() {
    showSuccessMessage('جاري تصدير بيانات الشركات...');
}

function exportJobs() {
    showSuccessMessage('جاري تصدير بيانات الوظائف...');
}

function exportStatistics() {
    showSuccessMessage('جاري تصدير التقرير الإحصائي...');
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

