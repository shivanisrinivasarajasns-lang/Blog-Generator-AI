// API Configuration
// IMPORTANT: Replace with your OpenAI API key
const OPENAI_API_KEY = 'your-api-key-here';
const OPENAI_API_URL = 'https://api.openai.com/v1';

// Unsplash API Configuration (Free, no key required for basic usage)
// For higher rate limits, get a free key from https://unsplash.com/developers
const UNSPLASH_API_KEY = ''; // Optional: Add your Unsplash access key for higher rate limits
const UNSPLASH_API_URL = 'https://api.unsplash.com';

// Medium Configuration
let mediumConnected = false;
let mediumAccessToken = '';
let mediumUsername = '';
let mediumEmail = '';
let currentBlogContent = '';
let currentBlogImage = '';
let selectedKeywords = [];
let generatedKeywords = [];

// Store current topic
let currentTopic = '';

// Mock Trending Topics Data
const trendingTopics = {
    lifestyle: [
        'Minimalist Living: Simplify Your Life',
        'Sustainable Living Tips for 2024',
        'Creating a Morning Routine That Works',
        'Digital Detox: Reclaim Your Time',
        'Finding Work-Life Balance'
    ],
    productivity: [
        'Time Blocking: The Ultimate Productivity Method',
        'Overcoming Procrastination: Science-Based Strategies',
        'Deep Work: Focus in a Distracted World',
        'Productivity Apps That Actually Work',
        'The Pomodoro Technique Explained'
    ],
    'time-management': [
        'Prioritization Frameworks: Eisenhower Matrix',
        'Time Management for Students',
        'Effective Planning: Weekly vs Daily Goals',
        'Managing Multiple Projects Simultaneously',
        'Energy Management vs Time Management'
    ],
    health: [
        'Mental Health and Wellness in 2024',
        'Nutrition Tips for Busy Professionals',
        'Exercise Routines You Can Do at Home',
        'Sleep Hygiene: Improving Your Rest',
        'Stress Management Techniques'
    ],
    school: [
        'Study Techniques That Actually Work',
        'Managing College Stress',
        'Effective Note-Taking Methods',
        'Preparing for Exams: A Complete Guide',
        'Building Good Study Habits'
    ],
    careers: [
        'AI and Automation: Future Job Market',
        'Remote Work Skills in 2024',
        'Career Pivoting: When and How',
        'Building a Personal Brand Online',
        'Freelancing: Getting Started Guide'
    ],
    mindset: [
        'Growth Mindset: Transforming Challenges',
        'Building Resilience in Tough Times',
        'Overcoming Imposter Syndrome',
        'The Power of Positive Thinking',
        'Developing Self-Confidence'
    ]
};

// DOM Elements
const topicInput = document.getElementById('topicInput');
const askButton = document.getElementById('askButton');
const blogDisplay = document.getElementById('blogDisplay');
const blogActions = document.getElementById('blogActions');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const cancelButton = document.getElementById('cancelButton');
const blogForm = document.getElementById('blogForm');
const suggestionToggle = document.getElementById('suggestionToggle');
const suggestionPanel = document.getElementById('suggestionPanel');
const closeSuggestions = document.getElementById('closeSuggestions');
const loadingOverlay = document.getElementById('loadingOverlay');
const mediumConnectBtn = document.getElementById('mediumConnectBtn');
const mediumModalOverlay = document.getElementById('mediumModalOverlay');
const closeMediumModal = document.getElementById('closeMediumModal');
const cancelMediumBtn = document.getElementById('cancelMediumBtn');
const mediumConnectionForm = document.getElementById('mediumConnectionForm');
const publishToMediumBtn = document.getElementById('publishToMediumBtn');
const downloadBlogBtn = document.getElementById('downloadBlogBtn');
const copyBlogBtn = document.getElementById('copyBlogBtn');
const createArticleBtn = document.getElementById('createArticleBtn');
const createEssayBtn = document.getElementById('createEssayBtn');
const helpBtn = document.getElementById('helpBtn');
const faqBtn = document.getElementById('faqBtn');
const helpModalOverlay = document.getElementById('helpModalOverlay');
const closeHelpModal = document.getElementById('closeHelpModal');
const googleSignInBtn = document.getElementById('googleSignInBtn');
const publishPermissionModal = document.getElementById('publishPermissionModal');
const closePublishModal = document.getElementById('closePublishModal');
const cancelPublishBtn = document.getElementById('cancelPublishBtn');
const confirmPublishBtn = document.getElementById('confirmPublishBtn');
const generateKeywordsBtn = document.getElementById('generateKeywordsBtn');
const everenToggle = document.getElementById('everenToggle');
const everenChat = document.getElementById('everenChat');
const closeEverenChat = document.getElementById('closeEverenChat');
const everenMessages = document.getElementById('everenMessages');
const everenInput = document.getElementById('everenInput');
const everenSendBtn = document.getElementById('everenSendBtn');
const requestChangesBtn = document.getElementById('requestChangesBtn');
const requestChangesModal = document.getElementById('requestChangesModal');
const closeRequestChangesModal = document.getElementById('closeRequestChangesModal');
const cancelChangesBtn = document.getElementById('cancelChangesBtn');
const requestChangesForm = document.getElementById('requestChangesForm');
const applyChangesBtn = document.getElementById('applyChangesBtn');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navItems = document.querySelectorAll('.nav-item');
const pageContents = document.querySelectorAll('.page-content');

// Store saved blogs
let savedBlogs = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    populateTrendingTopics();
    checkMediumConnection();
    loadSavedMediumConnection();
    loadSavedBlogs();
    loadProfileData();
    loadCustomizeSettings();
    updateAccountInfo();
    loadThemeSettings(); // Load theme on page load
});

