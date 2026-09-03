// ──────────────────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────────────────

let appData = null;
let currentTopic = null;
let currentQuestionId = null;

// ──────────────────────────────────────────────────────────────
// DOM REFS
// ──────────────────────────────────────────────────────────────

const topicSidebar = document.getElementById('topicSidebar');
const questionSidebar = document.getElementById('questionSidebar');
const mainContent = document.getElementById('mainContent');
const topicList = document.getElementById('topicList');
const questionList = document.getElementById('questionList');
const currentTopicName = document.getElementById('currentTopicName');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const overlay = document.getElementById('overlay');
const closeTopics = document.getElementById('closeTopics');
const closeQuestions = document.getElementById('closeQuestions');

// ──────────────────────────────────────────────────────────────
// HELPER: Check if we're on mobile
// ──────────────────────────────────────────────────────────────

function isMobile() {
    return window.innerWidth <= 768;
}

// ──────────────────────────────────────────────────────────────
// SIDEBAR TOGGLE FUNCTIONS
// ──────────────────────────────────────────────────────────────

function openSidebars() {
    if (isMobile()) {
        topicSidebar.classList.add('open');
        questionSidebar.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeSidebars() {
    if (isMobile()) {
        topicSidebar.classList.remove('open');
        questionSidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    } else {
        // On desktop, hide the sidebars
        topicSidebar.style.display = 'none';
        questionSidebar.style.display = 'none';
        // Adjust main content
        mainContent.style.marginLeft = '0';
        mainContent.style.maxWidth = '100%';
    }
}

// Close only the questions sidebar
function closeQuestionsOnly() {
    if (isMobile()) {
        questionSidebar.classList.remove('open');
        if (!topicSidebar.classList.contains('open')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    } else {
        // On desktop, hide only the questions sidebar
        questionSidebar.style.display = 'none';
        // Adjust main content to use full width
        mainContent.style.marginLeft = '260px'; // Keep topics sidebar space
        mainContent.style.maxWidth = 'calc(100% - 260px)';
    }
}

// Close only the topics sidebar
function closeTopicsOnly() {
    if (isMobile()) {
        topicSidebar.classList.remove('open');
        if (!questionSidebar.classList.contains('open')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    } else {
        // On desktop, hide only the topics sidebar
        topicSidebar.style.display = 'none';
        // Adjust questions sidebar to move to left edge
        questionSidebar.style.left = '0';
        // Adjust main content
        mainContent.style.marginLeft = '320px'; // Keep questions sidebar space
        mainContent.style.maxWidth = 'calc(100% - 320px)';
    }
}

// Show all sidebars (reset to desktop default)
function showAllSidebars() {
    if (!isMobile()) {
        topicSidebar.style.display = 'block';
        questionSidebar.style.display = 'block';
        questionSidebar.style.left = '260px';
        mainContent.style.marginLeft = '580px';
        mainContent.style.maxWidth = 'calc(100% - 580px)';
    }
}

function toggleSidebars() {
    if (isMobile()) {
        if (topicSidebar.classList.contains('open') || questionSidebar.classList.contains('open')) {
            closeSidebars();
        } else {
            openSidebars();
        }
    } else {
        // On desktop, toggle visibility
        const topicsVisible = topicSidebar.style.display !== 'none';
        const questionsVisible = questionSidebar.style.display !== 'none';
        
        if (topicsVisible && questionsVisible) {
            // Both visible - hide both
            closeSidebars();
        } else {
            // Show both
            showAllSidebars();
        }
    }
}

// ──────────────────────────────────────────────────────────────
// RENDER FUNCTIONS
// ──────────────────────────────────────────────────────────────

function renderTopics() {
    if (!appData) return;

    let html = '';
    const topicKeys = Object.keys(appData.topics);

    topicKeys.forEach(key => {
        const topic = appData.topics[key];
        const count = topic.questions ? topic.questions.length : 0;
        const active = key === currentTopic ? 'active' : '';
        html += `
            <button class="topic-item ${active}" data-topic="${key}">
                ${topic.name} <span class="count">${count}</span>
            </button>
        `;
    });
    topicList.innerHTML = html;

    // Attach click listeners
    topicList.querySelectorAll('.topic-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const topicKey = this.dataset.topic;
            handleTopicClick(topicKey);
        });
    });
}

function renderQuestions(topicKey) {
    const topic = appData.topics[topicKey];
    currentTopicName.textContent = topic.name;

    if (!topic.questions || topic.questions.length === 0) {
        questionList.innerHTML =
            `<p style="color:#94a3b8;font-size:0.9rem;padding:1rem 0;">No questions yet.</p>`;
        return;
    }

    let html = '';
    topic.questions.forEach(q => {
        const active = q.id === currentQuestionId ? 'active' : '';
        const patternBadge = q.pattern ? `<span class="pattern">${q.pattern}</span>` : '';
        html += `
            <button class="question-item ${active}" data-question-id="${q.id}">
                ${q.title}
                ${patternBadge}
            </button>
        `;
    });
    questionList.innerHTML = html;

    // Attach click listeners
    questionList.querySelectorAll('.question-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const qId = this.dataset.questionId;
            handleQuestionClick(qId);
        });
    });
}

