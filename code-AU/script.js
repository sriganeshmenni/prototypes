document.addEventListener('DOMContentLoaded', () => {
    // --- Mock Data for All Functionalities ---
    const MOCK_DATA = {
        student: {
            id: 'CSE21-007',
            name: 'Ganesh Kumar',
            branch: 'CSE',
            year: '3rd Year',
            metrics: {
                contestsAttended: 12,
                problemSolved: 345,
                classParticipation: '75%',
                departmentRank: '1st'
            },
            profiles: [
                { name: 'LeetCode', handle: 'ganesh-k-99', url: '#' },
                { name: 'CodeChef', handle: 'ganesh_kr', url: '#' },
                { name: 'Code 360', handle: 'ganesh_c360', url: '#' },
                { name: 'GitHub', handle: 'Ganesh-Dev', url: '#' }
            ],
            recentContests: [
                { name: 'CodeChef Starters 101', rank: '#256', status: 'Attended' },
                { name: 'LeetCode Weekly Contest 392', rank: '#450', status: 'Attended' },
                { name: 'Code 360 Contest 2024', rank: '#32', status: 'Attended' },
                { name: 'CodeForces Round #827 (Div. 4)', rank: 'N/A', status: 'Not Attended' }
            ],
            calendar: {
                upcoming: [
                    { name: 'CodeChef Long Challenge', date: 'Oct 1, 2024, 8:00 PM', platform: 'CodeChef' },
                    { name: 'LeetCode Biweekly Contest 105', date: 'Sep 28, 2024, 7:30 PM', platform: 'LeetCode' }
                ],
                past: [
                    { name: 'CodeChef Starters 101', date: 'Sep 22, 2024', attended: true, platform: 'CodeChef' },
                    { name: 'LeetCode Weekly Contest 392', date: 'Sep 21, 2024', attended: true, platform: 'LeetCode' },
                    { name: 'CodeForces Round #827 (Div. 4)', date: 'Sep 20, 2024', attended: false, platform: 'CodeForces' }
                ]
            },
            githubProjects: [
                { title: 'Portfolio Website', url: '#', description: 'A personal portfolio site showcasing my skills. Built with HTML, CSS, and JavaScript.' },
                { title: 'E-commerce Backend API', url: '#', description: 'A RESTful API for an online store, built with Python and Django. Manages products, orders, and user authentication.' },
                { title: 'Data Analysis Scripts', url: '#', description: 'A collection of Python scripts for data cleaning and analysis of college placement data.' }
            ]
        },
        faculty: [
            { id: 'CSE21-007', name: 'Ganesh Kumar', branch: 'CSE', contestsAttended: 12, githubCommits: 18, attendedLast: true },
            { id: 'AIML21-015', name: 'Priya Sharma', branch: 'AIML', contestsAttended: 10, githubCommits: 22, attendedLast: true },
            { id: 'CSE21-022', name: 'Rahul Singh', branch: 'CSE', contestsAttended: 4, githubCommits: 5, attendedLast: false },
            { id: 'AIML21-030', name: 'Anjali Reddy', branch: 'AIML', contestsAttended: 7, githubCommits: 15, attendedLast: true },
            { id: 'AIML21-045', name: 'Vishal Rao', branch: 'AIML', contestsAttended: 1, githubCommits: 2, attendedLast: false },
            { id: 'CSE21-050', name: 'Karthik Rao', branch: 'CSE', contestsAttended: 9, githubCommits: 10, attendedLast: true },
        ]
    };

    // --- UI Elements and State ---
    const roleToggle = document.getElementById('role-toggle');
    const studentViewContainer = document.getElementById('student-view-container');
    const facultyViewContainer = document.getElementById('faculty-view-container');
    const userRoleLabel = document.getElementById('user-role-label');
    const tabs = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // --- Functions to Render Student View Data ---
    function renderStudentDashboard() {
        const data = MOCK_DATA.student.metrics;
        document.getElementById('contests-attended').innerText = data.contestsAttended;
        document.getElementById('problem-solved').innerText = data.problemSolved;
        document.getElementById('class-participation').innerText = data.classParticipation;
        document.getElementById('department-rank').innerText = data.departmentRank;

        const progressValue = (data.contestsAttended / 20) * 100; // Example goal of 20 contests
        const progressBar = document.getElementById('student-progress-bar');
        const progressText = document.getElementById('student-progress-text');
        progressBar.style.width = `${progressValue}%`;
        progressText.innerText = `${progressValue.toFixed(0)}% of yearly goal completed`;

        const recentContestsList = document.getElementById('recent-contests-list');
        recentContestsList.innerHTML = '';
        MOCK_DATA.student.recentContests.forEach(contest => {
            const statusClass = contest.status === 'Attended' ? 'text-green-500' : 'text-red-500';
            const iconClass = contest.status === 'Attended' ? 'fa-check-circle' : 'fa-times-circle';
            recentContestsList.innerHTML += `
                <div class="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                    <div class="flex items-center space-x-4">
                        <i class="fas fa-trophy text-orange text-2xl"></i>
                        <div>
                            <h4 class="font-semibold text-gray-800">${contest.name}</h4>
                            <p class="text-sm text-gray-500">Rank: ${contest.rank}</p>
                        </div>
                    </div>
                    <span class="text-sm ${statusClass} font-medium"><i class="fas ${iconClass} mr-1"></i>${contest.status}</span>
                </div>
            `;
        });
    }

    function renderStudentProfiles() {
        const profileList = document.getElementById('profile-list');
        profileList.innerHTML = '';
        MOCK_DATA.student.profiles.forEach(profile => {
            let iconClass = 'fa-user';
            if (profile.name.toLowerCase().includes('leetcode')) iconClass = 'fa-laptop-code';
            else if (profile.name.toLowerCase().includes('codechef')) iconClass = 'fa-rocket';
            else if (profile.name.toLowerCase().includes('github')) iconClass = 'fa-code-branch';

            profileList.innerHTML += `
                <div class="flex items-center space-x-4 p-3 border-b border-gray-200">
                    <i class="fas ${iconClass} text-gray-600 text-3xl"></i>
                    <div>
                        <h4 class="font-semibold text-gray-800">${profile.name}</h4>
                        <p class="text-sm text-gray-500">Handle: ${profile.handle}</p>
                    </div>
                    <a href="${profile.url}" target="_blank" class="ml-auto text-orange font-medium">View</a>
                </div>
            `;
        });
    }

    function renderContestCalendar() {
        const calendarContent = document.getElementById('calendar-content');
        calendarContent.innerHTML = '';
        
        calendarContent.innerHTML += `<h4 class="text-lg font-semibold text-gray-700 mb-3">Upcoming Contests</h4>`;
        MOCK_DATA.student.calendar.upcoming.forEach(contest => {
            calendarContent.innerHTML += `
                <div class="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg mb-2">
                    <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange font-bold text-lg">
                        <i class="fas fa-calendar-plus"></i>
                    </div>
                    <div>
                        <h5 class="font-semibold text-gray-800">${contest.name}</h5>
                        <p class="text-sm text-gray-600">Starts: ${contest.date}</p>
                    </div>
                </div>
            `;
        });

        calendarContent.innerHTML += `<h4 class="text-lg font-semibold text-gray-700 mt-6 mb-3">Past Contests</h4>`;
        MOCK_DATA.student.calendar.past.forEach(contest => {
            const borderClass = contest.attended ? 'border-green-500' : 'border-red-500';
            const iconClass = contest.attended ? 'fa-check-circle' : 'fa-times-circle';
            const iconColorClass = contest.attended ? 'text-green-500' : 'text-red-500';
            calendarContent.innerHTML += `
                <div class="flex items-center space-x-4 p-3 bg-white rounded-lg border-l-4 ${borderClass} mb-2">
                    <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold text-sm">
                        <i class="fas ${iconClass} ${iconColorClass}"></i>
                    </div>
                    <div>
                        <h5 class="font-semibold text-gray-800">${contest.name}</h5>
                        <p class="text-sm text-gray-600">Date: ${contest.date}</p>
                    </div>
                </div>
            `;
        });
    }
    
    function renderProjectShowcase() {
        const showcaseList = document.getElementById('project-showcase-list');
        showcaseList.innerHTML = '';
        MOCK_DATA.student.githubProjects.forEach(project => {
            showcaseList.innerHTML += `
                <div class="bg-gray-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800">${project.title}</h4>
                    <p class="text-sm text-gray-600 mt-1">${project.description}</p>
                    <a href="${project.url}" target="_blank" class="text-orange text-sm font-medium mt-2 block">
                        <i class="fas fa-link mr-1"></i> View Project on GitHub
                    </a>
                </div>
            `;
        });
    }

    // --- Functions to Render Faculty View Data ---
    function renderFacultyDashboard() {
        const totalStudents = MOCK_DATA.faculty.length;
        const totalContests = MOCK_DATA.faculty.reduce((sum, s) => sum + s.contestsAttended, 0);
        const avgAttendanceRate = ((MOCK_DATA.faculty.filter(s => s.attendedLast).length / totalStudents) * 100).toFixed(0);
        
        document.getElementById('total-students').innerText = totalStudents;
        document.getElementById('contest-attendance-rate').innerText = `${avgAttendanceRate}%`;

        renderFacultyTable();
    }
    
    function renderFacultyTable() {
        const tableBody = document.getElementById('student-data-table');
        tableBody.innerHTML = '';
        MOCK_DATA.faculty.forEach(student => {
            const row = document.createElement('tr');
            row.className = 'border-b border-gray-200 hover:bg-gray-100 transition';
            row.innerHTML = `
                <td class="py-3 px-6 whitespace-nowrap">${student.name}</td>
                <td class="py-3 px-6">${student.id}</td>
                <td class="py-3 px-6">${student.branch}</td>
                <td class="py-3 px-6">${student.contestsAttended}</td>
                <td class="py-3 px-6">${student.githubCommits}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    // --- Download Functionality ---
    function downloadCSV(data, filename) {
        const csvRows = [];
        const headers = Object.keys(data[0]);
        csvRows.push(headers.join(','));

        for (const row of data) {
            const values = headers.map(header => {
                const escaped = ('' + row[header]).replace(/"/g, '\\"');
                return `"${escaped}"`;
            });
            csvRows.push(values.join(','));
        }

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // --- Event Listeners and Initial Load ---
    roleToggle.addEventListener('change', () => {
        if (roleToggle.checked) {
            studentViewContainer.classList.add('hidden');
            facultyViewContainer.classList.remove('hidden');
            userRoleLabel.innerText = 'Faculty View';
            renderFacultyDashboard();
        } else {
            studentViewContainer.classList.remove('hidden');
            facultyViewContainer.classList.add('hidden');
            userRoleLabel.innerText = 'Student View';
            renderStudentDashboard();
            renderStudentProfiles();
            renderContestCalendar();
            renderProjectShowcase();
        }
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.add('hidden'));

            tab.classList.add('active');

            const targetTabId = tab.getAttribute('data-tab');
            const targetContent = document.getElementById(targetTabId);
            targetContent.classList.remove('hidden');
            targetContent.classList.add('animated-fade-in');
        });
    });
    
    document.getElementById('download-all-data').addEventListener('click', () => {
        downloadCSV(MOCK_DATA.faculty, 'all_student_data.csv');
    });

    document.getElementById('download-not-attended').addEventListener('click', () => {
        const notAttendedData = MOCK_DATA.faculty.filter(s => !s.attendedLast);
        downloadCSV(notAttendedData, 'not_attended_students.csv');
    });

    // Initial render
    renderStudentDashboard();
    renderStudentProfiles();
    renderContestCalendar();
    renderProjectShowcase();
});