// Event Listeners
function initializeEventListeners() {
    // Ask bar
    askButton.addEventListener('click', handleAskClick);
    topicInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAskClick();
        }
    });

    // Modal
    closeModal.addEventListener('click', closeModalDialog);
    cancelButton.addEventListener('click', closeModalDialog);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModalDialog();
        }
    });

    // Form submission
    blogForm.addEventListener('submit', handleFormSubmit);

    // Suggestion bar
    suggestionToggle.addEventListener('click', toggleSuggestionPanel);
    closeSuggestions.addEventListener('click', toggleSuggestionPanel);

    // Medium connection
    mediumConnectBtn.addEventListener('click', openMediumModal);
    closeMediumModal.addEventListener('click', closeMediumModalDialog);
    cancelMediumBtn.addEventListener('click', closeMediumModalDialog);
    mediumModalOverlay.addEventListener('click', (e) => {
        if (e.target === mediumModalOverlay) {
            closeMediumModalDialog();
        }
    });
    mediumConnectionForm.addEventListener('submit', handleMediumConnection);
    googleSignInBtn.addEventListener('click', handleGoogleSignIn);

    // Publish permission modal
    closePublishModal.addEventListener('click', closePublishPermissionModal);
    cancelPublishBtn.addEventListener('click', closePublishPermissionModal);
    publishPermissionModal.addEventListener('click', (e) => {
        if (e.target === publishPermissionModal) {
            closePublishPermissionModal();
        }
    });
    confirmPublishBtn.addEventListener('click', handleConfirmPublish);
    generateKeywordsBtn.addEventListener('click', generateMoreKeywords);

    // Everen AI Agent
    everenToggle.addEventListener('click', toggleEverenChat);
    closeEverenChat.addEventListener('click', toggleEverenChat);
    everenSendBtn.addEventListener('click', handleEverenMessage);
    everenInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleEverenMessage();
        }
    });

    // Sidebar Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            navigateToPage(page);
            closeSidebar();
        });
    });

    sidebarToggle.addEventListener('click', toggleSidebar);
    mobileMenuToggle.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Account Page
    document.getElementById('accountConnectBtn').addEventListener('click', () => {
        openMediumModal();
    });
    document.getElementById('accountApiBtn').addEventListener('click', () => {
        const apiKey = prompt('Enter your OpenAI API Key:');
        if (apiKey) {
            localStorage.setItem('openaiApiKey', apiKey);
            updateAccountInfo();
            alert('API Key saved!');
        }
    });
    document.getElementById('exportDataBtn').addEventListener('click', exportData);
    document.getElementById('clearDataBtn').addEventListener('click', clearAllData);

    // Profile Page
    document.getElementById('profileForm').addEventListener('submit', handleProfileSave);

    // Customize Page
    document.getElementById('customizeForm').addEventListener('submit', handleCustomizeSave);
    
    // Theme customization
    document.getElementById('themeForm').addEventListener('submit', handleThemeSave);
    document.getElementById('themePreset').addEventListener('change', handleThemePresetChange);
    document.getElementById('resetThemeBtn').addEventListener('click', resetTheme);
    
    // Color picker synchronization
    const colorInputs = ['primaryColor', 'secondaryColor', 'accentColor', 'darkColor'];
    colorInputs.forEach(colorId => {
        const colorPicker = document.getElementById(colorId);
        const colorText = document.getElementById(colorId + 'Text');
        if (colorPicker && colorText) {
            colorPicker.addEventListener('input', (e) => {
                colorText.value = e.target.value.toUpperCase();
                updateThemePreview();
            });
            colorText.addEventListener('input', (e) => {
                if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                    colorPicker.value = e.target.value;
                    updateThemePreview();
                }
            });
            colorText.addEventListener('blur', (e) => {
                if (!/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                    e.target.value = colorPicker.value.toUpperCase();
                }
            });
        }
    });

    // Previous Blogs Page - Display on navigation
    const navPreviousBlogs = document.getElementById('navPreviousBlogs');
    if (navPreviousBlogs) {
        navPreviousBlogs.addEventListener('click', () => {
            displayPreviousBlogs();
        });
    }

    // Blog actions
    publishToMediumBtn.addEventListener('click', handlePublishToMedium);
    downloadBlogBtn.addEventListener('click', handleDownloadBlog);
    copyBlogBtn.addEventListener('click', handleCopyBlog);
    requestChangesBtn.addEventListener('click', openRequestChangesModal);
    closeRequestChangesModal.addEventListener('click', closeRequestChangesModalDialog);
    cancelChangesBtn.addEventListener('click', closeRequestChangesModalDialog);
    requestChangesModal.addEventListener('click', (e) => {
        if (e.target === requestChangesModal) {
            closeRequestChangesModalDialog();
        }
    });
    requestChangesForm.addEventListener('submit', handleRequestChanges);

    // Footer buttons
    createArticleBtn.addEventListener('click', () => handleContentTypeSelection('article'));
    createEssayBtn.addEventListener('click', () => handleContentTypeSelection('essay'));
    helpBtn.addEventListener('click', openHelpModal);
    faqBtn.addEventListener('click', openHelpModal);
    closeHelpModal.addEventListener('click', closeHelpModalDialog);
    helpModalOverlay.addEventListener('click', (e) => {
        if (e.target === helpModalOverlay) {
            closeHelpModalDialog();
        }
    });
}

// Handle Ask Button Click
function handleAskClick() {
    const topic = topicInput.value.trim();
    
    if (!topic) {
        showError('Please enter a topic to generate a blog.');
        return;
    }

    currentTopic = topic;
    // Hide previous blog actions
    blogActions.style.display = 'none';
    // Navigate to home if not already there
    navigateToPage('home');
    openModalDialog();
}

// Modal Management
function openModalDialog() {
    // Check if there's a preferred content type
    const preferredType = sessionStorage.getItem('preferredContentType');
    if (preferredType) {
        const contentTypeSelect = document.getElementById('contentType');
        if (contentTypeSelect) {
            contentTypeSelect.value = preferredType;
        }
        // Clear the preference after using it
        sessionStorage.removeItem('preferredContentType');
    }
    
    // Apply default settings
    applyDefaultSettings();
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModalDialog() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Form Submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const contentType = document.getElementById('contentType').value;
    const wordCount = document.getElementById('wordCount').value;
    const tone = document.getElementById('tone').value;
    const includePicture = document.querySelector('input[name="includePicture"]:checked').value === 'yes';

    closeModalDialog();
    showLoading(true);

    try {
        // Generate blog content
        const blogContent = await generateBlog(currentTopic, wordCount, tone, contentType);
        
        // Generate image if requested
        let imageUrl = null;
        if (includePicture) {
            imageUrl = await generateImage(currentTopic);
        }

        // Store for actions
        currentBlogContent = blogContent;
        currentBlogImage = imageUrl;

        // Display results
        displayBlog(blogContent, imageUrl, currentTopic);
        
        // Save to history
        saveBlogToHistory(currentTopic, blogContent, imageUrl, contentType, wordCount, tone);
        
        // Show action buttons
        blogActions.style.display = 'flex';
    } catch (error) {
        console.error('Error generating blog:', error);
        showError(`Failed to generate blog: ${error.message}. Please check your API key and try again.`);
    } finally {
        showLoading(false);
    }
}

// Generate Blog Content using OpenAI GPT
async function generateBlog(topic, wordCount, tone, contentType = 'blog') {
    if (OPENAI_API_KEY === 'your-api-key-here') {
        // Return mock content for demo purposes
        return generateMockBlog(topic, wordCount, tone, contentType);
    }

    let contentInstruction = '';
    switch(contentType) {
        case 'article':
            contentInstruction = 'Write a comprehensive, informative article';
            break;
        case 'essay':
            contentInstruction = 'Write a well-structured academic essay with a clear thesis statement, supporting arguments, and conclusion';
            break;
        case 'blog':
        default:
            contentInstruction = 'Write a comprehensive, engaging blog post';
    }

    const prompt = `${contentInstruction} about "${topic}". 
    Requirements:
    - Word count: approximately ${wordCount} words
    - Tone: ${tone}
    - Include an introduction, main body with 3-4 key points, and a conclusion
    - Make it informative and well-structured
    - Use proper formatting with headings and paragraphs
    - Make it engaging and readable
    ${contentType === 'essay' ? '- Include clear arguments, evidence, and analysis' : ''}`;

    try {
        const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4',
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert blogger who writes engaging, well-structured blog posts.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: Math.min(parseInt(wordCount) * 2, 4000),
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to generate blog');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        // Fallback to mock content if API fails
        console.warn('API call failed, using mock content:', error);
        return generateMockBlog(topic, wordCount, tone, contentType);
    }
}

// Generate Image using Unsplash (Open Source)
async function generateImage(topic) {
    // Use Unsplash Source API (no key required for basic usage)
    // This provides high-quality, free images from Unsplash
    const query = encodeURIComponent(topic.split(' ').slice(0, 3).join(' '));
    
    try {
        // Try Unsplash API if key is provided, otherwise use Unsplash Source
        if (UNSPLASH_API_KEY) {
            const response = await fetch(
                `${UNSPLASH_API_URL}/photos/random?query=${query}&orientation=landscape&client_id=${UNSPLASH_API_KEY}`,
                {
                    method: 'GET'
                }
            );

            if (response.ok) {
                const data = await response.json();
                return data.urls?.regular || data.urls?.full || data.urls?.raw;
            }
        }
        
        // Fallback to Unsplash Source (no API key needed)
        // Using Unsplash Source API - free and open
        const unsplashSourceUrl = `https://source.unsplash.com/1600x900/?${query}`;
        
        // For better reliability, try multiple image providers
        const imageProviders = [
            unsplashSourceUrl,
            `https://source.unsplash.com/featured/1600x900/?${query},nature`,
            `https://picsum.photos/1600/900?random=${Date.now()}`
        ];
        
        // Return the first provider (Unsplash Source)
        return imageProviders[0];
    } catch (error) {
        console.warn('Image generation failed, using fallback:', error);
        // Fallback to Picsum (Lorem Picsum) - another free image service
        return `https://picsum.photos/1600/900?random=${Date.now()}`;
    }
}

