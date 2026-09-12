const fs = require('fs');
const path = require('path');

const filesToUpdate = [
    "c:/lms/frontend/web/lib/auth-client.ts",
    "c:/lms/frontend/web/app/profile/[id]/ProfileClient.tsx",
    "c:/lms/frontend/web/app/page/[id]/PageClient.tsx",
    "c:/lms/frontend/web/app/group/[id]/GroupClient.tsx",
    "c:/lms/frontend/web/app/components/StoryCarousel.tsx",
    "c:/lms/frontend/web/app/components/SponsorBlock.tsx",
    "c:/lms/frontend/web/app/components/Sidebar.tsx",
    "c:/lms/frontend/web/app/components/Navbar.tsx",
    "c:/lms/frontend/web/app/components/InnerSidebar.tsx",
    "c:/lms/frontend/web/app/components/Feed.tsx",
    "c:/lms/frontend/web/app/components/CreateVideoPostModal.tsx",
    "c:/lms/frontend/web/app/components/CreatePostModal.tsx",
    "c:/lms/frontend/web/app/components/CreatePageModal.tsx",
    "c:/lms/frontend/web/app/components/CreateGroupModal.tsx"
];

for (const file of filesToUpdate) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Add import statement at the top if it doesn't exist
    if (!content.includes('import { API_URL }')) {
        let relativePath = path.relative(path.dirname(file), "c:/lms/frontend/web/lib/config");
        relativePath = relativePath.replace(/\\/g, '/');
        if (!relativePath.startsWith('.')) relativePath = './' + relativePath;
        
        const importStatement = `import { API_URL } from '${relativePath}';\n`;
        
        const useClientMatch = content.match(/^(?:['"]use client['"];?\s*)/m);
        if (useClientMatch) {
            content = content.slice(0, useClientMatch.index + useClientMatch[0].length) + '\n' + importStatement + content.slice(useClientMatch.index + useClientMatch[0].length);
        } else {
            content = importStatement + content;
        }
    }

    // Auth-client specific:
    if (file.includes('auth-client.ts')) {
        content = content.replace(/process\.env\.NEXT_PUBLIC_PATH \? `\$\{process\.env\.NEXT_PUBLIC_PATH\}\/auth` : "http:\/\/localhost:8000\/api\/auth"/g, '`${API_URL}/auth`');
    }
    
    // First, replace the ones ending with /api
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\s*\|\|\s*['"](?:http:\/\/localhost:8000)?['"]\}\/api/g, '${API_URL}');
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\s*\|\|\s*['"]['"]\}\/api/g, '${API_URL}');
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\}\/api/g, '${API_URL}');
    
    // Then replace the rest
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\s*\|\|\s*['"](?:http:\/\/localhost:8000)?['"]\}/g, '${API_URL}');
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\s*\|\|\s*['"]['"]\}/g, '${API_URL}');
    content = content.replace(/\$\{process\.env\.NEXT_PUBLIC_PATH\}/g, '${API_URL}');

    fs.writeFileSync(file, content, 'utf8');
}
console.log("Replacement completed.");
