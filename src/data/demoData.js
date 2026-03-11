// COMRISE Dashboard - Demo Data

export const hiringPipeline = [
  { title: 'Senior Software Engineer', department: 'Engineering', applied: 120, phone: 18, interview: 8, offered: 3, status: 'In Progress' },
  { title: 'IT Project Manager', department: 'IT Operations', applied: 95, phone: 16, interview: 10, offered: 0, status: 'In Progress' },
  { title: 'Data Analyst', department: 'Analytics', applied: 88, phone: 60, interview: 30, offered: 2, status: 'In Progress' },
  { title: 'Business Analyst', department: 'Finance', applied: 68, phone: 10, interview: 6, offered: 0, status: 'On Hold' },
  { title: 'Cloud Architect', department: 'Engineering', applied: 86, phone: 78, interview: 0, offered: 0, status: 'New' },
  { title: 'Full Stack Developer', department: 'Engineering', applied: 88, phone: 83, interview: 60, offered: 5, status: 'In Progress' },
  { title: 'DevOps Engineer', department: 'Engineering', applied: 42, phone: 20, interview: 8, offered: 1, status: 'Completed' },
  { title: 'UX Designer', department: 'Product', applied: 156, phone: 45, interview: 20, offered: 3, status: 'Completed' },
];

export const jobsSummary = {
  total: 133,
  active: 80,
  closed: 15,
  onHold: 20,
  draft: 18,
};

export const tasksData = [
  { title: 'Interview with candidates from software engineer application', time: '9:00 AM - 10:00 AM', date: 'Today', completed: false },
  { title: 'IT Project Manager candidate screening', time: '10:30 AM - 12:00 PM', date: 'Today', completed: false },
  { title: 'Submit freelance recruitment result', time: '1:30 PM - 2:00 PM', date: 'Today', completed: true },
  { title: 'Make new career vacancy posting', time: '2:00 PM - 4:00 PM', date: 'Today', completed: false },
  { title: 'Conduct test for Cloud Architect candidates', time: '4:30 PM - 6:00 PM', date: 'Today', completed: false },
  { title: 'Review updated job descriptions', time: '9:00 AM - 10:00 AM', date: 'This Week', completed: false },
  { title: 'Weekly team standup meeting', time: '11:00 AM - 11:30 AM', date: 'This Week', completed: false },
];

export const employeeTeams = [
  { name: 'Engineering Team', count: 28, avatars: ['TC', 'JW', 'DC'] },
  { name: 'IT Operations', count: 16, avatars: ['AM', 'BK', 'SR'] },
  { name: 'Finance Team', count: 10, avatars: ['RB', 'KL', 'MN'] },
  { name: 'Analytics Team', count: 30, avatars: ['ML', 'AJ', 'PD'] },
  { name: 'HR & Admin', count: 12, avatars: ['KW', 'JA', 'LN'] },
];

export const monthlyRecruitmentData = [
  { month: 'Jan', placements: 8, openings: 15, interviews: 42, submittals: 68 },
  { month: 'Feb', placements: 12, openings: 18, interviews: 55, submittals: 82 },
  { month: 'Mar', placements: 10, openings: 22, interviews: 48, submittals: 75 },
  { month: 'Apr', placements: 15, openings: 20, interviews: 62, submittals: 91 },
  { month: 'May', placements: 11, openings: 16, interviews: 50, submittals: 70 },
  { month: 'Jun', placements: 9, openings: 19, interviews: 45, submittals: 65 },
  { month: 'Jul', placements: 14, openings: 24, interviews: 58, submittals: 88 },
  { month: 'Aug', placements: 13, openings: 21, interviews: 60, submittals: 85 },
  { month: 'Sep', placements: 16, openings: 25, interviews: 70, submittals: 95 },
  { month: 'Oct', placements: 18, openings: 28, interviews: 75, submittals: 102 },
  { month: 'Nov', placements: 14, openings: 23, interviews: 63, submittals: 90 },
  { month: 'Dec', placements: 11, openings: 17, interviews: 52, submittals: 78 },
];

