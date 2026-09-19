const fs = require('fs');
let c = fs.readFileSync('c:/lms/frontend/web/app/marketplace/page.tsx', 'utf8');
const search = '<div className="flex-1 min-w-0 py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-[30px] marketplace-container" dangerouslySetInnerHTML={{ __html: `';
const replace = '<div suppressHydrationWarning className="flex-1 min-w-0 py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-[30px] marketplace-container" dangerouslySetInnerHTML={{ __html: `';
if (c.includes(search)) {
    fs.writeFileSync('c:/lms/frontend/web/app/marketplace/page.tsx', c.replace(search, replace));
    console.log("Success");
} else {
    console.log("String not found!");
}