function renderMain(topicKey, questionId) {
    const topic = appData.topics[topicKey];
    const question = topic.questions.find(q => q.id === questionId);

    if (!question) {
        mainContent.innerHTML = `
            <div class="empty-state">
                <div class="icon">📖</div>
                <h2>Select a question to view</h2>
            </div>
        `;
        return;
    }

    // Build hints HTML
    let hintsHtml = '';
    question.hints.forEach((hint, idx) => {
        const hintId = `hint-${questionId}-${idx}`;
        hintsHtml += `
            <div class="hint-block" data-hint-id="${hintId}">
                <div class="hint-label">
                    <span>💡 Hint ${idx + 1}</span>
                    <span class="arrow">▼</span>
                </div>
                <div class="hint-content" id="${hintId}">
                    ${hint}
                </div>
            </div>
        `;
    });

    // LeetCode link
    const lcLink = question.leetcode
        ? `<a href="${question.leetcode}" target="_blank" class="leetcode-link">🔗 View on LeetCode →</a>`
        : '';

    // Code with syntax highlighting
    const codeLines = question.code.split('\n');
    let codeHtml = '';
    codeLines.forEach(line => {
        let processed = line
            .replace(/def /g, '<span class="keyword">def </span>')
            .replace(/return /g, '<span class="keyword">return </span>')
            .replace(/if /g, '<span class="keyword">if </span>')
            .replace(/else:/g, '<span class="keyword">else:</span>')
            .replace(/elif /g, '<span class="keyword">elif </span>')
            .replace(/for /g, '<span class="keyword">for </span>')
            .replace(/while /g, '<span class="keyword">while </span>')
            .replace(/class /g, '<span class="keyword">class </span>')
            .replace(/in /g, '<span class="keyword">in </span>')
            .replace(/not /g, '<span class="keyword">not </span>')
            .replace(/and /g, '<span class="keyword">and </span>')
            .replace(/or /g, '<span class="keyword">or </span>')
            .replace(/#.*/, match => `<span class="comment">${match}</span>`)
            .replace(/"([^"]*)"/g, match => `<span class="string">${match}</span>`)
            .replace(/'([^']*)'/g, match => `<span class="string">${match}</span>`);
        codeHtml += processed + '\n';
    });

    mainContent.innerHTML = `
        <div class="breadcrumb">${topic.name} <span>›</span> ${question.title}</div>
        <h1>${question.title}</h1>
        ${lcLink}
        <div class="pattern-badge">${question.pattern}</div>
        
        <div style="margin-bottom: 1.5rem;">
            <h3 style="font-weight:600;font-size:1rem;margin-bottom:0.75rem;color:#0f172a;">💡 Hints</h3>
            ${hintsHtml}
        </div>

        <div class="approach-section">
            <h3>📝 Approach</h3>
            <div class="approach-text">${question.approach}</div>
            <h3 style="margin-top:1rem;">💻 Code</h3>
            <pre>${codeHtml}</pre>
        </div>
    `;

    // Add hint toggle functionality
    document.querySelectorAll('.hint-block').forEach(block => {
        const content = block.querySelector('.hint-content');
        const arrow = block.querySelector('.arrow');
        block.addEventListener('click', function() {
            content.classList.toggle('open');
            arrow.classList.toggle('open');
        });
    });
}

