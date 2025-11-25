const fs = require('fs');
const path = require('path');

// Load existing data
// We need to handle the window assignment in the file to avoid errors in Node
const originalContent = fs.readFileSync('./js/tools-data.js', 'utf8');
// Mock window
global.window = {};
// Eval the content to get the variables
eval(originalContent);

const translations = window.translations;
const toolsDatabase = window.toolsDatabase;
const blogData = window.blogData;

console.log(`Original tool count: ${toolsDatabase.length}`);

// Filter tools
// Keep blog posts (category 'blog')
const blogPosts = toolsDatabase.filter(t => t.category === 'blog');

// Keep other tools, limit to 70 to make total 80
const otherTools = toolsDatabase.filter(t => t.category !== 'blog').slice(0, 70);

const newTools = [...otherTools, ...blogPosts];

console.log(`New tool count: ${newTools.length}`);

// Generate file content
const fileContent = `// Toolizy Data File
// Optimized: ${newTools.length} tools

const translations = ${JSON.stringify(translations, null, 4)};

const toolsDatabase = ${JSON.stringify(newTools, null, 4)};

const blogData = ${JSON.stringify(blogData, null, 4)};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { toolsDatabase, translations, blogData };
} else {
    window.toolsDatabase = toolsDatabase;
    window.translations = translations;
    window.blogData = blogData;
}
`;

fs.writeFileSync('./js/tools-data.js', fileContent);
console.log('Optimized tools-data.js successfully.');