// Generate Mock Blog Content (for demo/testing)
function generateMockBlog(topic, wordCount, tone, contentType = 'blog') {
    const wordCountNum = parseInt(wordCount);
    
    let content = '';
    let introText = '';
    let conclusionText = '';
    
    if (contentType === 'essay') {
        content = `# ${topic}: An Analytical Perspective\n\n`;
        introText = `This essay examines the multifaceted nature of ${topic}, presenting a comprehensive analysis of its key components, implications, and significance. Through careful examination of the available evidence and theoretical frameworks, this discussion aims to provide a nuanced understanding of the subject matter.\n\n`;
        conclusionText = `In conclusion, this analysis has demonstrated that ${topic} represents a complex and multifaceted phenomenon with significant implications. The evidence presented supports the view that a comprehensive understanding requires careful consideration of multiple factors and perspectives. Further research in this area would undoubtedly contribute to our collective knowledge and understanding.`;
    } else if (contentType === 'article') {
        content = `# ${topic}\n\n`;
        introText = `In this comprehensive article, we delve into the essential aspects of ${topic}, providing readers with valuable insights and practical information. Our exploration covers key concepts, current trends, and actionable advice to help you navigate this important subject.\n\n`;
        conclusionText = `To summarize, ${topic} represents an important area of focus with numerous practical applications. By understanding the key principles and applying them thoughtfully, individuals can achieve meaningful results. We encourage continued learning and exploration of this fascinating topic.`;
    } else {
        content = `# ${topic}\n\n`;
        introText = `Welcome to our comprehensive guide on ${topic}. In this blog post, we'll explore the key aspects and provide you with actionable insights that you can apply immediately.\n\n`;
        conclusionText = `We hope this guide has been helpful in your journey with ${topic}. Remember, the key to success is consistent application and continuous learning. Feel free to share your thoughts and experiences in the comments below!`;
    }
    
    content += introText;
    content += `## Introduction\n\n`;
    content += `${topic} is a topic that has gained significant attention in recent times. Understanding its nuances can help you make informed decisions and improve various aspects of your life. Whether you're a beginner or looking to deepen your knowledge, this guide will provide valuable information.\n\n`;
    
    content += `## Key Points\n\n`;
    
    for (let i = 1; i <= 3; i++) {
        content += `### Point ${i}: Understanding the Fundamentals\n\n`;
        content += `One of the most important aspects of ${topic} is understanding its fundamental principles. This involves recognizing the core concepts and how they interact with each other. By grasping these basics, you can build a solid foundation for further learning and application.\n\n`;
        content += `Practical applications of this knowledge can be seen in various contexts. Many people have found success by applying these principles consistently and with dedication. The key is to start with small steps and gradually build upon your understanding.\n\n`;
    }
    
    content += `## Conclusion\n\n`;
    content += conclusionText;
    
    return content;
}

// Display Blog Content
function displayBlog(content, imageUrl, topic) {
    blogDisplay.innerHTML = '';

    const blogContentDiv = document.createElement('div');
    blogContentDiv.className = 'blog-content';

    // Add image if available
    if (imageUrl) {
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = topic;
        img.className = 'blog-image';
        img.loading = 'lazy';
        img.onerror = function() {
            // Fallback if image fails to load
            this.src = `https://picsum.photos/1600/900?random=${Date.now()}`;
        };
        blogContentDiv.appendChild(img);
    }

    // Add blog text
    const blogTextDiv = document.createElement('div');
    blogTextDiv.className = 'blog-text';
    
    // Convert markdown-like formatting to HTML
    const formattedContent = formatBlogContent(content);
    blogTextDiv.innerHTML = formattedContent;
    
    blogContentDiv.appendChild(blogTextDiv);
    blogDisplay.appendChild(blogContentDiv);

    // Scroll to blog content
    blogDisplay.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Format Blog Content (convert markdown-like to HTML)
function formatBlogContent(content) {
    let html = content;
    
    // Convert headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Convert paragraphs (lines separated by double newlines)
    html = html.split('\n\n').map(paragraph => {
        paragraph = paragraph.trim();
        if (paragraph && !paragraph.match(/^<h[1-6]>/) && !paragraph.match(/^<ul>/) && !paragraph.match(/^<ol>/)) {
            return `<p>${paragraph}</p>`;
        }
        return paragraph;
    }).join('\n');
    
    // Convert single newlines to line breaks within paragraphs
    html = html.replace(/(<p>.*?)<\/p>/gim, (match, pContent) => {
        return pContent.replace(/\n/g, '<br>') + '</p>';
    });
    
    // Convert lists (basic support)
    html = html.replace(/^\* (.*$)/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    return html;
}

// Trending Topics
function populateTrendingTopics() {
    const categoriesDiv = document.getElementById('suggestionCategories');
    categoriesDiv.innerHTML = '';

    Object.keys(trendingTopics).forEach(category => {
        const categorySection = document.createElement('div');
        categorySection.className = 'category-section';

        const categoryTitle = document.createElement('div');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category.replace('-', ' ').toUpperCase();
        categorySection.appendChild(categoryTitle);

        trendingTopics[category].forEach(topic => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.innerHTML = `<span>${topic}</span>`;
            item.addEventListener('click', () => {
                topicInput.value = topic;
                toggleSuggestionPanel();
                handleAskClick();
            });
            categorySection.appendChild(item);
        });

        categoriesDiv.appendChild(categorySection);
    });
}

function toggleSuggestionPanel() {
    suggestionPanel.classList.toggle('active');
}

// Loading State
function showLoading(show) {
    if (show) {
        loadingOverlay.classList.add('active');
    } else {
        loadingOverlay.classList.remove('active');
    }
}

// Error Handling
function showError(message) {
    blogDisplay.innerHTML = '';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    blogDisplay.appendChild(errorDiv);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
            blogDisplay.innerHTML = `
                <div class="welcome-message">
                    <h2>Welcome to AI Blog Generator</h2>
                    <p>Enter a topic above or choose from trending suggestions to get started!</p>
                </div>
            `;
        }
    }, 5000);
}

