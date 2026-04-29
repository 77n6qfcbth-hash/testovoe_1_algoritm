import * as fs from 'fs';
const strings: Array<string> = ["./A"];
const N: number = 2;
const result = new Map<string, number>();

function scanFolder(folderPath: string) {
    const files: string[] = [];
    const folders: string[] = [];
    const items = fs.readdirSync(folderPath, { withFileTypes: true });
    for (const item of items) {
        const itemPath = `${folderPath}/${item.name}`;
        if (item.isDirectory()) {
            folders.push(itemPath);
        } else {
            files.push(itemPath);
        }
    }
    if (folders.length > 0) {
        for (const folder of folders) {
            scanFolder(folder);
        }
    }   
    else {
        let count_js = 0;
        for (const file of files) {
            if (file.endsWith(".js")) {
                count_js++;
            }
        }
        if (count_js > 0) {
            result.set(folderPath, count_js);
        }
    }

}

for (const folder of strings) {
    scanFolder(folder);
}

for (const [folder, count] of result) {
    console.log(`${folder} (${count})`);
}
