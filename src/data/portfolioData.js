// Edit this file to update the content throughout your portfolio.
const portfolioData = {
  personal: {
    name: 'Samir Kumar',
    role: 'Data Analyst',
    location: 'Jaipur, Rajasthan, India',
    email: '86513samir@gmail.com',
    phone: '+91 8603057984',
    tagline: 'Turning complex data into clear insights and practical business decisions.',
    intro: 'I am an aspiring Data Analyst who enjoys working across the analytics process—from cleaning and exploring raw data to writing SQL queries and building Power BI dashboards. I focus on presenting findings in a clear, useful way so that numbers can support better decisions.',
    about: 'I am pursuing a Bachelor of Technology in Computer Science and Engineering at Swami Keshvanand Institute of Technology, Management & Gramothan (SKIT), Jaipur. My interest lies in Data Analytics and Business Intelligence—understanding what a dataset contains, finding patterns that matter, and communicating those findings through clear reports and dashboards. During my Data Analyst internship at Idnetify Solutions Pvt. Ltd., I gained practical exposure to data cleaning, preprocessing, SQL-based analysis and Power BI dashboard development. I have also built independent analytics projects focused on insurance data and event participation. I continue to strengthen my skills in Python, SQL, Excel and data visualization through hands-on practice and problem solving. My goal is to make analysis understandable, reliable and useful for the people who need it.',
    photo: '/assets/profile.jpg',
    resume: '/assets/resume.pdf',
    linkedin: 'https://www.linkedin.com/in/samir-kumar-8214a830a/',
    github: 'https://github.com/SAM86030',
  },
  highlights: [
    { value: '100+', label: 'SQL problems & case studies' },
    { value: '4', label: 'Featured projects' },
    { value: '2024–2028', label: 'B.Tech journey' },
  ],
  skills: [
    { title: 'Programming & Analysis', items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'SQL'] },
    { title: 'BI & Visualization', items: ['Power BI', 'Tableau', 'Microsoft Excel', 'PivotTables', 'Power Query', 'VBA', 'Google Sheets'] },
    { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'Microsoft SQL Server'] },
    { title: 'Analytical Methods', items: ['A/B Testing', 'Regression Analysis', 'Data Cleaning', 'KPI Design', 'Data Preprocessing'] },
    { title: 'Core Subjects', items: ['DBMS', 'Machine Learning', 'Data Analysis'] },
  ],
  experience: [{ company: 'Idnetify Solutions Pvt. Ltd.', role: 'Data Analyst Intern', dates: 'May 2026 – June 2026', points: [
    'Developed interactive Power BI dashboards to monitor registration, event performance and key business metrics.',
    'Performed data cleaning, preprocessing and transformation using Python (Pandas) and Microsoft Excel.',
    'Wrote SQL queries to extract, validate and analyze data for reporting and dashboard development.',
  ] }],
  projects: [
    { number: '01', name: 'Insurance Analytics Dashboard', type: 'Business intelligence', description: 'An interactive Power BI report exploring insurance performance across premiums, coverage, claims, policy types and customer feedback. The report combines business KPIs with policy and claim analysis, plus a separate customer sentiment view.', metrics: ['₹5.98M premiums', '₹600.55M coverage', '₹16.91M claims'], tech: ['Power BI', 'DAX', 'Python', 'Excel'], github: 'https://github.com/SAM86030/Insurance-Analytics-Dashboard-PowerBi', screenshots: ['/assets/projects/insurance-overview.webp', '/assets/projects/insurance-feedback.webp'], pages: ['Insurance Overview', 'Customer Feedback'], details: ['Tracks premium, coverage and claim amounts with policy-type and active/inactive policy breakdowns.', 'Compares claim status and claim amounts across age groups, and summarizes customer feedback with a word cloud, comments and rating sentiment.'], extraMetrics: ['Active policies: 5.82K', 'Inactive policies: 4.19K', 'Feedback ratings: 60 neutral · 23 positive · 14 negative'] },
    { number: '02', name: 'Bihar AI Summit 2026 Dashboard', type: 'Event analytics', description: 'An event analytics dashboard for Bihar AI Summit 2026, built to understand attendee profiles, event participation, geographic reach and guest categories. A second report page provides searchable attendee-level records.', metrics: ['5,587 profiles', '239 cities', '1,408 organizations'], tech: ['Power BI', 'SQL', 'DAX', 'Excel'], github: 'https://github.com/SAM86030/BIHAR-AI-SUMMIT-2026-DASHBOARD', screenshots: ['/assets/projects/bihar-event-overview.webp', '/assets/projects/bihar-search-records.webp'], pages: ['Event Dashboard', 'Search Record'], details: ['Shows total profiles, at-event count, student and professional participation, startup and government guest counts, registration trend, contributing cities and guest-type allocation.', 'Provides a searchable record table with name, email, guest type and city, along with a guest-type filter.'], extraMetrics: ['At event: 3,923', 'Attendance rate: 70.22%', 'Students: 3,831 · Professionals: 610 · Startups: 445'] },
    { number: '03', name: 'Hospital Emergency Room Dashboard', type: 'Healthcare analytics', description: 'A Power BI dashboard focused on emergency room operations, patient flow and service patterns. It summarizes patient volume, waiting time, admission status, satisfaction, referrals and demographic trends.', metrics: ['1,024 patients', '35.7 min average wait', '414 referred'], tech: ['Power BI', 'Python', 'Pandas', 'NumPy', 'SQL', 'DAX'], github: 'https://github.com/SAM86030/Hospital-Emergency-Room-Dashboard', screenshots: ['/assets/projects/hospital-emergency-room.webp'], pages: ['Monthly View'], details: ['Summarizes patient count, average wait time, patient satisfaction score and referrals, with year and month filters.', 'Breaks down admission status, patients seen within 30 minutes, daily and hourly patient volume, age groups, gender, department and race.'], extraMetrics: ['Admitted: 46.48% (476)', 'Not admitted: 53.52% (548)', 'Patient satisfaction score: 1K (as displayed)'] },
  ],
  education: { degree: 'Bachelor of Technology', branch: 'Computer Science & Engineering', institution: 'Swami Keshvanand Institute of Technology, Management & Gramothan (SKIT)', location: 'Jaipur, Rajasthan', dates: '2024 – 2028' },
  certifications: [
    { name: 'Complete Data Analyst Bootcamp', issuer: 'Udemy', url: 'https://www.udemy.com/certificate/UC-bd16e76e-9be4-4d04-873f-41da0dff2459/' },
    { name: 'SQL Basic', issuer: 'HackerRank', url: 'https://drive.google.com/file/d/1H6VZSAOABW3FwLTLsBYq7BcaTm8r3Brc/view' },
    { name: 'Data Analytics with Generative AI', issuer: 'SkillUP', url: 'https://drive.google.com/file/d/1iAOiPidMEkUOLsvY8ZoInFFV4mbssXjA/view' },
    { name: 'Data Visualization Job Simulation', issuer: 'Forage', url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_NH7fkzaZpezmQYff2_1772972315787_completion_certificate.pdf' },
  ],
  achievements: [
    'Solved 100+ SQL problems and case studies across LeetCode and StrataScratch.',
    'Practiced Joins, CTEs, Window Functions and advanced SQL analytics.',
    'Received the Outstanding Performer Award during a Data Analyst Internship.',
  ],
}
export default portfolioData
