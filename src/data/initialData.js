export const initial = {
    name: 'Alex Morgan',
    role: 'Senior Frontend Developer',
    email: 'alex.morgan@example.com',
    phone: '+1 555 010 2040',
    location: 'Bengaluru, India',
    website: 'alexmorgan.dev',
    summary:
        'Frontend developer building accessible, responsive web applications with React and TypeScript. Experienced in leading UI delivery and improving application performance.',
    photo: '',
    sections: [
        {
            id: 'exp',
            name: 'Experience',
            visible: true,
            items: [
                {
                    title: 'Senior Frontend Developer',
                    sub: 'Northstar Labs',
                    date: '2021 – Present',
                    body: 'Built reusable React components and led delivery of customer-facing dashboards.\nImproved page performance through code splitting.',
                },
            ],
        },
        {
            id: 'proj',
            name: 'Projects',
            visible: true,
            items: [
                {
                    title: 'Analytics Dashboard',
                    sub: 'React · TypeScript',
                    date: '2024',
                    body: 'Designed a responsive dashboard with interactive data visualizations.',
                },
            ],
        },
        {
            id: 'skills',
            name: 'Skills',
            visible: true,
            items: [{ title: '', sub: '', date: '', body: 'React, TypeScript, JavaScript, CSS, Git, REST APIs' }],
        },
        {
            id: 'edu',
            name: 'Education',
            visible: true,
            items: [{ title: 'B.E. Computer Science', sub: 'Example University', date: '2016 – 2020', body: '' }],
        },
        {
            id: 'cert',
            name: 'Certifications',
            visible: false,
            items: [{ title: 'Web Development', sub: '', date: '', body: '' }],
        },
        { id: 'lang', name: 'Languages', visible: false, items: [{ title: '', sub: '', date: '', body: 'English' }] },
    ],
    template: 0,
    color: '#2563eb',
    font: 'Arial',
    size: 11,
    spacing: 12,
    icons: true,
    format: 'A4',
    pageMode: 'single',
    sidebarSide: 'left',
    headerColumn: 'left',
    summaryColumn: 'right',
    photoSide: 'left',
    photoSize: 70,
    sidebarFont: 'Arial',
    sidebarTextColor: '#ffffff',
    rightColumnFont: 'Arial',
    rightColumnTextColor: '#202938',
    pagePadding: { top: 15, right: 15, bottom: 15, left: 15 },
    bold: true,
    italic: false,
    underline: false,
    bullets: true,
};
export const clone = (x) => JSON.parse(JSON.stringify(x));
export const uid = () => Math.random().toString(36).slice(2);
export function load() {
    try {
        const x = JSON.parse(localStorage.getItem('resume-studio-react'));
        return x?.name && Array.isArray(x.sections) ? { ...clone(initial), ...x } : clone(initial);
    } catch {
        return clone(initial);
    }
}
