import fs from 'fs';
import archiver from 'archiver';

console.log('Starting to create project archive...');

const output = fs.createWriteStream('project.zip');
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function() {
  console.log('Project archive created successfully: project.zip');
  console.log(archive.pointer() + ' total bytes');
});

archive.on('warning', function(err) {
  if (err.code === 'ENOENT') {
    console.warn('Warning:', err);
  } else {
    throw err;
  }
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);

// directories to include in the zip
const directories = ['src', 'public'];
directories.forEach(dir => {
    if (fs.existsSync(dir)) {
        archive.directory(dir, dir);
    }
});


// individual files to include in the zip
const files = [
    '.env',
    'apphosting.yaml',
    'components.json',
    'next.config.ts',
    'package.json',
    'README.md',
    'tailwind.config.ts',
    'tsconfig.json',
];

files.forEach(file => {
    if (fs.existsSync(file)) {
        archive.file(file, { name: file });
    }
});


// Do not include node_modules or .next directories
archive.glob('**/*', {
    cwd: '.',
    ignore: ['node_modules/**', '.next/**', 'project.zip', 'zip.mjs']
});


archive.finalize();