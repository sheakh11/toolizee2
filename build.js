const fs = require('fs');
const path = require('path');

// Load Data
const { toolsDatabase, translations, blogData } = require('./js/tools-data.js');

// Load Template
const layoutPath = path.join(__dirname, 'templates', 'layout.html');
const layoutTemplate = fs.readFileSync(layoutPath, 'utf8');

// Ensure output directory exists
const outputDir = path.join(__dirname, 'tools');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Helper to generate slug
function generateSlug(titleEn) {
    return titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// Helper to generate SEO content
function generateSeoContent(tool) {
    // Special handling for blog posts
    if (tool.category === 'blog' && blogData[tool.id]) {
        const post = blogData[tool.id];
        const content = post.content.en
            .replace(/\*\*(.*?)\*\*/g, '<h3>$1</h3>') // Bold to H3
            .replace(/\n\n/g, '</p><p>') // Double newline to paragraph
            .replace(/^- (.*)/gm, '<li>$1</li>'); // List items

        return `
            <article class="blog-post-content">
                <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> ${new Date().toLocaleDateString()}</span>
                    <span><i class="far fa-user"></i> Dr.adam</span>
                    <span><i class="far fa-folder"></i> ${tool.category}</span>
                </div>
                <div class="blog-body">
                    <p>${content}</p>
                </div>
                <div class="blog-tags">
                    ${post.tags.en.map(tag => `<span class="tag">#${tag}</span>`).join(' ')}
                </div>
            </article>
        `;
    }

    // Generic content for tools
    const title = tool.title.en;
    const desc = tool.description.en;
    const category = tool.category;

    return `
        <article class="tool-article">
            <section class="tool-intro">
                <h2>What is ${title}?</h2>
                <p>${desc}. This tool is designed to be fast, free, and easy to use. Whether you're a professional or a casual user, ${title} provides reliable results instantly.</p>
            </section>

            <section class="tool-features">
                <h2>Key Features</h2>
                <ul>
                    <li><strong>Free to Use:</strong> No hidden costs or subscriptions.</li>
                    <li><strong>Instant Results:</strong> Get your results in real-time.</li>
                    <li><strong>Mobile Friendly:</strong> Works perfectly on all devices.</li>
                    <li><strong>Secure:</strong> Your data is processed locally in your browser (for most tools).</li>
                </ul>
            </section>

            <section class="tool-how-to">
                <h2>How to Use ${title}</h2>
                <ol>
                    <li>Enter or paste your data in the input field.</li>
                    <li>Adjust any available settings or options.</li>
                    <li>Click the "Process" or "Calculate" button.</li>
                    <li>Copy or download your results instantly.</li>
                </ol>
            </section>

            <section class="tool-faq">
                <h2>Frequently Asked Questions</h2>
                <div class="faq-item">
                    <h3>Is ${title} free?</h3>
                    <p>Yes, ${title} is 100% free to use.</p>
                </div>
                <div class="faq-item">
                    <h3>Do I need to install anything?</h3>
                    <p>No, this is a web-based tool. You can use it directly in your browser without installing any software.</p>
                </div>
                <div class="faq-item">
                    <h3>Is my data safe?</h3>
                    <p>Yes, we prioritize your privacy. Most of our tools process data client-side, meaning your data never leaves your device.</p>
                </div>
            </section>
        </article>
    `;
}

// Generate Pages
console.log(`Generating ${toolsDatabase.length} tool pages...`);

toolsDatabase.forEach(tool => {
    const slug = generateSlug(tool.title.en);
    const filename = `${slug}.html`;
    const filePath = path.join(outputDir, filename);

    // Generate SEO Content
    const articleContent = generateSeoContent(tool);

    // Replace placeholders in template
    let pageContent = layoutTemplate
        .replace(/{{TITLE}}/g, tool.title.en)
        .replace(/{{DESC}}/g, tool.description.en)
        .replace(/{{TOOL_ID}}/g, tool.id)
        .replace(/{{TOOL_ICON}}/g, tool.icon)
        .replace(/{{ARTICLE_CONTENT}}/g, articleContent);

    // Write file
    fs.writeFileSync(filePath, pageContent);
    console.log(`Generated: ${filename}`);
});

console.log("Build complete!");
