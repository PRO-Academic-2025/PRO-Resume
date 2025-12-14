// 1. 專業認證數據 (Cisco & Others)
const certificateData = [
    "IT Essentials",
    "Operating Systems Basics",
    "Exploring Internet of Things",
    "Introduction to IoT and Digital Transformation",
    "CCNA: Introduction To Network",
    "CCNA: Introduction To Cyber Security",
    "CCNA: Switching Routing and Wireless Essentials",
    "CCNA: Enterprise Networking, Security, and Automation"
];

// 2. 競賽記錄數據
const competitionData = [
    {
        title: "港澳青少年網絡技能競賽 2025",
        organizer: "思科網絡學院（香港）",
        award: "銀獎"
    },
    {
        title: "華為 ICT 大賽 - 網絡賽道",
        organizer: "華為",
        award: "三等獎"
    },
    {
        title: "華為 ICT 大賽 - 雲賽道",
        organizer: "華為",
        award: "三等獎"
    },
    {
        title: "CSP-J/S Round 1",
        organizer: "CCF",
        award: "全國三等獎"
    }
];

// 3. 實踐經驗數據
const experienceData = [
    {
        title: "學生會內閣成員",
        role: "校內職務",
        description: "參與策劃校園活動，負責技術支援與行政協調工作。"
    },
    {
        title: "校內風紀禮儀隊",
        role: "校內職務",
        description: "協助維持校園秩序，執行儀典接待工作，培養團隊紀律與領導力。"
    }
];

// 4. 技能數據
const skillsData = [
    { name: "IT System Administration", level: 98 },
    { name: "Networking (Cisco)", level: 99 },
    { name: "Server Hosting", level: 98 },
    { name: "PC Building", level: 100 },
    { name: "Microsoft Windows", level: 100 },
    { name: "Apple MacOS", level: 100 },
    { name: "C++", level: 90 },
    { name: "HTML/Web", level: 90 },
    { name: "Python", level: 85 },
    { name: "Microsoft Office", level: 85 },
    { name: "Adobe Software", level: 80 },
    { name: "Language (中/英)", level: 80 }
];

// --- 渲染函數 ---

// 渲染證書列表
function renderCertificates() {
    const list = document.getElementById('certificateList');
    if (!list) return;

    list.innerHTML = certificateData.map(cert => `
        <li class="certificate-item">
            <i class="fas fa-check-circle cert-icon"></i>
            <span>${cert}</span>
        </li>
    `).join('');
}

// 渲染競賽列表
function renderCompetitions() {
    const list = document.getElementById('competitionList');
    if (!list) return;

    list.innerHTML = competitionData.map(item => `
        <li>
            <div class="comp-header">
                <span class="item-title">${item.title}</span>
                <span class="item-badge">${item.award}</span>
            </div>
            <div class="item-meta">${item.organizer}</div>
        </li>
    `).join('');
}

// 渲染經驗列表
function renderExperience() {
    const list = document.getElementById('experienceList');
    if (!list) return;

    list.innerHTML = experienceData.map(item => `
        <li>
            <div class="exp-header">
                <span class="item-title">${item.title}</span>
                <span class="item-badge" style="background-color: #7f8c8d">${item.role}</span>
            </div>
            <div>${item.description}</div>
        </li>
    `).join('');
}

// 渲染技能條
function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    container.innerHTML = skillsData.map(skill => {
        // 根據分數給予不同顏色 class
        let colorClass = 'high';
        if (skill.level >= 98) colorClass = 'expert';
        else if (skill.level >= 90) colorClass = 'advanced';

        return `
            <div class="skill-item">
                <div class="skill-info">
                    <span>${skill.name}</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="skill-bar-bg">
                    <div class="skill-bar-fill ${colorClass}" style="width: 0%" data-width="${skill.level}%"></div>
                </div>
            </div>
        `;
    }).join('');

    // 觸發動畫
    setTimeout(() => {
        document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
        });
    }, 300);
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderCertificates();
    renderCompetitions();
    renderExperience();
    renderSkills();
    
    // 列印按鈕
    document.getElementById('printBtn').addEventListener('click', () => {
        window.print();
    });
});