export const sourcingChannels = [
  { name: 'LinkedIn', candidates: 412, hires: 28, color: '#0077B5' },
  { name: 'Indeed', candidates: 285, hires: 18, color: '#2164f3' },
  { name: 'Referrals', candidates: 156, hires: 22, color: '#10b981' },
  { name: 'Company Website', candidates: 198, hires: 12, color: '#8b5cf6' },
  { name: 'Job Fairs', candidates: 92, hires: 5, color: '#f59e0b' },
  { name: 'Agencies', candidates: 100, hires: 2, color: '#ef4444' },
];

export const monthlyRevenueData = [
  { month: 'Jan', revenue: 185000, target: 200000 },
  { month: 'Feb', revenue: 210000, target: 200000 },
  { month: 'Mar', revenue: 195000, target: 210000 },
  { month: 'Apr', revenue: 240000, target: 210000 },
  { month: 'May', revenue: 198000, target: 220000 },
  { month: 'Jun', revenue: 175000, target: 220000 },
  { month: 'Jul', revenue: 225000, target: 230000 },
  { month: 'Aug', revenue: 215000, target: 230000 },
  { month: 'Sep', revenue: 260000, target: 240000 },
  { month: 'Oct', revenue: 285000, target: 240000 },
  { month: 'Nov', revenue: 230000, target: 250000 },
  { month: 'Dec', revenue: 195000, target: 250000 },
];

export const topRecruiters = [
  { name: 'Jennifer Adams', placements: 14, revenue: 420000, avatar: 'JA' },
  { name: 'Michael Torres', placements: 12, revenue: 385000, avatar: 'MT' },
  { name: 'Linda Nguyen', placements: 11, revenue: 350000, avatar: 'LN' },
  { name: 'Robert Singh', placements: 10, revenue: 310000, avatar: 'RS' },
  { name: 'Karen Williams', placements: 9, revenue: 295000, avatar: 'KW' },
];

export const clientSatisfaction = [
  { month: 'Jan', score: 4.2 },
  { month: 'Feb', score: 4.3 },
  { month: 'Mar', score: 4.1 },
  { month: 'Apr', score: 4.5 },
  { month: 'May', score: 4.4 },
  { month: 'Jun', score: 4.3 },
  { month: 'Jul', score: 4.6 },
  { month: 'Aug', score: 4.5 },
  { month: 'Sep', score: 4.7 },
  { month: 'Oct', score: 4.8 },
  { month: 'Nov', score: 4.6 },
  { month: 'Dec', score: 4.5 },
];

export const pipelineStages = [
  { stage: 'Sourced', count: 485, color: '#94a3b8' },
  { stage: 'Screened', count: 312, color: '#60a5fa' },
  { stage: 'Submitted', count: 198, color: '#a78bfa' },
  { stage: 'Interviewing', count: 124, color: '#fbbf24' },
  { stage: 'Offered', count: 68, color: '#34d399' },
  { stage: 'Placed', count: 56, color: '#2563eb' },
];

export const inboxMessages = [
  { id: 1, sender: 'Jennifer Adams', subject: 'Re: Senior Developer Interview Feedback', preview: 'Hi, I wanted to share the interview feedback for the candidate we discussed yesterday...', time: '10:30 AM', read: false, starred: false, tags: ['Recruitment'] },
  { id: 2, sender: 'Michael Torres', subject: 'New Candidate Referral - Cloud Architect', preview: 'I have a strong candidate referral for the Cloud Architect position. Their resume is attached...', time: '9:15 AM', read: false, starred: false, tags: ['Referral'], attachments: ['Resume_CloudArch.pdf'] },
  { id: 3, sender: 'HR System', subject: 'Weekly Recruitment Summary Report', preview: 'Your weekly summary is ready. 12 new applications received, 5 interviews scheduled...', time: 'Yesterday', read: true, starred: false, tags: ['System'] },
  { id: 4, sender: 'Linda Nguyen', subject: 'Offer Letter Approval Needed', preview: 'Please review and approve the offer letter for David Chen - Full Stack Developer position...', time: 'Yesterday', read: false, starred: true, tags: ['Approval'], attachments: ['OfferLetter_DavidChen.pdf'] },
  { id: 5, sender: 'Robert Singh', subject: 'Client Meeting Notes - TechCorp', preview: 'Attached are the meeting notes from our call with TechCorp. They need 3 more Java developers...', time: 'Mar 9', read: true, starred: false, tags: ['Client'], attachments: ['MeetingNotes_TechCorp.docx'] },
  { id: 6, sender: 'Karen Williams', subject: 'Updated Job Description - Data Analyst', preview: 'I have updated the job description based on the hiring manager feedback. Please review...', time: 'Mar 9', read: true, starred: false, tags: ['Recruitment'] },
  { id: 7, sender: 'David Chen', subject: 'Thank You - Interview Follow-up', preview: 'Thank you for the opportunity to interview for the Senior Engineer position at Comrise...', time: 'Mar 8', read: true, starred: false, tags: ['Candidate'] },
  { id: 8, sender: 'System Notification', subject: 'Background Check Complete', preview: 'Background verification for candidate Maria Lopez has been completed successfully...', time: 'Mar 8', read: true, starred: false, tags: ['System'] },
];

