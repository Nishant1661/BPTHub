// ==========================================================================
// 🎛️ CENTRAL CONTROL PANEL & DATA STRUCTURE
// ==========================================================================
// HACK: Jis bhi topic ka link abhi ready nahi hai, wahan bas "NOT_AVAILABLE" likh do.
// Jaise hi aapke paas asli Google Drive link aaye, is "NOT_AVAILABLE" ko hata kar link paste kar dena!

const bptData = {
    1: {
        "Anatomy I": [
            { topicName: "Lower Limb - Bones", link: "https://drive.google.com/file/d/1OFfjophS7iPSHIyT6MknBkQ6e1uDheHQ/view?usp=drivesdk" },
            { topicName: "Upper Limb - Intro & Bones", link: "NOT_AVAILABLE" },
            { topicName: "Thorax - Wall & Organs", link: "NOT_AVAILABLE" }
        ],
        "Physiology I": [
            { topicName: "Cell Structure & Transport", link: "NOT_AVAILABLE" },
            { topicName: "Blood & Body Fluids", link: "NOT_AVAILABLE" }
        ],
        "Biochemistry": [
            { topicName: "Introduction to Biomolecules", link: "NOT_AVAILABLE" }
        ],
        "Biophysics": [
            { topicName: "Basics of Biophysics", link: "NOT_AVAILABLE" }
        ],
        "Psychology": [
            { topicName: "Introduction to Psychology", link: "NOT_AVAILABLE" }
        ]
    },
    2: {
        "Anatomy II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiology II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Biomechanics 1": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Yoga": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    3: {
        "Exercise Therapy I": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Electrotherapy I": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Pathology & Microbiology": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Pharmacology": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Computer Applications in Physiotherapy": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    4: {
        "Exercise Therapy II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Electrotherapy II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Research Methodology & Biostatistics": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Introduction to Treatment": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Clinical Observation": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    5: {
        "Orthopaedics & Traumatology": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Neurology": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physical & Functional Diagnostic Skills": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Obstetrics & Gynaecology": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    6: {
        "Physiotherapy in General Medical Conditions": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiotherapy in General Surgical Conditions": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Community Based Rehabilitation": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Rehabilitation Medicine": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    7: {
        "Physiotherapy in Orthopaedics I": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiotherapy in Neurology I": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiotherapy in Cardiopulmonary Conditions I": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Biomechanics & Kinesiology (Advanced/Applied)": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    },
    8: {
        "Physiotherapy in Orthopaedics II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiotherapy in Neurology II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Physiotherapy in Cardiopulmonary Conditions II": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }],
        "Professional Ethics, Administration & Management": [{ topicName: "Notes Link", link: "NOT_AVAILABLE" }]
    }
};

let currentSelectedSemester = 1;

// 2. LEVEL 1: Subjects list render karna
function loadNotes(semesterNum) {
    currentSelectedSemester = semesterNum;
    const grid = document.getElementById('notes-grid');
    const title = document.getElementById('current-semester-title');
    
    title.innerText = `Semester ${semesterNum} Subjects`;
    grid.innerHTML = "";
    
    const subjectsObj = bptData[semesterNum] || {};
    const subjectsList = Object.keys(subjectsObj);
    
    if(subjectsList.length === 0) {
        grid.innerHTML = "<p style='color: var(--text-muted); font-weight: 500;'>Coming Soon! Is semester ke notes jaldi upload honge.</p>";
        return;
    }

    subjectsList.forEach(subjectName => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div>
                <h4>${subjectName}</h4>
                <p>Click below to view topic-wise chapters.</p>
            </div>
            <button onclick="loadTopics('${subjectName}')" class="view-btn" style="width: 100%; border: none; cursor: pointer; background-color: #31b978; color: white;">Open Topics 📂</button>
        `;
        grid.appendChild(card);
    });
}

// 3. LEVEL 2: Topics list render karna (With Smart Dynamic Button)
function loadTopics(subjectName) {
    const grid = document.getElementById('notes-grid');
    const title = document.getElementById('current-semester-title');
    
    title.innerText = `${subjectName} - Topics`;
    grid.innerHTML = "";
    
    // Go Back Card
    const backCard = document.createElement('div');
    backCard.className = 'note-card';
    backCard.style.border = '2px dashed #31b978';
    backCard.style.background = '#f0fcf7';
    backCard.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <h4 style="color: #31b978;">🔙 Go Back</h4>
            <p>View other subjects</p>
        </div>
        <button onclick="loadNotes(${currentSelectedSemester})" class="view-btn" style="width: 100%; border: none; cursor: pointer;">Back to Subjects</button>
    `;
    grid.appendChild(backCard);

    const topics = bptData[currentSelectedSemester][subjectName] || [];

    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'note-card';
        
        // ⚡ AUTOMATIC DETECTOR HACK ⚡
        if (topic.link === "NOT_AVAILABLE") {
            // Agar link ready nahi hai, toh greyed-out safe card dikhao bina link ke!
            card.innerHTML = `
                <div>
                    <h4 style="font-size: 1.1rem; color: #a0aec0;">${topic.topicName}</h4>
                    <p style="color: #e53e3e; font-weight: 600;">⚠️ Notes are not available now</p>
                </div>
                <button class="view-btn" style="width: 100%; border: none; background-color: #e2e8f0; color: #a0aec0; cursor: not-allowed;" disabled>Coming Soon 🔒</button>
            `;
        } else {
            // Agar link real hai, toh makkhan jaisa working design dikhao
            const previewLink = topic.link.split('/view')[0] + '/preview';
            card.innerHTML = `
                <div>
                    <h4 style="font-size: 1.1rem;">${topic.topicName}</h4>
                    <p>Handwritten Chapter Note</p>
                </div>
                <button onclick="openPDF('${previewLink}')" class="view-btn" style="width: 100%; border: none; cursor: pointer;">Read Note 📄</button>
            `;
        }
        grid.appendChild(card);
    });
}

// 4. MODAL OPEN FUNCTION
function openPDF(link) {
    const modal = document.getElementById('pdfModal');
    const iframe = document.getElementById('modalIframe');
    const loader = document.getElementById('modalLoader');
    
    loader.style.display = 'flex';
    iframe.src = link;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    iframe.onload = function() {
        loader.style.display = 'none';
    };
}

// 5. MODAL CLOSE FUNCTION
function closePDF() {
    const modal = document.getElementById('pdfModal');
    const iframe = document.getElementById('modalIframe');
    iframe.src = "";
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 6. SIDEBAR CONTROL
function changeSemester(semNum) {
    const buttons = document.querySelectorAll('.sem-btn');
    buttons.forEach((btn, index) => {
        if(index === (semNum - 1)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    loadNotes(semNum);

    const notesHeading = document.getElementById('current-semester-title');
    if (notesHeading) {
        notesHeading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

window.onload = function() {
    loadNotes(1);
};