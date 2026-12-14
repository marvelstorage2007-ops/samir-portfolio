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
    { number: '01', name: 'Insurance Analytics Dashboard', type: 'Business intelligence', description: 'Built an interactive Power BI dashboard to examine insurance business performance across premium collection, total coverage and claims. The analysis includes policy categories, claim status and customer sentiment, bringing multiple business indicators into one view. The project uses DAX measures and data preparation with Python and Excel to make key figures easier to compare and interpret.', metrics: ['₹5.98M premiums', '₹600.55M coverage', '₹16.91M claims'], tech: ['Power BI', 'DAX', 'Python', 'Excel'], github: 'https://github.com/SAM86030/Insurance-Analytics-Dashboard-PowerBi' },
    { number: '02', name: 'Bihar AI Summit 2026 Dashboard', type: 'Event analytics', description: 'Created an event analytics dashboard for the Bihar AI Summit 2026 using a dataset of 5,587 profiles. The dashboard explores participation across 239 cities and more than 1,400 organizations, with views of attendee information and event reach. SQL, DAX and Excel support the data preparation and reporting workflow, while Power BI brings the key event metrics together for analysis.', metrics: ['5,587 profiles', '239 cities', '1,400+ organizations'], tech: ['Power BI', 'SQL', 'DAX', 'Excel'], github: 'https://github.com/SAM86030/BIHAR-AI-SUMMIT-2026-DASHBOARD' },
    { number: '03', name: 'Student Registration', type: 'Student management', description: 'A student registration project focused on organizing student registration information and providing a repository-based implementation. Explore the source code and project files on GitHub.', metrics: ['Student registration', 'Student records'], tech: [], github: 'https://github.com/SAM86030/Student-Registration-' },
    { number: '04', name: 'Hospital Emergency Room Dashboard', type: 'Healthcare analytics', description: 'Built an interactive Power BI dashboard to analyze emergency room operations and patient flow. The project uses Python for data cleaning and exploratory analysis, SQL for patient and department-level queries, and Power BI to track waiting time, admission status, patient demographics, satisfaction and referral trends.', metrics: ['Patient flow', 'Waiting-time analysis', 'Admission trends'], tech: ['Power BI', 'Python', 'Pandas', 'NumPy', 'SQL', 'DAX'], github: 'https://github.com/SAM86030/Hospital-Emergency-Room-Dashboard' },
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
