import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const gitTracked = new Set(
    execFileSync('git', ['ls-files', 'public/assets'], { encoding: 'utf8' })
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
);

const errors = [];

// 1. Ensure all tracked files in public/assets are strictly lowercase with dashes (no spaces/uppercase)
for (const filePath of gitTracked) {
    if (!/^public\/assets\/[a-z0-9\-/.]+$/.test(filePath)) {
        errors.push(`Invalid characters/casing in git tracked path: ${filePath}`);
    }
}

// 2. Verify all 7 brand logos exist case-sensitively in git ls-files
const brandLogos = [
    'honda.png',
    'kawasaki.png',
    'sm-sport.png',
    'suzuki.png',
    'wmoto.png',
    'yadea.png',
    'yamaha.png',
];

for (const logo of brandLogos) {
    const expected = `public/assets/logo-brand-motor/${logo}`;
    if (!gitTracked.has(expected)) {
        errors.push(`Missing brand logo in git ls-files (case-sensitive): ${expected}`);
    }
}

// 3. Verify every entry in motor-assets.json matches git ls-files case-sensitively
const motorAssets = JSON.parse(
    fs.readFileSync(path.resolve('resources/js/data/motor-assets.json'), 'utf8')
);

let checkedCount = 0;
for (const [id, entry] of Object.entries(motorAssets)) {
    if (!entry.folder) {
        errors.push(`Motor ${id} has null folder`);
        continue;
    }

    const filesToCheck = [entry.defaultImage, ...Object.values(entry.colors)].filter(Boolean);
    for (const fileName of filesToCheck) {
        const expected = `public/assets/${entry.folder}/${fileName}`;
        checkedCount++;
        if (!gitTracked.has(expected)) {
            errors.push(`Missing motor asset for ${id} in git ls-files (case-sensitive): ${expected}`);
        }
    }
}

if (errors.length > 0) {
    console.error('Asset verification FAILED:');
    for (const err of errors) {
        console.error(' -', err);
    }
    process.exit(1);
}

console.log(
    `Asset verification PASSED: ${gitTracked.size} git-tracked files, ${brandLogos.length} brand logos, ${checkedCount} motor image references (100% exact case-sensitive match).`
);
