const fs = require('fs');
const path = require('path');

// Copy each block's hand-authored block.json (the metadata source of truth)
// from app/blocks/{dir}/block.json → dist/blocks/{dir}/block.json, which is
// what PHP register_block_type_from_metadata reads.
function generateMetadataJsonFile() {
    const appBlocksDir = path.join(__dirname, 'app', 'blocks');
    if (!fs.existsSync(appBlocksDir)) {
        return;
    }
    const distBlocksDir = path.join(__dirname, 'dist', 'blocks');
    const blockDirs = fs.readdirSync(appBlocksDir, { withFileTypes: true }).filter(dirent => dirent.isDirectory()).map(dirent => dirent.name);

    blockDirs.forEach(dirName => {
        const sourceBlockJson = path.join(appBlocksDir, dirName, 'block.json');
        if (!fs.existsSync(sourceBlockJson)) {
            return;
        }

        const destinationDir = path.join(distBlocksDir, dirName);
        if (!fs.existsSync(destinationDir)) {
            fs.mkdirSync(destinationDir, { recursive: true });
        }

        fs.copyFileSync(sourceBlockJson, path.join(destinationDir, 'block.json'));
    });
}

// Copy the Divi 5 module metadata (the file ModuleRegistration::register_module reads)
// from app/divi-5/src/module.json → dist/rtp-divi5-testimonial/module.json. `app/` is
// excluded from the release zip by build-zip.js, so the shipped copy must live in dist/.
function generateDivi5ModuleJsonFile() {
    const source = path.join(__dirname, 'app', 'divi-5', 'src', 'module.json');
    if (!fs.existsSync(source)) {
        return;
    }

    const destinationDir = path.join(__dirname, 'dist', 'rtp-divi5-testimonial');
    if (!fs.existsSync(destinationDir)) {
        fs.mkdirSync(destinationDir, { recursive: true });
    }

    fs.copyFileSync(source, path.join(destinationDir, 'module.json'));
}

generateMetadataJsonFile();
generateDivi5ModuleJsonFile();