// Medium Integration Functions
function openMediumModal() {
    mediumModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMediumModalDialog() {
    mediumModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function handleMediumConnection(e) {
    e.preventDefault();
    const email = document.getElementById('mediumEmail').value.trim();
    const accessToken = document.getElementById('mediumAccessToken').value.trim();
    const username = document.getElementById('mediumUsername').value.trim();

    if (!accessToken) {
        alert('Please enter your Medium access token');
        return;
    }

    // Store connection info
    mediumAccessToken = accessToken;
    mediumUsername = username;
    mediumEmail = email;
    mediumConnected = true;

    // Save to localStorage
    localStorage.setItem('mediumAccessToken', accessToken);
    localStorage.setItem('mediumConnectionMethod', 'manual');
    if (username) {
        localStorage.setItem('mediumUsername', username);
    }
    if (email) {
        localStorage.setItem('mediumEmail', email);
    }

    // Update UI
    mediumConnectBtn.classList.add('connected');
    mediumConnectBtn.innerHTML = '<span>📝</span> Connected to Medium ✓';
    
        closeMediumModalDialog();
        alert('Successfully connected to Medium!');
        updateAccountInfo();
}

function checkMediumConnection() {
    const savedToken = localStorage.getItem('mediumAccessToken');
    if (savedToken) {
        mediumAccessToken = savedToken;
        mediumUsername = localStorage.getItem('mediumUsername') || '';
        mediumEmail = localStorage.getItem('mediumEmail') || '';
        mediumConnected = true;
        mediumConnectBtn.classList.add('connected');
        mediumConnectBtn.innerHTML = '<span>📝</span> Connected to Medium ✓';
        updateAccountInfo();
    }
}

function loadSavedMediumConnection() {
    if (mediumConnected && mediumAccessToken) {
        document.getElementById('mediumAccessToken').value = mediumAccessToken;
        if (mediumUsername) {
            document.getElementById('mediumUsername').value = mediumUsername;
        }
    }
}

async function handlePublishToMedium() {
    if (!mediumConnected) {
        alert('Please connect to Medium first');
        openMediumModal();
        return;
    }

    if (!currentBlogContent) {
        alert('No blog content to publish');
        return;
    }

    // Show permission modal first
    openPublishPermissionModal();
}

// Google Sign-In Handler
async function handleGoogleSignIn() {
    // Note: In production, this would use Google OAuth 2.0
    // For demo purposes, we'll simulate the flow
    showLoading(true);
    
    try {
        // Simulate Google sign-in process
        // In production, you would use Google Identity Services
        const email = prompt('Enter your Google email address:');
        if (!email) {
            showLoading(false);
            return;
        }

        // Simulate OAuth flow
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Store email and mark as connected via Google
        mediumEmail = email;
        mediumConnected = true;
        localStorage.setItem('mediumEmail', email);
        localStorage.setItem('mediumConnectionMethod', 'google');

        // Update UI
        mediumConnectBtn.classList.add('connected');
        mediumConnectBtn.innerHTML = '<span>📝</span> Connected to Medium ✓';
        
        closeMediumModalDialog();
        alert('Successfully connected to Medium with Google!');
        updateAccountInfo();
    } catch (error) {
        console.error('Google sign-in error:', error);
        alert('Failed to connect with Google. Please try again or use the manual method.');
    } finally {
        showLoading(false);
    }
}

// Open Publish Permission Modal
function openPublishPermissionModal() {
    // Generate keywords first
    generateKeywordsForTopic(currentTopic);
    
    // Populate modal with details
    document.getElementById('publishTitle').textContent = currentTopic;
    const contentType = document.getElementById('contentType')?.value || 'blog';
    document.getElementById('publishContentType').textContent = contentType.charAt(0).toUpperCase() + contentType.slice(1);
    
    // Show current keywords
    displayKeywords();
    
    publishPermissionModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePublishPermissionModal() {
    publishPermissionModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Generate Keywords
async function generateKeywordsForTopic(topic) {
    selectedKeywords = [];
    generatedKeywords = [];
    
    // Extract basic keywords from topic
    const topicWords = topic.toLowerCase().split(' ').filter(word => word.length > 3);
    selectedKeywords = [...topicWords];
    
    // Generate additional keywords using AI or predefined suggestions
    if (OPENAI_API_KEY !== 'your-api-key-here') {
        try {
            const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a SEO and content marketing expert. Generate 10-15 relevant keywords and tags for blog posts that will help beginners get better reach on Medium and other platforms. Focus on popular, searchable terms.'
                        },
                        {
                            role: 'user',
                            content: `Generate effective keywords for a blog post about "${topic}". Include beginner-friendly, trending, and searchable keywords that will help this post get discovered. Return only a comma-separated list of keywords.`
                        }
                    ],
                    max_tokens: 150,
                    temperature: 0.7
                })
            });

            if (response.ok) {
                const data = await response.json();
                const keywordString = data.choices[0].message.content;
                generatedKeywords = keywordString.split(',').map(k => k.trim()).filter(k => k.length > 0);
            }
        } catch (error) {
            console.warn('Keyword generation failed, using fallback:', error);
        }
    }
    
    // Fallback to predefined keyword suggestions
    if (generatedKeywords.length === 0) {
        generatedKeywords = generateFallbackKeywords(topic);
    }
    
    displaySuggestedKeywords();
}

function generateFallbackKeywords(topic) {
    const commonKeywords = [
        'beginner guide', 'tips', 'how to', 'productivity', 'self improvement',
        'lifestyle', 'wellness', 'technology', 'business', 'career',
        'learning', 'growth', 'success', 'motivation', 'inspiration',
        'digital marketing', 'writing', 'blogging', 'content creation',
        'personal development', 'mindset', 'health', 'fitness', 'education'
    ];
    
    const topicWords = topic.toLowerCase();
    const relevantKeywords = commonKeywords.filter(kw => 
        topicWords.includes(kw.split(' ')[0]) || 
        kw.includes(topicWords.split(' ')[0])
    );
    
    // Add topic-related variations
    const variations = [
        `${topic} guide`,
        `${topic} tips`,
        `how to ${topic}`,
        `${topic} for beginners`,
        `best ${topic}`,
        `${topic} strategies`
    ];
    
    return [...variations, ...relevantKeywords].slice(0, 12);
}

function displayKeywords() {
    const keywordsContainer = document.getElementById('publishKeywords');
    keywordsContainer.innerHTML = '';
    
    selectedKeywords.forEach(keyword => {
        const tag = document.createElement('span');
        tag.className = 'keyword-tag';
        tag.textContent = keyword;
        keywordsContainer.appendChild(tag);
    });
}

function displaySuggestedKeywords() {
    const suggestedContainer = document.getElementById('suggestedKeywords');
    if (!suggestedContainer) return;
    
    suggestedContainer.innerHTML = '';
    
    if (generatedKeywords.length === 0) {
        suggestedContainer.innerHTML = '<p style="color: var(--text-light); font-size: 0.9rem;">Generating keywords...</p>';
        return;
    }
    
    generatedKeywords.forEach(keyword => {
        const keywordBtn = document.createElement('button');
        keywordBtn.className = 'suggested-keyword';
        keywordBtn.textContent = keyword;
        keywordBtn.addEventListener('click', () => {
            keywordBtn.classList.toggle('selected');
            if (keywordBtn.classList.contains('selected')) {
                if (!selectedKeywords.includes(keyword)) {
                    selectedKeywords.push(keyword);
                }
            } else {
                selectedKeywords = selectedKeywords.filter(k => k !== keyword);
            }
            displayKeywords();
        });
        suggestedContainer.appendChild(keywordBtn);
    });
}

async function generateMoreKeywords() {
    generateKeywordsBtn.textContent = 'Generating...';
    generateKeywordsBtn.disabled = true;
    
    await generateKeywordsForTopic(currentTopic);
    displaySuggestedKeywords();
    
    generateKeywordsBtn.textContent = 'Generate More Keywords';
    generateKeywordsBtn.disabled = false;
}

