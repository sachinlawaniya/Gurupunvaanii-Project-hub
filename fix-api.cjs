const fs = require('fs');
const path = require('path');

const files = [
  'login.api.ts',
  'logout.api.ts',
  'me.api.ts',
  'register.api.ts',
  'send-otp.api.ts',
  'verify-otp.api.ts',
];

const dir = path.join(__dirname, 'src', 'routes', 'api', 'auth');

for (const file of files) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Remove import
  content = content.replace(/import\s*{\s*createAPIFileRoute\s*}\s*from\s*['"]@tanstack\/react-start\/api['"];?\n?/, '');
  
  // Remove export const APIRoute = ...
  content = content.replace(/export\s+const\s+APIRoute\s*=\s*createAPIFileRoute\([^)]+\)\s*\(\s*{\s*\n/, '');
  
  // Replace POST: with export const POST = 
  content = content.replace(/POST:\s*async\s*\(\{\s*request\s*\}\)\s*=>\s*\{/, 'export const POST = async ({ request }: { request: Request }) => {');
  
  // Replace GET: with export const GET =
  content = content.replace(/GET:\s*async\s*\(\{\s*request\s*\}\)\s*=>\s*\{/, 'export const GET = async ({ request }: { request: Request }) => {');
  
  // Remove the trailing }); at the end of the file
  content = content.replace(/},\n\}[);]*\n?$/, '};\n');
  content = content.replace(/}\);?\n?$/, '};\n');

  fs.writeFileSync(filePath, content);
}
console.log('Fixed API route files');