export const calendarEvents = [
  { id: 1, title: 'Interview: Senior Software Engineer', time: '09:00 - 10:00', type: 'interview', color: '#6366f1', date: '2026-03-11' },
  { id: 2, title: 'IT Project Manager Screening', time: '10:30 - 11:30', type: 'screening', color: '#f59e0b', date: '2026-03-11' },
  { id: 3, title: 'Team Standup Meeting', time: '11:30 - 12:00', type: 'meeting', color: '#3b82f6', date: '2026-03-11' },
  { id: 4, title: 'Lunch Break', time: '12:00 - 13:00', type: 'break', color: '#94a3b8', date: '2026-03-11' },
  { id: 5, title: 'Client Call - TechCorp', time: '13:30 - 14:30', type: 'client', color: '#10b981', date: '2026-03-11' },
  { id: 6, title: 'Resume Review Session', time: '15:00 - 16:00', type: 'review', color: '#8b5cf6', date: '2026-03-11' },
  { id: 7, title: 'Data Analyst Final Interview', time: '16:30 - 17:30', type: 'interview', color: '#6366f1', date: '2026-03-11' },
];

export const calendarTodos = [
  { id: 1, text: 'Send offer letter to David Chen', done: true, priority: 'high' },
  { id: 2, text: 'Review 5 new applications for Cloud Architect', done: false, priority: 'high' },
  { id: 3, text: 'Update job posting on LinkedIn', done: false, priority: 'medium' },
  { id: 4, text: 'Prepare interview questions for Friday', done: false, priority: 'medium' },
  { id: 5, text: 'Schedule client call with InnovateTech', done: true, priority: 'low' },
  { id: 6, text: 'Submit weekly recruitment report', done: false, priority: 'high' },
  { id: 7, text: 'Follow up with passive candidates', done: false, priority: 'low' },
];

export const jobListings = [
  { id: 1, title: 'Senior Software Engineer', dept: 'Engineering', location: 'New York, NY', type: 'Full-time', status: 'Published', applicants: 120, posted: 'Feb 15, 2026', salary: '$130K - $160K', urgent: true },
  { id: 2, title: 'IT Project Manager', dept: 'IT Operations', location: 'Remote', type: 'Full-time', status: 'Published', applicants: 95, posted: 'Feb 20, 2026', salary: '$110K - $140K', urgent: false },
  { id: 3, title: 'Data Analyst', dept: 'Analytics', location: 'San Francisco, CA', type: 'Full-time', status: 'Published', applicants: 88, posted: 'Mar 1, 2026', salary: '$85K - $110K', urgent: false },
  { id: 4, title: 'Business Analyst', dept: 'Finance', location: 'Chicago, IL', type: 'Contract', status: 'On Hold', applicants: 68, posted: 'Feb 10, 2026', salary: '$90K - $115K', urgent: false },
  { id: 5, title: 'Cloud Architect', dept: 'Engineering', location: 'Austin, TX', type: 'Full-time', status: 'Published', applicants: 86, posted: 'Mar 3, 2026', salary: '$150K - $190K', urgent: true },
  { id: 6, title: 'Full Stack Developer', dept: 'Engineering', location: 'Remote', type: 'Full-time', status: 'Published', applicants: 88, posted: 'Mar 5, 2026', salary: '$100K - $135K', urgent: false },
  { id: 7, title: 'DevOps Engineer', dept: 'Engineering', location: 'Seattle, WA', type: 'Full-time', status: 'Internal', applicants: 42, posted: 'Mar 7, 2026', salary: '$120K - $155K', urgent: false },
  { id: 8, title: 'UX Designer', dept: 'Product', location: 'New York, NY', type: 'Full-time', status: 'Closed', applicants: 156, posted: 'Jan 15, 2026', salary: '$95K - $120K', urgent: false },
];