async function handleConfirmPublish() {
    const publishStatus = document.querySelector('input[name="publishStatus"]:checked').value;
    
    closePublishPermissionModal();
    showLoading(true);
    
    try {
        // Use selected keywords or fallback to generated ones
        const tagsToUse = selectedKeywords.length > 0 ? selectedKeywords : generatedKeywords.slice(0, 5);
        
        const response = await fetch('https://api.medium.com/v1/posts', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${mediumAccessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: currentTopic,
                contentFormat: 'markdown',
                content: currentBlogContent,
                tags: tagsToUse,
                publishStatus: publishStatus
            })
        });

        if (response.ok) {
            const data = await response.json();
            alert(`Successfully ${publishStatus === 'draft' ? 'saved as draft' : 'published'} to Medium!`);
            if (data.data?.url) {
                window.open(data.data.url, '_blank');
            }
        } else {
            throw new Error('Failed to publish to Medium');
        }
    } catch (error) {
        console.error('Error publishing to Medium:', error);
        alert('Failed to publish to Medium. Please check your access token and try again.\n\nNote: Medium API requires proper OAuth setup. For production use, implement server-side authentication.');
    } finally {
        showLoading(false);
    }
}

// Blog Actions
function handleDownloadBlog() {
    if (!currentBlogContent) {
        alert('No blog content to download');
        return;
    }

    const blob = new Blob([currentBlogContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentTopic.replace(/\s+/g, '-').toLowerCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function handleCopyBlog() {
    if (!currentBlogContent) {
        alert('No blog content to copy');
        return;
    }

    navigator.clipboard.writeText(currentBlogContent).then(() => {
        const originalText = copyBlogBtn.innerHTML;
        copyBlogBtn.innerHTML = '<span>✓</span> Copied!';
        setTimeout(() => {
            copyBlogBtn.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy content. Please try selecting and copying manually.');
    });
}

// Content Type Selection
function handleContentTypeSelection(contentType) {
    // Check if there's already a topic
    const topic = topicInput.value.trim();
    
    if (topic) {
        // If topic exists, set preference and open modal
        sessionStorage.setItem('preferredContentType', contentType);
        currentTopic = topic;
        openModalDialog();
    } else {
        // If no topic, focus input and set preference
        topicInput.focus();
        sessionStorage.setItem('preferredContentType', contentType);
        const typeName = contentType === 'article' ? 'Article' : 'Essay';
        alert(`Content type set to ${typeName}. Enter your topic and click "Generate Blog" to create your ${typeName.toLowerCase()}.`);
    }
}

// Help Modal
function openHelpModal() {
    helpModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeHelpModalDialog() {
    helpModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Everen AI Agent Functions
function toggleEverenChat() {
    everenChat.classList.toggle('active');
    if (everenChat.classList.contains('active')) {
        everenInput.focus();
    }
}

async function handleEverenMessage() {
    const message = everenInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addEverenMessage(message, 'user');
    everenInput.value = '';

    // Show typing indicator
    const typingIndicator = addTypingIndicator();

    // Get response from Everen
    const response = await getEverenResponse(message);
    
    // Simulate thinking time for natural feel
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Remove typing indicator
    typingIndicator.remove();
    
    // Add bot response
    addEverenMessage(response, 'bot');
}

function addEverenMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `everen-message ${type}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Format message (support basic markdown)
    const formattedMessage = formatEverenMessage(message);
    contentDiv.innerHTML = formattedMessage;
    
    messageDiv.appendChild(contentDiv);
    everenMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    everenMessages.scrollTop = everenMessages.scrollHeight;
}

function addTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'everen-message bot-message';
    typingDiv.id = 'typing-indicator';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = '<p>Everen is typing...</p>';
    
    typingDiv.appendChild(contentDiv);
    everenMessages.appendChild(typingDiv);
    everenMessages.scrollTop = everenMessages.scrollHeight;
    
    return typingDiv;
}

function formatEverenMessage(message) {
    // Convert basic markdown to HTML
    let html = message;
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    html = html.replace(/\n/g, '<br>');
    
    // Convert list items
    html = html.replace(/^\- (.*$)/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    return html;
}

async function getEverenResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if using OpenAI API
    if (OPENAI_API_KEY !== 'your-api-key-here') {
        try {
            const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: `You are Everen, a friendly and helpful AI assistant for the AI Blog Generator website. You help users with ANY questions related to the website, including:
- How to use the blog generator
- Understanding features and functionality
- Troubleshooting issues
- Tips for better blog posts
- Medium integration
- Account and profile settings
- Customization options
- Navigation and UI questions
- Technical questions about the website
- General website usage

Be concise, friendly, and helpful. Answer any website-related question comprehensively. Keep responses informative but under 250 words. If the question is not related to the website, politely redirect to website-related topics.`
                        },
                        {
                            role: 'user',
                            content: userMessage
                        }
                    ],
                    max_tokens: 300,
                    temperature: 0.7
                })
            });

            if (response.ok) {
                const data = await response.json();
                return data.choices[0].message.content;
            }
        } catch (error) {
            console.warn('Everen API call failed, using fallback:', error);
        }
    }
    
    // Enhanced fallback with broader website knowledge
    return getEnhancedFallbackEverenResponse(lowerMessage, userMessage);
}

// Sidebar Navigation Functions
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}

function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

function navigateToPage(pageName) {
    // Remove active class from all nav items and pages
    navItems.forEach(item => item.classList.remove('active'));
    pageContents.forEach(page => page.classList.remove('active'));

    // Add active class to selected nav item
    const activeNav = document.querySelector(`[data-page="${pageName}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    // Convert page name to page ID format
    let pageId = 'page';
    if (pageName === 'previous-blogs') {
        pageId = 'pagePreviousBlogs';
    } else {
        pageId = 'page' + pageName.charAt(0).toUpperCase() + pageName.slice(1);
    }

    // Show selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    // Special handling for Previous Blogs page
    if (pageName === 'previous-blogs') {
        displayPreviousBlogs();
    }
}

// Save Blog Function
function saveBlogToHistory(topic, content, imageUrl, contentType, wordCount, tone) {
    const blog = {
        id: Date.now().toString(),
        topic: topic,
        content: content,
        imageUrl: imageUrl,
        contentType: contentType,
        wordCount: wordCount,
        tone: tone,
        date: new Date().toISOString(),
        timestamp: Date.now()
    };

    savedBlogs.unshift(blog); // Add to beginning
    if (savedBlogs.length > 50) {
        savedBlogs = savedBlogs.slice(0, 50); // Keep only last 50
    }

    localStorage.setItem('savedBlogs', JSON.stringify(savedBlogs));
    if (document.getElementById('pagePreviousBlogs').classList.contains('active')) {
        displayPreviousBlogs();
    }
}

// Load Saved Blogs
function loadSavedBlogs() {
    const saved = localStorage.getItem('savedBlogs');
    if (saved) {
        savedBlogs = JSON.parse(saved);
    }
}

// Display Previous Blogs
function displayPreviousBlogs() {
    const blogsList = document.getElementById('blogsList');
    if (savedBlogs.length === 0) {
        blogsList.innerHTML = `
            <div class="empty-state">
                <p>📝</p>
                <p>No blogs yet</p>
                <p>Start creating your first blog to see it here!</p>
            </div>
        `;
        return;
    }

    blogsList.innerHTML = savedBlogs.map(blog => {
        const date = new Date(blog.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });

        return `
            <div class="blog-card" data-blog-id="${blog.id}">
                <div class="blog-card-header">
                    <h3 class="blog-card-title">${blog.topic}</h3>
                    <span class="blog-card-date">${formattedDate}</span>
                </div>
                <div class="blog-card-meta">
                    <span>${blog.contentType}</span>
                    <span>${blog.wordCount} words</span>
                    <span>${blog.tone}</span>
                </div>
                <div class="blog-card-actions">
                    <button class="blog-card-btn primary" onclick="viewBlog('${blog.id}')">View</button>
                    <button class="blog-card-btn secondary" onclick="deleteBlog('${blog.id}')">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

// View Blog
function viewBlog(blogId) {
    const blog = savedBlogs.find(b => b.id === blogId);
    if (!blog) return;

    navigateToPage('home');
    displayBlog(blog.content, blog.imageUrl, blog.topic);
    currentBlogContent = blog.content;
    currentBlogImage = blog.imageUrl;
    currentTopic = blog.topic;
    blogActions.style.display = 'flex';
}

// Delete Blog
function deleteBlog(blogId) {
    if (confirm('Are you sure you want to delete this blog?')) {
        savedBlogs = savedBlogs.filter(b => b.id !== blogId);
        localStorage.setItem('savedBlogs', JSON.stringify(savedBlogs));
        displayPreviousBlogs();
    }
}

// Profile Functions
function loadProfileData() {
    const profileData = localStorage.getItem('profileData');
    if (profileData) {
        const data = JSON.parse(profileData);
        document.getElementById('profileDisplayName').value = data.displayName || '';
        document.getElementById('profileBio').value = data.bio || '';
        document.getElementById('profileWebsite').value = data.website || '';
        document.getElementById('profileName').textContent = data.displayName || 'Blog Writer';
        document.getElementById('profileEmail').textContent = data.email || 'No email set';
    }
}

function handleProfileSave(e) {
    e.preventDefault();
    const profileData = {
        displayName: document.getElementById('profileDisplayName').value,
        bio: document.getElementById('profileBio').value,
        website: document.getElementById('profileWebsite').value,
        email: mediumEmail || localStorage.getItem('mediumEmail') || ''
    };

    localStorage.setItem('profileData', JSON.stringify(profileData));
    document.getElementById('profileName').textContent = profileData.displayName || 'Blog Writer';
    document.getElementById('profileEmail').textContent = profileData.email || 'No email set';
    alert('Profile saved successfully!');
}

// Customize Functions
function loadCustomizeSettings() {
    const settings = localStorage.getItem('customizeSettings');
    if (settings) {
        const data = JSON.parse(settings);
        if (data.defaultWordCount) document.getElementById('defaultWordCount').value = data.defaultWordCount;
        if (data.defaultTone) document.getElementById('defaultTone').value = data.defaultTone;
        if (data.defaultContentType) document.getElementById('defaultContentType').value = data.defaultContentType;
        if (data.defaultIncludeImage !== undefined) document.getElementById('defaultIncludeImage').checked = data.defaultIncludeImage;
    }
}

function handleCustomizeSave(e) {
    e.preventDefault();
    const settings = {
        defaultWordCount: document.getElementById('defaultWordCount').value,
        defaultTone: document.getElementById('defaultTone').value,
        defaultContentType: document.getElementById('defaultContentType').value,
        defaultIncludeImage: document.getElementById('defaultIncludeImage').checked
    };

    localStorage.setItem('customizeSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
}

// Theme Customization Functions
const themePresets = {
    'pastel-green': {
        primary: '#E8F5E9',
        secondary: '#C8E6C9',
        accent: '#A5D6A7',
        dark: '#2E7D32'
    },
    'ocean-blue': {
        primary: '#E3F2FD',
        secondary: '#BBDEFB',
        accent: '#90CAF9',
        dark: '#1976D2'
    },
    'sunset-orange': {
        primary: '#FFF3E0',
        secondary: '#FFE0B2',
        accent: '#FFCC80',
        dark: '#F57C00'
    },
    'lavender-purple': {
        primary: '#F3E5F5',
        secondary: '#E1BEE7',
        accent: '#CE93D8',
        dark: '#7B1FA2'
    },
    'rose-pink': {
        primary: '#FCE4EC',
        secondary: '#F8BBD0',
        accent: '#F48FB1',
        dark: '#C2185B'
    }
};

function handleThemePresetChange(e) {
    const preset = e.target.value;
    if (preset === 'custom') {
        document.getElementById('customColorOptions').style.display = 'block';
    } else {
        document.getElementById('customColorOptions').style.display = 'none';
        if (themePresets[preset]) {
            const colors = themePresets[preset];
            document.getElementById('primaryColor').value = colors.primary;
            document.getElementById('primaryColorText').value = colors.primary.toUpperCase();
            document.getElementById('secondaryColor').value = colors.secondary;
            document.getElementById('secondaryColorText').value = colors.secondary.toUpperCase();
            document.getElementById('accentColor').value = colors.accent;
            document.getElementById('accentColorText').value = colors.accent.toUpperCase();
            document.getElementById('darkColor').value = colors.dark;
            document.getElementById('darkColorText').value = colors.dark.toUpperCase();
            updateThemePreview();
        }
    }
}

function updateThemePreview() {
    const primary = document.getElementById('primaryColor').value;
    const secondary = document.getElementById('secondaryColor').value;
    const accent = document.getElementById('accentColor').value;
    const dark = document.getElementById('darkColor').value;
    
    const previewPrimary = document.querySelector('.preview-primary');
    const previewSecondary = document.querySelector('.preview-secondary');
    const previewAccent = document.querySelector('.preview-accent');
    
    if (previewPrimary) {
        previewPrimary.style.background = primary;
        previewPrimary.style.color = dark;
    }
    if (previewSecondary) {
        previewSecondary.style.background = secondary;
        previewSecondary.style.color = dark;
    }
    if (previewAccent) {
        previewAccent.style.background = accent;
        previewAccent.style.color = dark;
    }
}

function handleThemeSave(e) {
    e.preventDefault();
    const themeSettings = {
        preset: document.getElementById('themePreset').value,
        primary: document.getElementById('primaryColor').value,
        secondary: document.getElementById('secondaryColor').value,
        accent: document.getElementById('accentColor').value,
        dark: document.getElementById('darkColor').value
    };
    
    localStorage.setItem('themeSettings', JSON.stringify(themeSettings));
    applyTheme(themeSettings);
    alert('Theme applied successfully!');
}

function loadThemeSettings() {
    const saved = localStorage.getItem('themeSettings');
    if (saved) {
        const themeSettings = JSON.parse(saved);
        document.getElementById('themePreset').value = themeSettings.preset || 'pastel-green';
        
        if (themeSettings.preset === 'custom') {
            document.getElementById('customColorOptions').style.display = 'block';
        }
        
        if (themeSettings.primary) {
            document.getElementById('primaryColor').value = themeSettings.primary;
            document.getElementById('primaryColorText').value = themeSettings.primary.toUpperCase();
        }
        if (themeSettings.secondary) {
            document.getElementById('secondaryColor').value = themeSettings.secondary;
            document.getElementById('secondaryColorText').value = themeSettings.secondary.toUpperCase();
        }
        if (themeSettings.accent) {
            document.getElementById('accentColor').value = themeSettings.accent;
            document.getElementById('accentColorText').value = themeSettings.accent.toUpperCase();
        }
        if (themeSettings.dark) {
            document.getElementById('darkColor').value = themeSettings.dark;
            document.getElementById('darkColorText').value = themeSettings.dark.toUpperCase();
        }
        
        updateThemePreview();
        applyTheme(themeSettings);
    }
}

function applyTheme(themeSettings) {
    const root = document.documentElement;
    root.style.setProperty('--primary-green', themeSettings.primary);
    root.style.setProperty('--secondary-green', themeSettings.secondary);
    root.style.setProperty('--accent-green', themeSettings.accent);
    root.style.setProperty('--dark-green', themeSettings.dark);
    
    // Update preview
    updateThemePreview();
}

function resetTheme() {
    if (confirm('Reset to default pastel green theme?')) {
        const defaultTheme = themePresets['pastel-green'];
        document.getElementById('themePreset').value = 'pastel-green';
        document.getElementById('customColorOptions').style.display = 'none';
        document.getElementById('primaryColor').value = defaultTheme.primary;
        document.getElementById('primaryColorText').value = defaultTheme.primary.toUpperCase();
        document.getElementById('secondaryColor').value = defaultTheme.secondary;
        document.getElementById('secondaryColorText').value = defaultTheme.secondary.toUpperCase();
        document.getElementById('accentColor').value = defaultTheme.accent;
        document.getElementById('accentColorText').value = defaultTheme.accent.toUpperCase();
        document.getElementById('darkColor').value = defaultTheme.dark;
        document.getElementById('darkColorText').value = defaultTheme.dark.toUpperCase();
        
        const themeSettings = {
            preset: 'pastel-green',
            ...defaultTheme
        };
        localStorage.setItem('themeSettings', JSON.stringify(themeSettings));
        applyTheme(themeSettings);
        alert('Theme reset to default!');
    }
}

// Account Functions
function updateAccountInfo() {
    // Update Medium status
    const accountMediumStatus = document.getElementById('accountMediumStatus');
    const accountEmail = document.getElementById('accountEmail');
    
    if (mediumConnected) {
        accountMediumStatus.textContent = 'Connected';
        accountMediumStatus.style.color = 'var(--dark-green)';
        accountEmail.textContent = mediumEmail || localStorage.getItem('mediumEmail') || 'Connected';
    } else {
        accountMediumStatus.textContent = 'Not Connected';
        accountMediumStatus.style.color = 'var(--text-light)';
        accountEmail.textContent = '-';
    }

    // Update API status
    const accountApiStatus = document.getElementById('accountApiStatus');
    const savedApiKey = localStorage.getItem('openaiApiKey');
    if (savedApiKey && savedApiKey !== 'your-api-key-here') {
        accountApiStatus.textContent = 'Configured';
        accountApiStatus.style.color = 'var(--dark-green)';
    } else {
        accountApiStatus.textContent = 'Not Configured';
        accountApiStatus.style.color = 'var(--text-light)';
    }
}

function exportData() {
    const data = {
        profile: localStorage.getItem('profileData'),
        blogs: savedBlogs,
        settings: localStorage.getItem('customizeSettings'),
        mediumConnection: mediumConnected ? {
            email: mediumEmail,
            username: mediumUsername
        } : null
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blog-generator-data-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('Data exported successfully!');
}

function clearAllData() {
    if (confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
        if (confirm('This will delete all your blogs, profile, and settings. Are you absolutely sure?')) {
            localStorage.clear();
            savedBlogs = [];
            mediumConnected = false;
            mediumAccessToken = '';
            mediumEmail = '';
            mediumUsername = '';
            location.reload();
        }
    }
}

// Apply Default Settings
function applyDefaultSettings() {
    const settings = localStorage.getItem('customizeSettings');
    if (settings) {
        const data = JSON.parse(settings);
        // Apply defaults when modal is open or when opening
        if (data.defaultWordCount) {
            const wordCountEl = document.getElementById('wordCount');
            if (wordCountEl) wordCountEl.value = data.defaultWordCount;
        }
        if (data.defaultTone) {
            const toneEl = document.getElementById('tone');
            if (toneEl) toneEl.value = data.defaultTone;
        }
        if (data.defaultContentType) {
            const contentTypeEl = document.getElementById('contentType');
            if (contentTypeEl) contentTypeEl.value = data.defaultContentType;
        }
        if (data.defaultIncludeImage !== undefined) {
            const imageRadio = document.querySelector(`input[name="includePicture"][value="${data.defaultIncludeImage ? 'yes' : 'no'}"]`);
            if (imageRadio) imageRadio.checked = true;
        }
    }
}

// Request Changes Functions
function openRequestChangesModal() {
    if (!currentBlogContent) {
        alert('No blog content to modify');
        return;
    }
    requestChangesModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('changeRequest').value = '';
    document.getElementById('changeRequest').focus();
}

function closeRequestChangesModalDialog() {
    requestChangesModal.classList.remove('active');
    document.body.style.overflow = '';
}

async function handleRequestChanges(e) {
    e.preventDefault();
    const changeRequest = document.getElementById('changeRequest').value.trim();
    
    if (!changeRequest) {
        alert('Please describe the changes you want to make');
        return;
    }

    closeRequestChangesModalDialog();
    showLoading(true);
    
    try {
        // Regenerate blog with changes
        const contentType = document.getElementById('contentType')?.value || 'blog';
        const wordCount = document.getElementById('wordCount')?.value || '1000';
        const tone = document.getElementById('tone')?.value || 'Casual';
        
        const modifiedContent = await generateBlogWithChanges(
            currentTopic, 
            currentBlogContent, 
            changeRequest, 
            wordCount, 
            tone, 
            contentType
        );
        
        // Update current blog content
        currentBlogContent = modifiedContent;
        
        // Update display
        displayBlog(modifiedContent, currentBlogImage, currentTopic);
        
        // Update saved blog
        const blogIndex = savedBlogs.findIndex(b => b.topic === currentTopic && b.content !== modifiedContent);
        if (blogIndex !== -1) {
            savedBlogs[blogIndex].content = modifiedContent;
            savedBlogs[blogIndex].date = new Date().toISOString();
            localStorage.setItem('savedBlogs', JSON.stringify(savedBlogs));
        }
        
        alert('Blog updated successfully!');
    } catch (error) {
        console.error('Error applying changes:', error);
        showError(`Failed to apply changes: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

async function generateBlogWithChanges(topic, originalContent, changeRequest, wordCount, tone, contentType) {
    if (OPENAI_API_KEY === 'your-api-key-here') {
        // Mock response for demo
        return originalContent + '\n\n[Modified based on: ' + changeRequest + ']';
    }

    const prompt = `You have an existing blog post about "${topic}". The user wants the following changes: "${changeRequest}"

Original content:
${originalContent.substring(0, 2000)}...

Please modify the blog post to incorporate the requested changes while maintaining:
- Word count: approximately ${wordCount} words
- Tone: ${tone}
- Content type: ${contentType}
- Quality and structure

Return the complete modified blog post.`;

    try {
        const response = await fetch(`${OPENAI_API_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4',
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert blog editor who modifies existing blog posts based on user requests while maintaining quality and structure.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: Math.min(parseInt(wordCount) * 2, 4000),
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to generate modified blog');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        // Fallback to mock
        console.warn('API call failed, using mock response:', error);
        return originalContent + '\n\n[Modified based on: ' + changeRequest + ']';
    }
}

function getEnhancedFallbackEverenResponse(message, originalMessage) {
    // Keyword-based responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return "Hello! I'm Everen, your AI assistant. How can I help you today? I can assist with:\n\n• Using the blog generator\n• Understanding content types (blog, article, essay)\n• Connecting to Medium\n• Keyword suggestions\n• Tips for better blog posts";
    }
    
    if (message.includes('how to') || message.includes('how do')) {
        if (message.includes('generate') || message.includes('create') || message.includes('blog')) {
            return "To generate a blog:\n\n1. Enter a topic in the ask bar or select from trending topics\n2. Click 'Generate Blog'\n3. Choose your preferences:\n   - Content type (Blog/Article/Essay)\n   - Word count\n   - Tone\n   - Include image (yes/no)\n4. Click 'Generate Blog' again\n\nYour content will be created and ready to publish!";
        }
        if (message.includes('connect') || message.includes('medium')) {
            return "To connect Medium:\n\n1. Click 'Connect to Medium' button in the header\n2. Choose either:\n   - 'Continue with Google' (recommended)\n   - Enter your email and access token manually\n3. Get your access token from Medium Settings > Security\n4. Click 'Connect Account'\n\nOnce connected, you can publish directly to Medium!";
        }
        if (message.includes('publish')) {
            return "To publish to Medium:\n\n1. First, connect your Medium account\n2. Generate your blog content\n3. Click 'Publish to Medium' button\n4. Review the permission modal:\n   - Check your title and content type\n   - Select suggested keywords for better reach\n   - Choose 'Draft' (recommended) or 'Public'\n5. Click 'Confirm & Publish'\n\nTip: Use suggested keywords to help beginners get better reach!";
        }
    }
    
    if (message.includes('keyword') || message.includes('tag')) {
        return "Keywords help your blog get discovered! Here's how:\n\n• **When publishing**: The system automatically generates relevant keywords\n• **Select keywords**: Click on suggested keywords to add them\n• **Generate more**: Click 'Generate More Keywords' for additional options\n• **Best practices**:\n  - Use 5-10 relevant keywords\n  - Include beginner-friendly terms\n  - Mix general and specific keywords\n  - Use trending topics when relevant";
    }
    
    if (message.includes('difference') || message.includes('blog') && message.includes('article') || message.includes('essay')) {
        return "Here are the differences:\n\n**Blog Post**:\n• Casual, engaging tone\n• Personal voice\n• Conversational style\n• Perfect for personal stories and experiences\n\n**Article**:\n• Informative and comprehensive\n• Well-researched content\n• Professional tone\n• Great for educational content\n\n**Essay**:\n• Academic structure\n• Clear thesis statement\n• Supporting arguments\n• Analysis and conclusion\n• Best for academic or analytical writing";
    }
    
    if (message.includes('image') || message.includes('picture') || message.includes('photo')) {
        return "Images are automatically generated from Unsplash (free, open-source images) based on your topic. Here's how:\n\n• When generating content, select 'Yes' for 'Include Animated Picture?'\n• The system finds relevant images automatically\n• Images are free to use and properly licensed\n• If image generation fails, a fallback image is used\n\nTip: Images make your blog more engaging and shareable!";
    }
    
    if (message.includes('tone') || message.includes('style')) {
        return "You can choose from 4 tones:\n\n• **Professional**: Formal, business-like, authoritative\n• **Casual**: Relaxed, conversational, friendly\n• **Friendly**: Warm, approachable, welcoming\n• **Inspirational**: Motivating, uplifting, encouraging\n\nChoose the tone that best matches your audience and content purpose!";
    }
    
    if (message.includes('word count') || message.includes('length')) {
        return "You can choose your word count:\n\n• **500 words**: Quick read, perfect for social media\n• **1000 words**: Standard blog post length\n• **1500 words**: Comprehensive content\n• **2000+ words**: In-depth, detailed articles\n\nLonger content often ranks better, but shorter content is more shareable. Choose based on your topic and audience!";
    }
    
    if (message.includes('medium') && (message.includes('error') || message.includes('problem') || message.includes('issue'))) {
        return "If you're having Medium connection issues:\n\n• Check your access token is correct\n• Ensure your token hasn't expired\n• Try disconnecting and reconnecting\n• Use 'Continue with Google' for easier setup\n• Make sure you have a Medium account\n\nIf problems persist, you can still download your blog and publish manually!";
    }
    
    if (message.includes('tip') || message.includes('help') || message.includes('advice')) {
        return "Here are some tips for better blog posts:\n\n• **Use keywords**: Select relevant keywords when publishing\n• **Add images**: Visual content gets more engagement\n• **Write consistently**: Regular posting builds audience\n• **Engage readers**: Ask questions, use stories\n• **Optimize titles**: Make them clear and compelling\n• **Use drafts**: Review before publishing publicly\n• **Share widely**: Promote on social media after publishing";
    }
    
    if (message.includes('trending') || message.includes('topic')) {
        return "To find trending topics:\n\n• Click the '💡 Trending Topics' button (top right)\n• Browse categories:\n  - Lifestyle\n  - Productivity\n  - Time Management\n  - Health\n  - School\n  - Careers\n  - Mindset\n• Click any topic to auto-fill and generate\n\nThese topics are popular and help your content get discovered!";
    }
    
    // Enhanced responses for website features
    if (message.includes('sidebar') || message.includes('navigation') || message.includes('menu')) {
        return "The sidebar is on the left side of the screen with these options:\n\n• **Home**: Main blog generation page\n• **Account**: Manage your account settings, API keys, and data\n• **Profile**: Edit your profile information\n• **Customize**: Set default blog settings and customize colors/themes\n• **Your Previous Blogs**: View and manage your saved blogs\n\nOn mobile, click the hamburger menu (☰) in the header to open the sidebar.";
    }
    
    if (message.includes('color') || message.includes('theme') || message.includes('customize')) {
        return "You can customize colors and themes in the **Customize** section:\n\n1. Go to the sidebar and click 'Customize'\n2. Scroll to 'Color & Theme Customization'\n3. Choose a preset theme or select 'Custom Colors'\n4. Use color pickers to choose your preferred colors\n5. See a live preview of your theme\n6. Click 'Apply Theme' to save\n\nAvailable presets: Pastel Green, Ocean Blue, Sunset Orange, Lavender Purple, Rose Pink, or create your own custom theme!";
    }
    
    if (message.includes('request') && message.includes('change')) {
        return "To request changes to your blog:\n\n1. After generating a blog, click the 'Request Changes' button\n2. Describe what you'd like to modify (e.g., 'Make it more engaging', 'Add more examples', 'Change tone to formal')\n3. Click 'Apply Changes'\n4. The AI will regenerate your blog with the requested modifications\n\nYou can request changes multiple times until you're satisfied!";
    }
    
    if (message.includes('save') || message.includes('storage') || message.includes('data')) {
        return "Your data is automatically saved:\n\n• **Blogs**: All generated blogs are saved to 'Your Previous Blogs'\n• **Profile**: Your profile information is saved\n• **Settings**: Customize settings are saved and applied automatically\n• **Theme**: Your color theme preferences are saved\n\nTo export all your data, go to Account > Export My Data. To clear everything, use Account > Clear All Data (with confirmation).";
    }
    
    if (message.includes('feature') || message.includes('what can') || message.includes('capabilities')) {
        return "This website offers many features:\n\n**Blog Generation**:\n• Generate blogs, articles, or essays\n• Customize word count, tone, and style\n• Auto-generate images from Unsplash\n• Request changes to generated content\n\n**Medium Integration**:\n• Connect via Google or manual token\n• Publish directly to Medium\n• Keyword suggestions for better reach\n• Permission confirmation before publishing\n\n**Management**:\n• Save and view previous blogs\n• Customize default settings\n• Personalize color themes\n• Manage profile and account\n\n**AI Assistant (Everen)**:\n• Get help with any website questions\n• Learn how to use features\n• Troubleshooting support\n\nAsk me about any specific feature for more details!";
    }
    
    // Default enhanced response
    return "I'm Everen, your AI assistant for this website! I can help you with:\n\n• **Website Navigation**: Sidebar, menus, pages\n• **Blog Generation**: How to create and customize blogs\n• **Features**: All website capabilities and functions\n• **Customization**: Colors, themes, settings\n• **Troubleshooting**: Fixing issues and problems\n• **Medium Integration**: Connecting and publishing\n• **Data Management**: Saving, exporting, clearing data\n• **And much more!**\n\nWhat specific question do you have about the website? I'm here to help with anything website-related!";
}

function getFallbackEverenResponse(message) {
    return getEnhancedFallbackEverenResponse(message, message);
}

