/* ==========================================================================
   College Management System — Shared Vanilla JavaScript
   Uses browser localStorage for client-side persistence.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    STUDENTS: 'cms_students',
    TEACHERS: 'cms_teachers',
    ATTENDANCE: 'cms_attendance',
    TIMETABLE: 'cms_timetable',
  };

  const DAYS_OF_WEEK = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const DEFAULT_STUDENTS = [
    {
      id: 'STU-101',
      name: 'Aarav Sharma',
      age: 19,
      grade: 'BCA - 2nd Year',
      email: 'aarav.sharma@college.edu',
    },
    {
      id: 'STU-102',
      name: 'Priya Verma',
      age: 20,
      grade: 'BCA - 2nd Year',
      email: 'priya.verma@college.edu',
    },
    {
      id: 'STU-103',
      name: 'Rohan Patel',
      age: 18,
      grade: 'BCA - 1st Year',
      email: 'rohan.patel@college.edu',
    },
    {
      id: 'STU-104',
      name: 'Sneha Nair',
      age: 21,
      grade: 'BCA - 3rd Year',
      email: 'sneha.nair@college.edu',
    },
    {
      id: 'STU-105',
      name: 'Kabir Mehta',
      age: 19,
      grade: 'BCA - 1st Year',
      email: 'kabir.mehta@college.edu',
    },
    {
      id: 'STU-106',
      name: 'Ananya Iyer',
      age: 20,
      grade: 'BCA - 3rd Year',
      email: 'ananya.iyer@college.edu',
    },
  ];

  const DEFAULT_TEACHERS = [
    {
      id: 'FAC-201',
      name: 'Dr. Rajesh Kulkarni',
      subject: 'Data Structures & Algorithms',
      email: 'rajesh.kulkarni@college.edu',
    },
    {
      id: 'FAC-202',
      name: 'Prof. Meera Deshmukh',
      subject: 'Database Management Systems',
      email: 'meera.deshmukh@college.edu',
    },
    {
      id: 'FAC-203',
      name: 'Prof. Vikram Joshi',
      subject: 'Web Technologies',
      email: 'vikram.joshi@college.edu',
    },
    {
      id: 'FAC-204',
      name: 'Dr. Sunita Rao',
      subject: 'Operating Systems',
      email: 'sunita.rao@college.edu',
    },
    {
      id: 'FAC-205',
      name: 'Prof. Arjun Sen',
      subject: 'Computer Networks',
      email: 'arjun.sen@college.edu',
    },
  ];

  const DEFAULT_TIMETABLE = [
    {
      id: 'slot-1',
      time: '09:00 AM - 10:00 AM',
      type: 'class',
      slots: {
        Monday: { subject: 'Data Structures', teacher: 'Dr. Rajesh Kulkarni', room: 'Room 101' },
        Tuesday: { subject: 'Web Technologies', teacher: 'Prof. Vikram Joshi', room: 'Lab 02' },
        Wednesday: { subject: 'Database Management', teacher: 'Prof. Meera Deshmukh', room: 'Room 104' },
        Thursday: { subject: 'Operating Systems', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
        Friday: { subject: 'Computer Networks', teacher: 'Prof. Arjun Sen', room: 'Room 105' },
        Saturday: { subject: 'Data Structures Lab', teacher: 'Dr. Rajesh Kulkarni', room: 'Lab 01' },
      },
    },
    {
      id: 'slot-2',
      time: '10:00 AM - 11:00 AM',
      type: 'class',
      slots: {
        Monday: { subject: 'Database Management', teacher: 'Prof. Meera Deshmukh', room: 'Room 104' },
        Tuesday: { subject: 'Operating Systems', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
        Wednesday: { subject: 'Data Structures', teacher: 'Dr. Rajesh Kulkarni', room: 'Room 101' },
        Thursday: { subject: 'Computer Networks', teacher: 'Prof. Arjun Sen', room: 'Room 105' },
        Friday: { subject: 'Web Technologies', teacher: 'Prof. Vikram Joshi', room: 'Lab 02' },
        Saturday: { subject: 'DBMS Practical', teacher: 'Prof. Meera Deshmukh', room: 'Lab 03' },
      },
    },
    {
      id: 'break-1',
      time: '11:00 AM - 11:20 AM',
      type: 'break',
      label: 'Morning Recess (20 mins)',
    },
    {
      id: 'slot-3',
      time: '11:20 AM - 12:20 PM',
      type: 'class',
      slots: {
        Monday: { subject: 'Web Technologies', teacher: 'Prof. Vikram Joshi', room: 'Room 103' },
        Tuesday: { subject: 'Computer Networks', teacher: 'Prof. Arjun Sen', room: 'Room 105' },
        Wednesday: { subject: 'Operating Systems', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
        Thursday: { subject: 'Data Structures', teacher: 'Dr. Rajesh Kulkarni', room: 'Room 101' },
        Friday: { subject: 'Database Management', teacher: 'Prof. Meera Deshmukh', room: 'Room 104' },
        Saturday: { subject: 'Project Seminar', teacher: 'Prof. Vikram Joshi', room: 'Seminar Hall' },
      },
    },
    {
      id: 'slot-4',
      time: '12:20 PM - 01:20 PM',
      type: 'class',
      slots: {
        Monday: { subject: 'Operating Systems', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
        Tuesday: { subject: 'Data Structures', teacher: 'Dr. Rajesh Kulkarni', room: 'Room 101' },
        Wednesday: { subject: 'Computer Networks', teacher: 'Prof. Arjun Sen', room: 'Room 105' },
        Thursday: { subject: 'Web Technologies', teacher: 'Prof. Vikram Joshi', room: 'Lab 02' },
        Friday: { subject: 'Operating Systems', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
        Saturday: { subject: 'Academic Counseling', teacher: 'Dr. Sunita Rao', room: 'Room 102' },
      },
    },
    {
      id: 'break-2',
      time: '01:20 PM - 02:00 PM',
      type: 'break',
      label: 'Lunch Break (40 mins)',
    },
    {
      id: 'slot-5',
      time: '02:00 PM - 03:00 PM',
      type: 'class',
      slots: {
        Monday: { subject: 'Computer Networks', teacher: 'Prof. Arjun Sen', room: 'Room 105' },
        Tuesday: { subject: 'DBMS Lab', teacher: 'Prof. Meera Deshmukh', room: 'Lab 03' },
        Wednesday: { subject: 'Web Design Workshop', teacher: 'Prof. Vikram Joshi', room: 'Lab 02' },
        Thursday: { subject: 'Database Management', teacher: 'Prof. Meera Deshmukh', room: 'Room 104' },
        Friday: { subject: 'DSA Problem Solving', teacher: 'Dr. Rajesh Kulkarni', room: 'Lab 01' },
        Saturday: { subject: 'Library / Self Study', teacher: 'Faculty Coordinator', room: 'Central Library' },
      },
    },
  ];

  /* ------------------------------------------------------------------------
     Utility & Storage Helpers
     ------------------------------------------------------------------------ */

  function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function getTodayDateString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getOffsetDateString(daysOffset) {
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function seedInitialDataIfNeeded() {
    if (localStorage.getItem(STORAGE_KEYS.STUDENTS) === null) {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(DEFAULT_STUDENTS));
    }
    if (localStorage.getItem(STORAGE_KEYS.TEACHERS) === null) {
      localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(DEFAULT_TEACHERS));
    }
    if (localStorage.getItem(STORAGE_KEYS.TIMETABLE) === null) {
      localStorage.setItem(STORAGE_KEYS.TIMETABLE, JSON.stringify(DEFAULT_TIMETABLE));
    }
    if (localStorage.getItem(STORAGE_KEYS.ATTENDANCE) === null) {
      const yesterday = getOffsetDateString(-1);
      const seededAttendance = {};
      seededAttendance[yesterday] = {
        'STU-101': 'Present',
        'STU-102': 'Present',
        'STU-103': 'Absent',
        'STU-104': 'Present',
        'STU-105': 'Present',
        'STU-106': 'Present',
      };
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(seededAttendance));
    }
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : cloneData(fallback);
    } catch (_err) {
      return cloneData(fallback);
    }
  }

  function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  function showToast(message, type) {
    const containerId = 'cmsToastContainer';
    let container = document.getElementById(containerId);
    if (!container) {
      container = document.createElement('div');
      container.id = containerId;
      container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      container.style.zIndex = '1080';
      document.body.appendChild(container);
    }

    const iconClass =
      type === 'danger'
        ? 'bi-exclamation-circle-fill text-danger'
        : type === 'warning'
        ? 'bi-info-circle-fill text-warning'
        : 'bi-check-circle-fill text-success';

    const toastEl = document.createElement('div');
    toastEl.className = 'toast align-items-center bg-white border shadow-sm';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2 text-dark fw-medium">
          <i class="bi ${iconClass}"></i>
          <span>${escapeHtml(message)}</span>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;

    container.appendChild(toastEl);

    if (window.bootstrap && window.bootstrap.Toast) {
      const instance = new window.bootstrap.Toast(toastEl, { delay: 3200 });
      toastEl.addEventListener('hidden.bs.toast', function () {
        toastEl.remove();
      });
      instance.show();
    } else {
      setTimeout(function () {
        toastEl.remove();
      }, 3200);
    }
  }

  function openConfirmDeleteModal(message, onConfirm) {
    const modalEl = document.getElementById('cmsConfirmDeleteModal');
    if (!modalEl || !window.bootstrap || !window.bootstrap.Modal) {
      onConfirm();
      return;
    }

    const msgEl = document.getElementById('cmsConfirmDeleteMessage');
    if (msgEl) {
      msgEl.textContent = message;
    }

    const confirmBtn = document.getElementById('cmsConfirmDeleteBtn');
    const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);

    const clonedBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(clonedBtn, confirmBtn);

    clonedBtn.addEventListener('click', function () {
      modalInstance.hide();
      onConfirm();
    });

    modalInstance.show();
  }

  function countWeeklyClasses(timetable) {
    let total = 0;
    timetable.forEach(function (row) {
      if (row.type === 'class' && row.slots) {
        DAYS_OF_WEEK.forEach(function (day) {
          if (row.slots[day] && row.slots[day].subject) {
            total += 1;
          }
        });
      }
    });
    return total;
  }

  /* ------------------------------------------------------------------------
     Page 1: Homepage Initializer
     ------------------------------------------------------------------------ */

  function initHomePage() {
    const students = readStorage(STORAGE_KEYS.STUDENTS, []);
    const teachers = readStorage(STORAGE_KEYS.TEACHERS, []);
    const attendance = readStorage(STORAGE_KEYS.ATTENDANCE, {});
    const timetable = readStorage(STORAGE_KEYS.TIMETABLE, DEFAULT_TIMETABLE);

    const today = getTodayDateString();
    const todayRecord = attendance[today] || null;

    const studentCountEl = document.getElementById('homeTotalStudents');
    const teacherCountEl = document.getElementById('homeTotalTeachers');
    const attendanceRateEl = document.getElementById('homeAttendanceRate');
    const attendanceMetaEl = document.getElementById('homeAttendanceMeta');
    const timetableCountEl = document.getElementById('homeWeeklyClasses');

    if (studentCountEl) studentCountEl.textContent = String(students.length);
    if (teacherCountEl) teacherCountEl.textContent = String(teachers.length);

    if (attendanceRateEl && attendanceMetaEl) {
      if (todayRecord && students.length > 0) {
        let present = 0;
        students.forEach(function (s) {
          if (todayRecord[s.id] === 'Present') present += 1;
        });
        const pct = Math.round((present / students.length) * 100);
        attendanceRateEl.textContent = pct + '%';
        attendanceMetaEl.textContent = present + ' of ' + students.length + ' present today';
      } else {
        const dates = Object.keys(attendance).sort().reverse();
        if (dates.length > 0 && students.length > 0) {
          const latest = attendance[dates[0]];
          let present = 0;
          students.forEach(function (s) {
            if (latest[s.id] === 'Present') present += 1;
          });
          const pct = Math.round((present / students.length) * 100);
          attendanceRateEl.textContent = pct + '%';
          attendanceMetaEl.textContent = 'Latest log (' + formatDisplayDate(dates[0]) + ')';
        } else {
          attendanceRateEl.textContent = '0%';
          attendanceMetaEl.textContent = 'No attendance marked yet';
        }
      }
    }

    if (timetableCountEl) {
      timetableCountEl.textContent = String(countWeeklyClasses(timetable));
    }

    const cardStudentsCount = document.getElementById('cardStudentsCount');
    const cardTeachersCount = document.getElementById('cardTeachersCount');
    const cardAttendanceCount = document.getElementById('cardAttendanceCount');
    const cardTimetableCount = document.getElementById('cardTimetableCount');

    if (cardStudentsCount) {
      cardStudentsCount.textContent = students.length + (students.length === 1 ? ' student enrolled' : ' students enrolled');
    }
    if (cardTeachersCount) {
      cardTeachersCount.textContent = teachers.length + (teachers.length === 1 ? ' faculty member' : ' faculty members');
    }
    if (cardAttendanceCount) {
      const logCount = Object.keys(attendance).length;
      cardAttendanceCount.textContent = logCount + (logCount === 1 ? ' day recorded' : ' days recorded');
    }
    if (cardTimetableCount) {
      cardTimetableCount.textContent = DAYS_OF_WEEK.length + ' academic days scheduled';
    }
  }

  /* ------------------------------------------------------------------------
     Page 2: Student Management Module
     ------------------------------------------------------------------------ */

  function initStudentsPage() {
    const form = document.getElementById('studentForm');
    if (!form) return;

    const idInput = document.getElementById('studentId');
    const nameInput = document.getElementById('studentName');
    const ageInput = document.getElementById('studentAge');
    const gradeInput = document.getElementById('studentGrade');
    const emailInput = document.getElementById('studentEmail');

    const formTitle = document.getElementById('studentFormTitle');
    const submitBtn = document.getElementById('studentSubmitBtn');
    const cancelEditBtn = document.getElementById('studentCancelEditBtn');
    const resetBtn = document.getElementById('studentResetBtn');

    const searchInput = document.getElementById('studentSearchInput');
    const gradeFilter = document.getElementById('studentGradeFilter');
    const clearSearchBtn = document.getElementById('studentClearSearchBtn');
    const loadSampleBtn = document.getElementById('studentLoadSampleBtn');

    const tableBody = document.getElementById('studentTableBody');
    const emptyState = document.getElementById('studentEmptyState');
    const tableWrapper = document.getElementById('studentTableWrapper');
    const countLabel = document.getElementById('studentResultCount');

    let editingOriginalId = null;

    function getStudents() {
      return readStorage(STORAGE_KEYS.STUDENTS, []);
    }

    function saveStudents(list) {
      writeStorage(STORAGE_KEYS.STUDENTS, list);
    }

    function clearValidation() {
      [idInput, nameInput, ageInput, gradeInput, emailInput].forEach(function (el) {
        el.classList.remove('is-invalid');
      });
    }

    function setInvalid(el, message) {
      el.classList.add('is-invalid');
      const feedback = el.parentElement.querySelector('.invalid-feedback');
      if (feedback && message) {
        feedback.textContent = message;
      }
    }

    function resetFormMode() {
      editingOriginalId = null;
      form.reset();
      clearValidation();
      idInput.readOnly = false;
      formTitle.textContent = 'Add New Student';
      submitBtn.innerHTML = '<i class="bi bi-plus-lg me-1"></i>Add Student';
      cancelEditBtn.classList.add('d-none');
      renderTable();
    }

    function populateGradeFilter(students) {
      const currentVal = gradeFilter.value;
      const grades = Array.from(
        new Set(
          students
            .map(function (s) {
              return s.grade;
            })
            .filter(Boolean)
        )
      ).sort();

      gradeFilter.innerHTML = '<option value="">All Grades</option>';
      grades.forEach(function (grade) {
        const opt = document.createElement('option');
        opt.value = grade;
        opt.textContent = grade;
        gradeFilter.appendChild(opt);
      });

      if (grades.indexOf(currentVal) !== -1) {
        gradeFilter.value = currentVal;
      }
    }

    function renderTable() {
      const students = getStudents();
      populateGradeFilter(students);

      const query = (searchInput.value || '').trim().toLowerCase();
      const selectedGrade = gradeFilter.value;

      const filtered = students.filter(function (student) {
        const matchesGrade = !selectedGrade || student.grade === selectedGrade;
        const matchesQuery =
          !query ||
          student.id.toLowerCase().indexOf(query) !== -1 ||
          student.name.toLowerCase().indexOf(query) !== -1 ||
          student.grade.toLowerCase().indexOf(query) !== -1 ||
          student.email.toLowerCase().indexOf(query) !== -1;
        return matchesGrade && matchesQuery;
      });

      if (countLabel) {
        countLabel.textContent =
          'Showing ' + filtered.length + ' of ' + students.length + ' students';
      }

      if (filtered.length === 0) {
        tableBody.innerHTML = '';
        tableWrapper.classList.add('d-none');
        emptyState.classList.remove('d-none');
        const emptyMsg = document.getElementById('studentEmptyMessage');
        if (emptyMsg) {
          emptyMsg.textContent =
            students.length === 0
              ? 'No student records found. Use the form to add your first student or load sample data.'
              : 'No students match your current search or grade filter.';
        }
        if (loadSampleBtn) {
          loadSampleBtn.classList.toggle('d-none', students.length > 0);
        }
        return;
      }

      tableWrapper.classList.remove('d-none');
      emptyState.classList.add('d-none');

      tableBody.innerHTML = filtered
        .map(function (student) {
          const isEditing = editingOriginalId === student.id;
          return `
            <tr class="${isEditing ? 'is-editing' : ''}">
              <td class="cms-mono fw-medium">${escapeHtml(student.id)}</td>
              <td class="fw-medium">${escapeHtml(student.name)}</td>
              <td class="tabular-nums">${escapeHtml(student.age)}</td>
              <td>${escapeHtml(student.grade)}</td>
              <td><a href="mailto:${escapeHtml(student.email)}" class="text-decoration-none text-secondary">${escapeHtml(student.email)}</a></td>
              <td class="text-end">
                <div class="d-inline-flex gap-2">
                  <button type="button" class="btn btn-outline-primary btn-table-action js-edit-student" data-id="${escapeHtml(student.id)}">
                    <i class="bi bi-pencil-square me-1"></i>Edit
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-table-action js-delete-student" data-id="${escapeHtml(student.id)}">
                    <i class="bi bi-trash3 me-1"></i>Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearValidation();

      const id = idInput.value.trim();
      const name = nameInput.value.trim();
      const ageVal = ageInput.value.trim();
      const age = Number(ageVal);
      const grade = gradeInput.value.trim();
      const email = emailInput.value.trim();

      const students = getStudents();
      let valid = true;

      if (!id) {
        setInvalid(idInput, 'Student ID is required.');
        valid = false;
      } else if (!editingOriginalId) {
        const duplicate = students.some(function (s) {
          return s.id.toLowerCase() === id.toLowerCase();
        });
        if (duplicate) {
          setInvalid(idInput, 'This Student ID already exists.');
          valid = false;
        }
      }

      if (name.length < 2) {
        setInvalid(nameInput, 'Full name must be at least 2 characters.');
        valid = false;
      }

      if (!ageVal || Number.isNaN(age) || age < 15 || age > 80) {
        setInvalid(ageInput, 'Please enter a valid age between 15 and 80.');
        valid = false;
      }

      if (!grade) {
        setInvalid(gradeInput, 'Grade or class is required.');
        valid = false;
      }

      if (!isValidEmail(email)) {
        setInvalid(emailInput, 'Please enter a valid email address.');
        valid = false;
      }

      if (!valid) return;

      if (editingOriginalId) {
        const index = students.findIndex(function (s) {
          return s.id === editingOriginalId;
        });
        if (index !== -1) {
          students[index] = { id: editingOriginalId, name: name, age: age, grade: grade, email: email };
          saveStudents(students);
          showToast('Updated student record for ' + name + '.', 'success');
        }
        resetFormMode();
      } else {
        students.unshift({ id: id, name: name, age: age, grade: grade, email: email });
        saveStudents(students);
        showToast('Added student ' + name + ' (' + id + ').', 'success');
        resetFormMode();
      }
    });

    tableBody.addEventListener('click', function (event) {
      const editBtn = event.target.closest('.js-edit-student');
      if (editBtn) {
        const targetId = editBtn.getAttribute('data-id');
        const students = getStudents();
        const student = students.find(function (s) {
          return s.id === targetId;
        });
        if (!student) return;

        editingOriginalId = student.id;
        clearValidation();
        idInput.value = student.id;
        idInput.readOnly = true;
        nameInput.value = student.name;
        ageInput.value = student.age;
        gradeInput.value = student.grade;
        emailInput.value = student.email;

        formTitle.textContent = 'Edit Student (' + student.id + ')';
        submitBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Update Student';
        cancelEditBtn.classList.remove('d-none');
        renderTable();
        nameInput.focus();
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      const deleteBtn = event.target.closest('.js-delete-student');
      if (deleteBtn) {
        const targetId = deleteBtn.getAttribute('data-id');
        const students = getStudents();
        const student = students.find(function (s) {
          return s.id === targetId;
        });
        if (!student) return;

        openConfirmDeleteModal(
          'Are you sure you want to delete student "' + student.name + '" (' + student.id + ')? This action cannot be undone.',
          function () {
            const updated = getStudents().filter(function (s) {
              return s.id !== targetId;
            });
            saveStudents(updated);
            if (editingOriginalId === targetId) {
              resetFormMode();
            } else {
              renderTable();
            }
            showToast('Deleted student ' + student.name + '.', 'warning');
          }
        );
      }
    });

    cancelEditBtn.addEventListener('click', resetFormMode);

    resetBtn.addEventListener('click', function () {
      if (editingOriginalId) {
        resetFormMode();
      } else {
        clearValidation();
      }
    });

    searchInput.addEventListener('input', renderTable);
    gradeFilter.addEventListener('change', renderTable);

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        gradeFilter.value = '';
        renderTable();
      });
    }

    if (loadSampleBtn) {
      loadSampleBtn.addEventListener('click', function () {
        saveStudents(cloneData(DEFAULT_STUDENTS));
        renderTable();
        showToast('Loaded sample student records.', 'success');
      });
    }

    renderTable();
  }

  /* ------------------------------------------------------------------------
     Page 3: Teacher Management Module
     ------------------------------------------------------------------------ */

  function initTeachersPage() {
    const form = document.getElementById('teacherForm');
    if (!form) return;

    const idInput = document.getElementById('teacherId');
    const nameInput = document.getElementById('teacherName');
    const subjectInput = document.getElementById('teacherSubject');
    const emailInput = document.getElementById('teacherEmail');

    const formTitle = document.getElementById('teacherFormTitle');
    const submitBtn = document.getElementById('teacherSubmitBtn');
    const cancelEditBtn = document.getElementById('teacherCancelEditBtn');
    const resetBtn = document.getElementById('teacherResetBtn');

    const searchInput = document.getElementById('teacherSearchInput');
    const subjectFilter = document.getElementById('teacherSubjectFilter');
    const clearSearchBtn = document.getElementById('teacherClearSearchBtn');
    const loadSampleBtn = document.getElementById('teacherLoadSampleBtn');

    const tableBody = document.getElementById('teacherTableBody');
    const emptyState = document.getElementById('teacherEmptyState');
    const tableWrapper = document.getElementById('teacherTableWrapper');
    const countLabel = document.getElementById('teacherResultCount');

    let editingOriginalId = null;

    function getTeachers() {
      return readStorage(STORAGE_KEYS.TEACHERS, []);
    }

    function saveTeachers(list) {
      writeStorage(STORAGE_KEYS.TEACHERS, list);
    }

    function clearValidation() {
      [idInput, nameInput, subjectInput, emailInput].forEach(function (el) {
        el.classList.remove('is-invalid');
      });
    }

    function setInvalid(el, message) {
      el.classList.add('is-invalid');
      const feedback = el.parentElement.querySelector('.invalid-feedback');
      if (feedback && message) {
        feedback.textContent = message;
      }
    }

    function resetFormMode() {
      editingOriginalId = null;
      form.reset();
      clearValidation();
      idInput.readOnly = false;
      formTitle.textContent = 'Add New Teacher';
      submitBtn.innerHTML = '<i class="bi bi-plus-lg me-1"></i>Add Teacher';
      cancelEditBtn.classList.add('d-none');
      renderTable();
    }

    function populateSubjectFilter(teachers) {
      const currentVal = subjectFilter.value;
      const subjects = Array.from(
        new Set(
          teachers
            .map(function (t) {
              return t.subject;
            })
            .filter(Boolean)
        )
      ).sort();

      subjectFilter.innerHTML = '<option value="">All Subjects</option>';
      subjects.forEach(function (subject) {
        const opt = document.createElement('option');
        opt.value = subject;
        opt.textContent = subject;
        subjectFilter.appendChild(opt);
      });

      if (subjects.indexOf(currentVal) !== -1) {
        subjectFilter.value = currentVal;
      }
    }

    function renderTable() {
      const teachers = getTeachers();
      populateSubjectFilter(teachers);

      const query = (searchInput.value || '').trim().toLowerCase();
      const selectedSubject = subjectFilter.value;

      const filtered = teachers.filter(function (teacher) {
        const matchesSubject = !selectedSubject || teacher.subject === selectedSubject;
        const matchesQuery =
          !query ||
          teacher.id.toLowerCase().indexOf(query) !== -1 ||
          teacher.name.toLowerCase().indexOf(query) !== -1 ||
          teacher.subject.toLowerCase().indexOf(query) !== -1 ||
          teacher.email.toLowerCase().indexOf(query) !== -1;
        return matchesSubject && matchesQuery;
      });

      if (countLabel) {
        countLabel.textContent =
          'Showing ' + filtered.length + ' of ' + teachers.length + ' teachers';
      }

      if (filtered.length === 0) {
        tableBody.innerHTML = '';
        tableWrapper.classList.add('d-none');
        emptyState.classList.remove('d-none');
        const emptyMsg = document.getElementById('teacherEmptyMessage');
        if (emptyMsg) {
          emptyMsg.textContent =
            teachers.length === 0
              ? 'No faculty records found. Use the form to add a teacher or load sample data.'
              : 'No teachers match your current search or subject filter.';
        }
        if (loadSampleBtn) {
          loadSampleBtn.classList.toggle('d-none', teachers.length > 0);
        }
        return;
      }

      tableWrapper.classList.remove('d-none');
      emptyState.classList.add('d-none');

      tableBody.innerHTML = filtered
        .map(function (teacher) {
          const isEditing = editingOriginalId === teacher.id;
          return `
            <tr class="${isEditing ? 'is-editing' : ''}">
              <td class="cms-mono fw-medium">${escapeHtml(teacher.id)}</td>
              <td class="fw-medium">${escapeHtml(teacher.name)}</td>
              <td>${escapeHtml(teacher.subject)}</td>
              <td><a href="mailto:${escapeHtml(teacher.email)}" class="text-decoration-none text-secondary">${escapeHtml(teacher.email)}</a></td>
              <td class="text-end">
                <div class="d-inline-flex gap-2">
                  <button type="button" class="btn btn-outline-primary btn-table-action js-edit-teacher" data-id="${escapeHtml(teacher.id)}">
                    <i class="bi bi-pencil-square me-1"></i>Edit
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-table-action js-delete-teacher" data-id="${escapeHtml(teacher.id)}">
                    <i class="bi bi-trash3 me-1"></i>Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearValidation();

      const id = idInput.value.trim();
      const name = nameInput.value.trim();
      const subject = subjectInput.value.trim();
      const email = emailInput.value.trim();

      const teachers = getTeachers();
      let valid = true;

      if (!id) {
        setInvalid(idInput, 'Teacher ID is required.');
        valid = false;
      } else if (!editingOriginalId) {
        const duplicate = teachers.some(function (t) {
          return t.id.toLowerCase() === id.toLowerCase();
        });
        if (duplicate) {
          setInvalid(idInput, 'This Teacher ID already exists.');
          valid = false;
        }
      }

      if (name.length < 2) {
        setInvalid(nameInput, 'Teacher name must be at least 2 characters.');
        valid = false;
      }

      if (!subject) {
        setInvalid(subjectInput, 'Subject specialization is required.');
        valid = false;
      }

      if (!isValidEmail(email)) {
        setInvalid(emailInput, 'Please enter a valid email address.');
        valid = false;
      }

      if (!valid) return;

      if (editingOriginalId) {
        const index = teachers.findIndex(function (t) {
          return t.id === editingOriginalId;
        });
        if (index !== -1) {
          teachers[index] = {
            id: editingOriginalId,
            name: name,
            subject: subject,
            email: email,
          };
          saveTeachers(teachers);
          showToast('Updated faculty record for ' + name + '.', 'success');
        }
        resetFormMode();
      } else {
        teachers.unshift({ id: id, name: name, subject: subject, email: email });
        saveTeachers(teachers);
        showToast('Added teacher ' + name + ' (' + id + ').', 'success');
        resetFormMode();
      }
    });

    tableBody.addEventListener('click', function (event) {
      const editBtn = event.target.closest('.js-edit-teacher');
      if (editBtn) {
        const targetId = editBtn.getAttribute('data-id');
        const teachers = getTeachers();
        const teacher = teachers.find(function (t) {
          return t.id === targetId;
        });
        if (!teacher) return;

        editingOriginalId = teacher.id;
        clearValidation();
        idInput.value = teacher.id;
        idInput.readOnly = true;
        nameInput.value = teacher.name;
        subjectInput.value = teacher.subject;
        emailInput.value = teacher.email;

        formTitle.textContent = 'Edit Teacher (' + teacher.id + ')';
        submitBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Update Teacher';
        cancelEditBtn.classList.remove('d-none');
        renderTable();
        nameInput.focus();
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      const deleteBtn = event.target.closest('.js-delete-teacher');
      if (deleteBtn) {
        const targetId = deleteBtn.getAttribute('data-id');
        const teachers = getTeachers();
        const teacher = teachers.find(function (t) {
          return t.id === targetId;
        });
        if (!teacher) return;

        openConfirmDeleteModal(
          'Are you sure you want to delete teacher "' + teacher.name + '" (' + teacher.id + ')?',
          function () {
            const updated = getTeachers().filter(function (t) {
              return t.id !== targetId;
            });
            saveTeachers(updated);
            if (editingOriginalId === targetId) {
              resetFormMode();
            } else {
              renderTable();
            }
            showToast('Deleted teacher ' + teacher.name + '.', 'warning');
          }
        );
      }
    });

    cancelEditBtn.addEventListener('click', resetFormMode);

    resetBtn.addEventListener('click', function () {
      if (editingOriginalId) {
        resetFormMode();
      } else {
        clearValidation();
      }
    });

    searchInput.addEventListener('input', renderTable);
    subjectFilter.addEventListener('change', renderTable);

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        subjectFilter.value = '';
        renderTable();
      });
    }

    if (loadSampleBtn) {
      loadSampleBtn.addEventListener('click', function () {
        saveTeachers(cloneData(DEFAULT_TEACHERS));
        renderTable();
        showToast('Loaded sample teacher records.', 'success');
      });
    }

    renderTable();
  }

  /* ------------------------------------------------------------------------
     Page 4: Attendance Management Module
     ------------------------------------------------------------------------ */

  function initAttendancePage() {
    const dateInput = document.getElementById('attendanceDate');
    if (!dateInput) return;

    const searchInput = document.getElementById('attendanceSearchInput');
    const markAllPresentBtn = document.getElementById('markAllPresentBtn');
    const markAllAbsentBtn = document.getElementById('markAllAbsentBtn');
    const saveAttendanceBtn = document.getElementById('saveAttendanceBtn');
    const clearSelectionBtn = document.getElementById('clearAttendanceBtn');

    const tableBody = document.getElementById('attendanceTableBody');
    const tableWrapper = document.getElementById('attendanceTableWrapper');
    const emptyState = document.getElementById('attendanceEmptyState');

    const sumTotalEl = document.getElementById('summaryTotalStudents');
    const sumPresentEl = document.getElementById('summaryPresentCount');
    const sumAbsentEl = document.getElementById('summaryAbsentCount');
    const sumRateEl = document.getElementById('summaryAttendanceRate');
    const sumProgressEl = document.getElementById('summaryAttendanceProgress');
    const selectedDateLabel = document.getElementById('attendanceSelectedDateLabel');

    const historyBody = document.getElementById('attendanceHistoryBody');
    const historyEmpty = document.getElementById('attendanceHistoryEmpty');

    dateInput.value = getTodayDateString();

    let draftMap = {};

    function getStudents() {
      return readStorage(STORAGE_KEYS.STUDENTS, []);
    }

    function getAttendanceStore() {
      return readStorage(STORAGE_KEYS.ATTENDANCE, {});
    }

    function saveAttendanceStore(store) {
      writeStorage(STORAGE_KEYS.ATTENDANCE, store);
    }

    function loadDateDraft(dateStr) {
      const store = getAttendanceStore();
      draftMap = cloneData(store[dateStr] || {});
      if (selectedDateLabel) {
        selectedDateLabel.textContent = formatDisplayDate(dateStr);
      }
      renderAttendanceTable();
      updateSummary();
    }

    function updateSummary() {
      const students = getStudents();
      const total = students.length;
      let present = 0;
      let absent = 0;

      students.forEach(function (s) {
        if (draftMap[s.id] === 'Present') present += 1;
        else if (draftMap[s.id] === 'Absent') absent += 1;
      });

      const rate = total > 0 ? Math.round((present / total) * 100) : 0;

      if (sumTotalEl) sumTotalEl.textContent = String(total);
      if (sumPresentEl) sumPresentEl.textContent = String(present);
      if (sumAbsentEl) sumAbsentEl.textContent = String(absent);
      if (sumRateEl) sumRateEl.textContent = rate + '%';
      if (sumProgressEl) {
        sumProgressEl.style.width = rate + '%';
        sumProgressEl.setAttribute('aria-valuenow', String(rate));
      }
    }

    function renderStatusBadge(status) {
      if (status === 'Present') {
        return '<span class="cms-status-text is-present"><i class="bi bi-check-circle-fill"></i>Present</span>';
      }
      if (status === 'Absent') {
        return '<span class="cms-status-text is-absent"><i class="bi bi-x-circle-fill"></i>Absent</span>';
      }
      return '<span class="cms-status-text is-unmarked"><i class="bi bi-dash-circle"></i>Unmarked</span>';
    }

    function renderAttendanceTable() {
      const students = getStudents();
      const query = (searchInput.value || '').trim().toLowerCase();

      const filtered = students.filter(function (s) {
        return (
          !query ||
          s.id.toLowerCase().indexOf(query) !== -1 ||
          s.name.toLowerCase().indexOf(query) !== -1 ||
          s.grade.toLowerCase().indexOf(query) !== -1
        );
      });

      if (students.length === 0 || filtered.length === 0) {
        tableBody.innerHTML = '';
        tableWrapper.classList.add('d-none');
        emptyState.classList.remove('d-none');
        const emptyText = document.getElementById('attendanceEmptyText');
        const goStudentsBtn = document.getElementById('attendanceGoStudentsBtn');
        if (students.length === 0) {
          if (emptyText) {
            emptyText.textContent = 'No students are enrolled yet. Add students first to mark attendance.';
          }
          if (goStudentsBtn) goStudentsBtn.classList.remove('d-none');
        } else {
          if (emptyText) {
            emptyText.textContent = 'No students match your search query.';
          }
          if (goStudentsBtn) goStudentsBtn.classList.add('d-none');
        }
        return;
      }

      tableWrapper.classList.remove('d-none');
      emptyState.classList.add('d-none');

      tableBody.innerHTML = filtered
        .map(function (student) {
          const status = draftMap[student.id] || '';
          return `
            <tr>
              <td class="cms-mono fw-medium">${escapeHtml(student.id)}</td>
              <td class="fw-medium">${escapeHtml(student.name)}</td>
              <td>${escapeHtml(student.grade)}</td>
              <td>
                <div class="btn-group cms-att-toggle" role="group" aria-label="Mark attendance for ${escapeHtml(student.name)}">
                  <button type="button"
                    class="btn btn-outline-success cms-att-btn-present js-mark-attendance ${status === 'Present' ? 'active' : ''}"
                    data-id="${escapeHtml(student.id)}"
                    data-status="Present"
                    aria-pressed="${status === 'Present' ? 'true' : 'false'}">
                    <i class="bi bi-check2 me-1"></i>Present
                  </button>
                  <button type="button"
                    class="btn btn-outline-danger cms-att-btn-absent js-mark-attendance ${status === 'Absent' ? 'active' : ''}"
                    data-id="${escapeHtml(student.id)}"
                    data-status="Absent"
                    aria-pressed="${status === 'Absent' ? 'true' : 'false'}">
                    <i class="bi bi-x-lg me-1"></i>Absent
                  </button>
                </div>
              </td>
              <td>${renderStatusBadge(status)}</td>
            </tr>
          `;
        })
        .join('');
    }

    function renderHistoryTable() {
      const store = getAttendanceStore();
      const students = getStudents();
      const dates = Object.keys(store).sort().reverse();

      if (dates.length === 0) {
        historyBody.innerHTML = '';
        historyEmpty.classList.remove('d-none');
        return;
      }

      historyEmpty.classList.add('d-none');

      historyBody.innerHTML = dates
        .map(function (dateKey) {
          const record = store[dateKey] || {};
          const keys = Object.keys(record);
          let present = 0;
          let absent = 0;

          if (students.length > 0) {
            students.forEach(function (s) {
              if (record[s.id] === 'Present') present += 1;
              else if (record[s.id] === 'Absent') absent += 1;
            });
          } else {
            keys.forEach(function (k) {
              if (record[k] === 'Present') present += 1;
              else if (record[k] === 'Absent') absent += 1;
            });
          }

          const denom = present + absent || students.length || 1;
          const pct = Math.round((present / denom) * 100);
          const isSelected = dateKey === dateInput.value;

          return `
            <tr class="${isSelected ? 'is-editing' : ''}">
              <td class="fw-medium">${escapeHtml(formatDisplayDate(dateKey))} <span class="cms-mono text-secondary small">(${escapeHtml(dateKey)})</span></td>
              <td class="tabular-nums text-success fw-semibold">${present}</td>
              <td class="tabular-nums text-danger fw-semibold">${absent}</td>
              <td class="tabular-nums">${present + absent}</td>
              <td class="tabular-nums fw-semibold">${pct}%</td>
              <td class="text-end">
                <div class="d-inline-flex gap-2">
                  <button type="button" class="btn btn-outline-primary btn-table-action js-load-attendance-date" data-date="${escapeHtml(dateKey)}">
                    Load
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-table-action js-delete-attendance-date" data-date="${escapeHtml(dateKey)}">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    tableBody.addEventListener('click', function (event) {
      const btn = event.target.closest('.js-mark-attendance');
      if (!btn) return;

      const studentId = btn.getAttribute('data-id');
      const status = btn.getAttribute('data-status');
      draftMap[studentId] = status;
      renderAttendanceTable();
      updateSummary();
    });

    dateInput.addEventListener('change', function () {
      if (!dateInput.value) {
        dateInput.value = getTodayDateString();
      }
      loadDateDraft(dateInput.value);
      renderHistoryTable();
    });

    searchInput.addEventListener('input', renderAttendanceTable);

    markAllPresentBtn.addEventListener('click', function () {
      const students = getStudents();
      if (students.length === 0) return;
      students.forEach(function (s) {
        draftMap[s.id] = 'Present';
      });
      renderAttendanceTable();
      updateSummary();
      showToast('Marked all ' + students.length + ' students as Present (click Save Attendance to store).', 'success');
    });

    markAllAbsentBtn.addEventListener('click', function () {
      const students = getStudents();
      if (students.length === 0) return;
      students.forEach(function (s) {
        draftMap[s.id] = 'Absent';
      });
      renderAttendanceTable();
      updateSummary();
      showToast('Marked all ' + students.length + ' students as Absent (click Save Attendance to store).', 'warning');
    });

    clearSelectionBtn.addEventListener('click', function () {
      draftMap = {};
      renderAttendanceTable();
      updateSummary();
    });

    saveAttendanceBtn.addEventListener('click', function () {
      const students = getStudents();
      if (students.length === 0) {
        showToast('Add students before saving attendance.', 'warning');
        return;
      }
      const dateStr = dateInput.value || getTodayDateString();
      const markedCount = students.filter(function (s) {
        return draftMap[s.id] === 'Present' || draftMap[s.id] === 'Absent';
      }).length;

      if (markedCount === 0) {
        showToast('Please mark Present or Absent for at least one student.', 'warning');
        return;
      }

      const store = getAttendanceStore();
      store[dateStr] = cloneData(draftMap);
      saveAttendanceStore(store);
      renderHistoryTable();
      showToast('Attendance saved for ' + formatDisplayDate(dateStr) + '.', 'success');
    });

    historyBody.addEventListener('click', function (event) {
      const loadBtn = event.target.closest('.js-load-attendance-date');
      if (loadBtn) {
        const targetDate = loadBtn.getAttribute('data-date');
        dateInput.value = targetDate;
        loadDateDraft(targetDate);
        renderHistoryTable();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const deleteBtn = event.target.closest('.js-delete-attendance-date');
      if (deleteBtn) {
        const targetDate = deleteBtn.getAttribute('data-date');
        openConfirmDeleteModal(
          'Delete the saved attendance log for ' + formatDisplayDate(targetDate) + '?',
          function () {
            const store = getAttendanceStore();
            delete store[targetDate];
            saveAttendanceStore(store);
            if (dateInput.value === targetDate) {
              loadDateDraft(targetDate);
            }
            renderHistoryTable();
            showToast('Removed attendance log for ' + formatDisplayDate(targetDate) + '.', 'warning');
          }
        );
      }
    });

    loadDateDraft(dateInput.value);
    renderHistoryTable();
  }

  /* ------------------------------------------------------------------------
     Page 5: Timetable Management Module
     ------------------------------------------------------------------------ */

  function initTimetablePage() {
    const tableHead = document.getElementById('timetableHead');
    const tableBody = document.getElementById('timetableBody');
    if (!tableHead || !tableBody) return;

    const filterGroup = document.getElementById('timetableDayFilter');
    const resetBtn = document.getElementById('resetTimetableBtn');
    const printBtn = document.getElementById('printTimetableBtn');

    const editModalEl = document.getElementById('editTimetableModal');
    const editForm = document.getElementById('editTimetableForm');
    const slotMetaLabel = document.getElementById('editSlotMetaLabel');
    const slotRowInput = document.getElementById('editSlotRowId');
    const slotDayInput = document.getElementById('editSlotDay');
    const slotSubjectInput = document.getElementById('editSlotSubject');
    const slotTeacherInput = document.getElementById('editSlotTeacher');
    const slotRoomInput = document.getElementById('editSlotRoom');
    const teacherDatalist = document.getElementById('timetableTeacherOptions');

    let selectedDay = 'All';

    function getTimetable() {
      return readStorage(STORAGE_KEYS.TIMETABLE, DEFAULT_TIMETABLE);
    }

    function saveTimetable(data) {
      writeStorage(STORAGE_KEYS.TIMETABLE, data);
    }

    function getTodayName() {
      const idx = new Date().getDay();
      if (idx >= 1 && idx <= 6) {
        return DAYS_OF_WEEK[idx - 1];
      }
      return '';
    }

    function populateTeacherSuggestions() {
      if (!teacherDatalist) return;
      const teachers = readStorage(STORAGE_KEYS.TEACHERS, []);
      teacherDatalist.innerHTML = teachers
        .map(function (t) {
          return '<option value="' + escapeHtml(t.name) + '"></option>';
        })
        .join('');
    }

    function renderTimetable() {
      const rows = getTimetable();
      const visibleDays = selectedDay === 'All' ? DAYS_OF_WEEK : [selectedDay];
      const todayName = getTodayName();

      tableHead.innerHTML =
        '<tr>' +
        '<th scope="col">Time</th>' +
        visibleDays
          .map(function (day) {
            const isToday = day === todayName;
            return (
              '<th scope="col" class="' +
              (isToday ? 'is-today-col' : '') +
              '">' +
              escapeHtml(day) +
              (isToday ? ' <span class="fw-normal small">(Today)</span>' : '') +
              '</th>'
            );
          })
          .join('') +
        '</tr>';

      tableBody.innerHTML = rows
        .map(function (row) {
          if (row.type === 'break') {
            return `
              <tr class="cms-break-row">
                <td class="cms-mono">${escapeHtml(row.time)}</td>
                <td colspan="${visibleDays.length}">
                  <i class="bi bi-cup-hot me-2"></i>${escapeHtml(row.label)}
                </td>
              </tr>
            `;
          }

          return (
            '<tr>' +
            '<td class="cms-mono">' +
            escapeHtml(row.time) +
            '</td>' +
            visibleDays
              .map(function (day) {
                const cell = (row.slots && row.slots[day]) || {
                  subject: 'Free Period',
                  teacher: '—',
                  room: '—',
                };
                const isToday = day === todayName;
                return `
                  <td class="cms-slot-cell ${isToday ? 'is-today-col' : ''}">
                    <div class="d-flex justify-content-between align-items-start gap-1">
                      <div class="cms-slot-subject">${escapeHtml(cell.subject)}</div>
                      <button type="button"
                        class="cms-slot-edit-btn js-edit-slot cms-no-print"
                        data-row-id="${escapeHtml(row.id)}"
                        data-day="${escapeHtml(day)}"
                        title="Edit ${escapeHtml(day)} slot"
                        aria-label="Edit ${escapeHtml(day)} ${escapeHtml(row.time)}">
                        <i class="bi bi-pencil"></i>
                      </button>
                    </div>
                    <div class="cms-slot-meta">${escapeHtml(cell.teacher)}</div>
                    <div class="cms-slot-meta cms-mono">${escapeHtml(cell.room)}</div>
                  </td>
                `;
              })
              .join('') +
            '</tr>'
          );
        })
        .join('');
    }

    if (filterGroup) {
      filterGroup.addEventListener('click', function (event) {
        const btn = event.target.closest('button[data-day]');
        if (!btn) return;
        selectedDay = btn.getAttribute('data-day');
        filterGroup.querySelectorAll('button[data-day]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderTimetable();
      });
    }

    tableBody.addEventListener('click', function (event) {
      const btn = event.target.closest('.js-edit-slot');
      if (!btn || !editModalEl || !window.bootstrap) return;

      const rowId = btn.getAttribute('data-row-id');
      const day = btn.getAttribute('data-day');
      const rows = getTimetable();
      const row = rows.find(function (r) {
        return r.id === rowId;
      });
      if (!row || !row.slots) return;

      const slot = row.slots[day] || { subject: '', teacher: '', room: '' };
      populateTeacherSuggestions();

      slotRowInput.value = rowId;
      slotDayInput.value = day;
      slotSubjectInput.value = slot.subject;
      slotTeacherInput.value = slot.teacher;
      slotRoomInput.value = slot.room;
      if (slotMetaLabel) {
        slotMetaLabel.textContent = day + ' · ' + row.time;
      }

      const modal = window.bootstrap.Modal.getOrCreateInstance(editModalEl);
      modal.show();
    });

    if (editForm) {
      editForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const rowId = slotRowInput.value;
        const day = slotDayInput.value;
        const subject = slotSubjectInput.value.trim();
        const teacher = slotTeacherInput.value.trim();
        const room = slotRoomInput.value.trim();

        if (!subject || !teacher) {
          showToast('Subject and Teacher are required.', 'warning');
          return;
        }

        const rows = getTimetable();
        const row = rows.find(function (r) {
          return r.id === rowId;
        });
        if (row && row.slots) {
          row.slots[day] = {
            subject: subject,
            teacher: teacher,
            room: room || 'Room TBA',
          };
          saveTimetable(rows);
          renderTimetable();
          showToast('Updated ' + day + ' timetable slot.', 'success');
        }

        if (window.bootstrap) {
          window.bootstrap.Modal.getOrCreateInstance(editModalEl).hide();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        openConfirmDeleteModal(
          'Restore the default academic timetable? Any custom edits to class slots will be reset.',
          function () {
            saveTimetable(cloneData(DEFAULT_TIMETABLE));
            renderTimetable();
            showToast('Restored default academic timetable.', 'success');
          }
        );
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    renderTimetable();
  }

  /* ------------------------------------------------------------------------
     Bootstrap Application Initialization
     ------------------------------------------------------------------------ */

  document.addEventListener('DOMContentLoaded', function () {
    seedInitialDataIfNeeded();

    const page = document.body.getAttribute('data-page');
    if (page === 'home') initHomePage();
    else if (page === 'students') initStudentsPage();
    else if (page === 'teachers') initTeachersPage();
    else if (page === 'attendance') initAttendancePage();
    else if (page === 'timetable') initTimetablePage();
  });
})();