export const referrals = [
  { id: 1, name: 'Alex Morgan', position: 'Senior Software Engineer', referredBy: 'Jennifer Adams', status: 'Interview', date: 'Mar 5, 2026', email: 'amorgan@email.com' },
  { id: 2, name: 'Sarah Johnson', position: 'Data Analyst', referredBy: 'Michael Torres', status: 'In Progress', date: 'Mar 8, 2026', email: 'sjohnson@email.com' },
  { id: 3, name: 'James Lee', position: 'Cloud Architect', referredBy: 'Robert Singh', status: 'Hired', date: 'Feb 20, 2026', email: 'jlee@email.com' },
  { id: 4, name: 'Emily Davis', position: 'Full Stack Developer', referredBy: 'Karen Williams', status: 'New', date: 'Mar 10, 2026', email: 'edavis@email.com' },
  { id: 5, name: 'Chris Park', position: 'DevOps Engineer', referredBy: 'Linda Nguyen', status: 'Rejected', date: 'Feb 15, 2026', email: 'cpark@email.com' },
  { id: 6, name: 'Rachel Kim', position: 'UX Designer', referredBy: 'David Chen', status: 'Interview', date: 'Mar 7, 2026', email: 'rkim@email.com' },
  { id: 7, name: 'Daniel Brown', position: 'IT Project Manager', referredBy: 'Amanda Foster', status: 'New', date: 'Mar 9, 2026', email: 'dbrown@email.com' },
];

export const careerPageStats = {
  totalViews: 12450,
  totalApplicants: 1243,
  conversionRate: 9.98,
  activeListings: 15,
  topPages: [
    { page: 'Senior Software Engineer', views: 2340, applies: 120 },
    { page: 'Cloud Architect', views: 1890, applies: 86 },
    { page: 'Full Stack Developer', views: 1650, applies: 88 },
    { page: 'Data Analyst', views: 1420, applies: 88 },
    { page: 'IT Project Manager', views: 1180, applies: 95 },
  ],
  trafficSources: [
    { source: 'Direct', visitors: 4200, color: '#6366f1' },
    { source: 'LinkedIn', visitors: 3100, color: '#0077B5' },
    { source: 'Google', visitors: 2800, color: '#ea4335' },
    { source: 'Indeed', visitors: 1500, color: '#2164f3' },
    { source: 'Other', visitors: 850, color: '#94a3b8' },
  ],
};

export const employees = [
  { id: 1, name: 'Jennifer Adams', role: 'Senior Recruiter', dept: 'HR', email: 'jadams@comrise.com', phone: '(212) 555-0101', status: 'Active', avatar: 'JA', joinDate: 'Jan 2022' },
  { id: 2, name: 'Michael Torres', role: 'Technical Recruiter', dept: 'HR', email: 'mtorres@comrise.com', phone: '(212) 555-0102', status: 'Active', avatar: 'MT', joinDate: 'Mar 2022' },
  { id: 3, name: 'Linda Nguyen', role: 'Account Manager', dept: 'Sales', email: 'lnguyen@comrise.com', phone: '(212) 555-0103', status: 'Active', avatar: 'LN', joinDate: 'Jun 2021' },
  { id: 4, name: 'Robert Singh', role: 'Business Dev Manager', dept: 'Sales', email: 'rsingh@comrise.com', phone: '(212) 555-0104', status: 'Active', avatar: 'RS', joinDate: 'Feb 2023' },
  { id: 5, name: 'Karen Williams', role: 'HR Manager', dept: 'HR', email: 'kwilliams@comrise.com', phone: '(212) 555-0105', status: 'Active', avatar: 'KW', joinDate: 'Sep 2020' },
  { id: 6, name: 'David Chen', role: 'Software Engineer', dept: 'Engineering', email: 'dchen@comrise.com', phone: '(212) 555-0106', status: 'On Leave', avatar: 'DC', joinDate: 'Nov 2023' },
  { id: 7, name: 'Maria Lopez', role: 'Data Analyst', dept: 'Analytics', email: 'mlopez@comrise.com', phone: '(212) 555-0107', status: 'Active', avatar: 'ML', joinDate: 'Apr 2024' },
  { id: 8, name: 'James Wilson', role: 'DevOps Engineer', dept: 'Engineering', email: 'jwilson@comrise.com', phone: '(212) 555-0108', status: 'Active', avatar: 'JW', joinDate: 'Jul 2023' },
];