// ──────────────────────────────────────────────────────────────
// HANDLERS
// ──────────────────────────────────────────────────────────────

function handleTopicClick(topicKey) {
    currentTopic = topicKey;

    // Update active state
    document.querySelectorAll('.topic-item').forEach(b => b.classList.remove('active'));
    document.querySelector(`.topic-item[data-topic="${topicKey}"]`).classList.add('active');

    // Get first question or default
    const topic = appData.topics[topicKey];
    if (topic.questions && topic.questions.length > 0) {
        currentQuestionId = topic.questions[0].id;
    } else {
        currentQuestionId = null;
    }

    renderQuestions(topicKey);
    renderMain(topicKey, currentQuestionId);

    // On mobile, close sidebars after selection
    if (isMobile()) {
        closeSidebars();
    }
}

function handleQuestionClick(questionId) {
    currentQuestionId = questionId;

    // Update active states
    document.querySelectorAll('.question-item').forEach(b => b.classList.remove('active'));
    document.querySelector(`.question-item[data-question-id="${questionId}"]`).classList.add('active');

    renderMain(currentTopic, questionId);

    // On mobile, close sidebars after selection
    if (isMobile()) {
        closeSidebars();
    }
}

// ──────────────────────────────────────────────────────────────
// LOAD DATA FROM JSON
// ──────────────────────────────────────────────────────────────

async function loadData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        appData = await response.json();

        // Set initial state
        const firstTopic = Object.keys(appData.topics)[0];
        currentTopic = firstTopic;
        const firstQuestion = appData.topics[firstTopic].questions[0];
        currentQuestionId = firstQuestion ? firstQuestion.id : null;

        // Render everything
        renderTopics();
        renderQuestions(currentTopic);
        renderMain(currentTopic, currentQuestionId);

        console.log('✅ Data loaded successfully!');
        console.log(`📚 Loaded ${Object.keys(appData.topics).length} topics`);
    } catch (error) {
        console.error('❌ Error loading data:', error);
        mainContent.innerHTML = `
            <div class="empty-state">
                <div class="icon">⚠️</div>
                <h2>Error loading data</h2>
                <p style="color:#94a3b8;margin-top:0.5rem;">${error.message}</p>
                <p style="color:#94a3b8;font-size:0.85rem;margin-top:0.5rem;">
                    Make sure data.json is in the same folder as index.html
                </p>
            </div>
        `;
    }
}

// ──────────────────────────────────────────────────────────────
// EVENT LISTENERS
// ──────────────────────────────────────────────────────────────

// Hamburger button - toggles both sidebars
hamburgerBtn.addEventListener('click', toggleSidebars);

// Close buttons - independent close
closeTopics.addEventListener('click', closeTopicsOnly);
closeQuestions.addEventListener('click', closeQuestionsOnly);

// Overlay click - closes everything
overlay.addEventListener('click', closeSidebars);

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        // Switching from mobile to desktop - reset styles
        topicSidebar.classList.remove('open');
        questionSidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Make sure sidebars are visible on desktop
        topicSidebar.style.display = 'block';
        questionSidebar.style.display = 'block';
        questionSidebar.style.left = '260px';
        mainContent.style.marginLeft = '580px';
        mainContent.style.maxWidth = 'calc(100% - 580px)';
    } else {
        // Switching from desktop to mobile - reset inline styles
        topicSidebar.style.display = '';
        questionSidebar.style.display = '';
        questionSidebar.style.left = '';
        mainContent.style.marginLeft = '';
        mainContent.style.maxWidth = '';
    }
});

// ──────────────────────────────────────────────────────────────
// START
// ──────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', loadData);