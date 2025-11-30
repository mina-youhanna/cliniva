import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'ar' | 'en';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguageSubject = new BehaviorSubject<Language>('ar');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private translations: { [key: string]: { ar: string; en: string } } = {
    // Common
    'common.save': { ar: 'حفظ', en: 'Save' },
    'common.cancel': { ar: 'إلغاء', en: 'Cancel' },
    'common.edit': { ar: 'تعديل', en: 'Edit' },
    'common.delete': { ar: 'حذف', en: 'Delete' },
    'common.add': { ar: 'إضافة', en: 'Add' },
    'common.loading': { ar: 'جاري التحميل...', en: 'Loading...' },
    'common.submit': { ar: 'إرسال', en: 'Submit' },
    'common.close': { ar: 'إغلاق', en: 'Close' },
    'common.search': { ar: 'بحث', en: 'Search' },
    'common.filter': { ar: 'تصفية', en: 'Filter' },
    'common.actions': { ar: 'الإجراءات', en: 'Actions' },
    'common.status': { ar: 'الحالة', en: 'Status' },
    'common.date': { ar: 'التاريخ', en: 'Date' },
    'common.time': { ar: 'الوقت', en: 'Time' },
    'common.name': { ar: 'الاسم', en: 'Name' },
    'common.email': { ar: 'البريد الإلكتروني', en: 'Email' },
    'common.phone': { ar: 'رقم الهاتف', en: 'Phone' },
    'common.password': { ar: 'كلمة المرور', en: 'Password' },
    'common.confirmPassword': { ar: 'تأكيد كلمة المرور', en: 'Confirm Password' },
    'common.required': { ar: 'مطلوب', en: 'Required' },
    'common.optional': { ar: 'اختياري', en: 'Optional' },

    // Auth
    'auth.login': { ar: 'تسجيل الدخول', en: 'Login' },
    'auth.register': { ar: 'إنشاء حساب', en: 'Register' },
    'auth.logout': { ar: 'تسجيل الخروج', en: 'Logout' },
    'auth.welcome': { ar: 'مرحباً بك في نظام كلينيفا', en: 'Welcome to Cliniva System' },
    'auth.loginTitle': { ar: 'تسجيل الدخول', en: 'Login' },
    'auth.registerTitle': { ar: 'إنشاء حساب جديد', en: 'Create New Account' },
    'auth.registerSubtitle': { ar: 'انضم إلى نظام كلينيفا', en: 'Join Cliniva System' },
    'auth.email': { ar: 'البريد الإلكتروني', en: 'Email' },
    'auth.emailPlaceholder': { ar: 'أدخل البريد الإلكتروني', en: 'Enter your email' },
    'auth.emailRequired': { ar: 'البريد الإلكتروني مطلوب', en: 'Email is required' },
    'auth.emailInvalid': { ar: 'البريد الإلكتروني غير صحيح', en: 'Invalid email format' },
    'auth.password': { ar: 'كلمة المرور', en: 'Password' },
    'auth.passwordPlaceholder': { ar: 'أدخل كلمة المرور', en: 'Enter your password' },
    'auth.passwordRequired': { ar: 'كلمة المرور مطلوبة', en: 'Password is required' },
    'auth.passwordMinLength': { ar: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل', en: 'Password must be at least 6 characters' },
    'auth.fullName': { ar: 'الاسم الكامل', en: 'Full Name' },
    'auth.fullNamePlaceholder': { ar: 'أدخل الاسم الكامل', en: 'Enter your full name' },
    'auth.fullNameRequired': { ar: 'الاسم مطلوب', en: 'Name is required' },
    'auth.fullNameMinLength': { ar: 'الاسم يجب أن يكون 3 أحرف على الأقل', en: 'Name must be at least 3 characters' },
    'auth.phone': { ar: 'رقم الهاتف', en: 'Phone Number' },
    'auth.phonePlaceholder': { ar: 'أدخل رقم الهاتف', en: 'Enter your phone number' },
    'auth.phoneRequired': { ar: 'رقم الهاتف مطلوب', en: 'Phone number is required' },
    'auth.phoneInvalid': { ar: 'رقم الهاتف غير صحيح', en: 'Invalid phone number' },
    'auth.accountType': { ar: 'نوع الحساب', en: 'Account Type' },
    'auth.patient': { ar: 'مريض', en: 'Patient' },
    'auth.doctor': { ar: 'طبيب', en: 'Doctor' },
    'auth.pharmacist': { ar: 'صيدلي', en: 'Pharmacist' },
    'auth.admin': { ar: 'مدير', en: 'Admin' },
    'auth.selectAccountType': { ar: 'اختر نوع حسابك', en: 'Select your account type' },
    'auth.hasAccount': { ar: 'لديك حساب بالفعل؟', en: 'Already have an account?' },
    'auth.noAccount': { ar: 'ليس لديك حساب؟', en: "Don't have an account?" },
    'auth.createAccount': { ar: 'إنشاء حساب جديد', en: 'Create new account' },
    'auth.loginHere': { ar: 'تسجيل الدخول', en: 'Login here' },
    'auth.loginFailed': { ar: 'فشل تسجيل الدخول. يرجى التحقق من البيانات', en: 'Login failed. Please check your credentials' },
    'auth.registerFailed': { ar: 'فشل إنشاء الحساب. يرجى المحاولة مرة أخرى', en: 'Registration failed. Please try again' },
    'auth.registerSuccess': { ar: 'تم إنشاء الحساب بنجاح! جاري تسجيل الدخول...', en: 'Account created successfully! Logging in...' },
    'auth.verifying': { ar: 'جاري التحقق...', en: 'Verifying...' },
    'auth.creating': { ar: 'جاري الإنشاء...', en: 'Creating...' },
    'auth.passwordMismatch': { ar: 'كلمات المرور غير متطابقة', en: 'Passwords do not match' },
    'auth.confirmPasswordRequired': { ar: 'تأكيد كلمة المرور مطلوب', en: 'Password confirmation is required' },

    // Appointments
    'appointments.title': { ar: 'إدارة المواعيد', en: 'Appointments Management' },
    'appointments.addNew': { ar: 'إضافة موعد جديد', en: 'Add New Appointment' },
    'appointments.edit': { ar: 'تعديل الموعد', en: 'Edit Appointment' },
    'appointments.patientName': { ar: 'اسم المريض', en: 'Patient Name' },
    'appointments.patientNamePlaceholder': { ar: 'أدخل اسم المريض', en: 'Enter patient name' },
    'appointments.patientNameRequired': { ar: 'اسم المريض مطلوب', en: 'Patient name is required' },
    'appointments.doctorName': { ar: 'اسم الطبيب', en: 'Doctor Name' },
    'appointments.doctorNamePlaceholder': { ar: 'أدخل اسم الطبيب', en: 'Enter doctor name' },
    'appointments.doctorNameRequired': { ar: 'اسم الطبيب مطلوب', en: 'Doctor name is required' },
    'appointments.department': { ar: 'القسم', en: 'Department' },
    'appointments.departmentPlaceholder': { ar: 'أدخل القسم', en: 'Enter department' },
    'appointments.departmentRequired': { ar: 'القسم مطلوب', en: 'Department is required' },
    'appointments.appointmentDate': { ar: 'تاريخ الموعد', en: 'Appointment Date' },
    'appointments.appointmentDateRequired': { ar: 'تاريخ الموعد مطلوب', en: 'Appointment date is required' },
    'appointments.appointmentTime': { ar: 'وقت الموعد', en: 'Appointment Time' },
    'appointments.appointmentTimeRequired': { ar: 'وقت الموعد مطلوب', en: 'Appointment time is required' },
    'appointments.reason': { ar: 'سبب الزيارة', en: 'Visit Reason' },
    'appointments.reasonPlaceholder': { ar: 'أدخل سبب الزيارة', en: 'Enter visit reason' },
    'appointments.reasonRequired': { ar: 'سبب الزيارة مطلوب', en: 'Visit reason is required' },
    'appointments.status': { ar: 'الحالة', en: 'Status' },
    'appointments.statusPending': { ar: 'قيد الانتظار', en: 'Pending' },
    'appointments.statusConfirmed': { ar: 'مؤكد', en: 'Confirmed' },
    'appointments.statusCompleted': { ar: 'مكتمل', en: 'Completed' },
    'appointments.statusCancelled': { ar: 'ملغي', en: 'Cancelled' },
    'appointments.loading': { ar: 'جاري تحميل المواعيد...', en: 'Loading appointments...' },
    'appointments.empty': { ar: 'لا توجد مواعيد مسجلة', en: 'No appointments found' },
    'appointments.createSuccess': { ar: 'تم حجز الموعد بنجاح', en: 'Appointment booked successfully' },
    'appointments.updateSuccess': { ar: 'تم تحديث الموعد بنجاح', en: 'Appointment updated successfully' },
    'appointments.deleteSuccess': { ar: 'تم حذف الموعد بنجاح', en: 'Appointment deleted successfully' },
    'appointments.createFailed': { ar: 'فشل حجز الموعد', en: 'Failed to book appointment' },
    'appointments.updateFailed': { ar: 'فشل تحديث الموعد', en: 'Failed to update appointment' },
    'appointments.deleteFailed': { ar: 'فشل حذف الموعد', en: 'Failed to delete appointment' },
    'appointments.loadFailed': { ar: 'فشل تحميل المواعيد', en: 'Failed to load appointments' },
    'appointments.deleteConfirm': { ar: 'هل أنت متأكد من حذف هذا الموعد؟', en: 'Are you sure you want to delete this appointment?' },
    'appointments.saving': { ar: 'جاري الحفظ...', en: 'Saving...' },
    'appointments.doctor': { ar: 'الطبيب', en: 'Doctor' },
    'appointments.patient': { ar: 'المريض', en: 'Patient' },

    // Sidebar
    'sidebar.dashboard': { ar: 'لوحة التحكم', en: 'Dashboard' },
    'sidebar.appointments': { ar: 'المواعيد', en: 'Appointments' },
    'sidebar.doctors': { ar: 'الأطباء', en: 'Doctors' },
    'sidebar.doctorsLink': { ar: 'الأطباء', en: 'Doctors' },
    'sidebar.staff': { ar: 'الموظفين', en: 'Staff' },
    'sidebar.patients': { ar: 'المرضى', en: 'Patients' },
    'sidebar.roomAllotment': { ar: 'توزيع الغرف', en: 'Room Allotment' },
    'sidebar.records': { ar: 'السجلات', en: 'Records' },
    'sidebar.ambulance': { ar: 'الإسعاف', en: 'Ambulance' },
    'sidebar.pharmacy': { ar: 'الصيدلية', en: 'Pharmacy' },
    'sidebar.bloodBank': { ar: 'بنك الدم', en: 'Blood Bank' },
    'sidebar.accounts': { ar: 'الحسابات', en: 'Accounts' },
    'sidebar.departments': { ar: 'الأقسام', en: 'Departments' },

    // Navbar
    'navbar.fullscreen': { ar: 'ملء الشاشة', en: 'Fullscreen' },
    'navbar.notifications': { ar: 'الإشعارات', en: 'Notifications' },
    'navbar.language': { ar: 'اللغة', en: 'Language' },

    // Notifications
    'notifications.title': { ar: 'الإشعارات', en: 'Notifications' },
    'notifications.all': { ar: 'الكل', en: 'All' },
    'notifications.unread': { ar: 'غير المقروءة', en: 'Unread' },
    'notifications.read': { ar: 'المقروءة', en: 'Read' },
    'notifications.markAllRead': { ar: 'تحديد الكل كمقروء', en: 'Mark All as Read' },
    'notifications.markAsRead': { ar: 'تحديد كمقروء', en: 'Mark as Read' },
    'notifications.loading': { ar: 'جاري تحميل الإشعارات...', en: 'Loading notifications...' },
    'notifications.empty': { ar: 'لا توجد إشعارات', en: 'No notifications' },
    'notifications.newAppointment': { ar: 'موعد جديد', en: 'New Appointment' },
    'notifications.newAppointmentMessage': { ar: 'تم حجز موعد جديد مع د. أحمد محمد', en: 'New appointment booked with Dr. Ahmed Mohamed' },
    'notifications.appointmentReminder': { ar: 'تذكير بالموعد', en: 'Appointment Reminder' },
    'notifications.appointmentReminderMessage': { ar: 'لديك موعد بعد ساعتين مع د. سارة علي', en: 'You have an appointment in 2 hours with Dr. Sara Ali' },
    'notifications.appointmentConfirmed': { ar: 'تم تأكيد الموعد', en: 'Appointment Confirmed' },
    'notifications.appointmentConfirmedMessage': { ar: 'تم تأكيد موعدك مع د. محمد حسن', en: 'Your appointment with Dr. Mohamed Hassan has been confirmed' },
    'notifications.appointmentCancelled': { ar: 'إلغاء موعد', en: 'Appointment Cancelled' },
    'notifications.appointmentCancelledMessage': { ar: 'تم إلغاء موعدك مع د. فاطمة أحمد', en: 'Your appointment with Dr. Fatima Ahmed has been cancelled' },
    'notifications.systemUpdate': { ar: 'تحديث النظام', en: 'System Update' },
    'notifications.systemUpdateMessage': { ar: 'تم تحديث النظام بنجاح', en: 'System has been updated successfully' },

    // Doctors
    'doctors.title': { ar: 'إدارة الأطباء', en: 'Doctors Management' },
    'doctors.addNew': { ar: 'إضافة طبيب جديد', en: 'Add New Doctor' },
    'doctors.edit': { ar: 'تعديل الطبيب', en: 'Edit Doctor' },
    'doctors.name': { ar: 'اسم الطبيب', en: 'Doctor Name' },
    'doctors.namePlaceholder': { ar: 'أدخل اسم الطبيب', en: 'Enter doctor name' },
    'doctors.nameRequired': { ar: 'اسم الطبيب مطلوب', en: 'Doctor name is required' },
    'doctors.specialization': { ar: 'التخصص', en: 'Specialization' },
    'doctors.specializationPlaceholder': { ar: 'أدخل التخصص', en: 'Enter specialization' },
    'doctors.specializationRequired': { ar: 'التخصص مطلوب', en: 'Specialization is required' },
    'doctors.department': { ar: 'القسم', en: 'Department' },
    'doctors.departmentPlaceholder': { ar: 'أدخل القسم', en: 'Enter department' },
    'doctors.departmentRequired': { ar: 'القسم مطلوب', en: 'Department is required' },
    'doctors.experience': { ar: 'سنوات الخبرة', en: 'Years of Experience' },
    'doctors.experiencePlaceholder': { ar: 'أدخل سنوات الخبرة', en: 'Enter years of experience' },
    'doctors.experienceRequired': { ar: 'سنوات الخبرة مطلوبة', en: 'Years of experience is required' },
    'doctors.qualification': { ar: 'المؤهل العلمي', en: 'Qualification' },
    'doctors.qualificationPlaceholder': { ar: 'أدخل المؤهل العلمي', en: 'Enter qualification' },
    'doctors.qualificationRequired': { ar: 'المؤهل العلمي مطلوب', en: 'Qualification is required' },
    'doctors.bio': { ar: 'السيرة الذاتية', en: 'Biography' },
    'doctors.bioPlaceholder': { ar: 'أدخل السيرة الذاتية (اختياري)', en: 'Enter biography (optional)' },
    'doctors.statusActive': { ar: 'نشط', en: 'Active' },
    'doctors.statusInactive': { ar: 'غير نشط', en: 'Inactive' },
    'doctors.loading': { ar: 'جاري تحميل الأطباء...', en: 'Loading doctors...' },
    'doctors.empty': { ar: 'لا يوجد أطباء مسجلين', en: 'No doctors found' },
    'doctors.createSuccess': { ar: 'تم إضافة الطبيب بنجاح', en: 'Doctor added successfully' },
    'doctors.updateSuccess': { ar: 'تم تحديث الطبيب بنجاح', en: 'Doctor updated successfully' },
    'doctors.deleteSuccess': { ar: 'تم حذف الطبيب بنجاح', en: 'Doctor deleted successfully' },
    'doctors.createFailed': { ar: 'فشل إضافة الطبيب', en: 'Failed to add doctor' },
    'doctors.updateFailed': { ar: 'فشل تحديث الطبيب', en: 'Failed to update doctor' },
    'doctors.deleteFailed': { ar: 'فشل حذف الطبيب', en: 'Failed to delete doctor' },
    'doctors.loadFailed': { ar: 'فشل تحميل الأطباء', en: 'Failed to load doctors' },
    'doctors.deleteConfirm': { ar: 'هل أنت متأكد من حذف هذا الطبيب؟', en: 'Are you sure you want to delete this doctor?' }
  };

  constructor() {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'ar' || savedLang === 'en')) {
      this.currentLanguageSubject.next(savedLang);
    } else {
      this.currentLanguageSubject.next('ar');
    }
  }

  getCurrentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  setLanguage(language: Language): void {
    this.currentLanguageSubject.next(language);
    localStorage.setItem('language', language);
    // Update document direction
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }

  translate(key: string): string {
    const translation = this.translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[this.getCurrentLanguage()];
  }

  getDirection(): 'rtl' | 'ltr' {
    return this.getCurrentLanguage() === 'ar' ? 'rtl' : 'ltr';
  }

  isRTL(): boolean {
    return this.getCurrentLanguage() === 'ar';
  }
}