export const orgStructure = [
  { name: 'Engineering', head: 'Thomas Clark', headcount: 28, budget: '$4.2M', teams: [
    { name: 'Frontend', lead: 'Sarah Miller', members: 8 },
    { name: 'Backend', lead: 'John Wu', members: 10 },
    { name: 'DevOps', lead: 'James Wilson', members: 5 },
    { name: 'QA', lead: 'Lisa Park', members: 5 },
  ]},
  { name: 'Sales', head: 'Amanda Foster', headcount: 18, budget: '$2.8M', teams: [
    { name: 'Enterprise', lead: 'Mike Johnson', members: 8 },
    { name: 'SMB', lead: 'Rachel Green', members: 6 },
    { name: 'Partnerships', lead: 'Kevin Lee', members: 4 },
  ]},
  { name: 'HR & Recruitment', head: 'Karen Williams', headcount: 12, budget: '$1.5M', teams: [
    { name: 'Talent Acquisition', lead: 'Jennifer Adams', members: 5 },
    { name: 'People Ops', lead: 'Maria Garcia', members: 4 },
    { name: 'L&D', lead: 'Daniel Kim', members: 3 },
  ]},
  { name: 'Finance', head: 'Richard Brown', headcount: 10, budget: '$1.2M', teams: [
    { name: 'Accounting', lead: 'Patricia Moore', members: 4 },
    { name: 'FP&A', lead: 'Robert Taylor', members: 3 },
    { name: 'Payroll', lead: 'Nancy White', members: 3 },
  ]},
  { name: 'Analytics', head: 'Maria Lopez', headcount: 8, budget: '$1.0M', teams: [
    { name: 'Data Science', lead: 'David Chen', members: 3 },
    { name: 'BI', lead: 'Susan Wang', members: 3 },
    { name: 'Research', lead: 'Tom Harris', members: 2 },
  ]},
  { name: 'IT Operations', head: 'James Wilson', headcount: 16, budget: '$2.0M', teams: [
    { name: 'Infrastructure', lead: 'Chris Anderson', members: 6 },
    { name: 'Security', lead: 'Alex Thompson', members: 5 },
    { name: 'Support', lead: 'Emily Martin', members: 5 },
  ]},
];

export const settingsData = {
  profile: { name: 'Admin User', email: 'admin@comrise.com', role: 'System Administrator', phone: '(212) 555-0100' },
  notifications: { email: true, push: true, sms: false, weeklyDigest: true, newCandidate: true, interviewReminder: true, offerUpdates: true },
  integrations: [
    { name: 'LinkedIn Recruiter', status: 'Connected', icon: 'LI', color: '#0077B5' },
    { name: 'Indeed', status: 'Connected', icon: 'IN', color: '#2164f3' },
    { name: 'Slack', status: 'Connected', icon: 'SL', color: '#4a154b' },
    { name: 'Google Calendar', status: 'Not Connected', icon: 'GC', color: '#ea4335' },
    { name: 'Microsoft Teams', status: 'Not Connected', icon: 'MS', color: '#6264a7' },
    { name: 'Zoom', status: 'Connected', icon: 'ZM', color: '#2d8cff' },
  ],
};
