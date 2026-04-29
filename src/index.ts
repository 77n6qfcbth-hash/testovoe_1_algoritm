import * as fs from "fs";

const paths: string[] = ["./test3/A", "./test3/B"]; 
const N: number = 2;

/**
 * рекурсивно ищем папки с файлами .js и считаем их количество
 * @param folderPath путь к папкам
 * @returns массив с именами папок и количеством .js файлов в них
 */
function scanFolder(folderPath: string): [string, number][] {
    const result: [string, number][] = [];
    const items = fs.readdirSync(folderPath, { withFileTypes: true });

    let countJs = 0;
    let hasFolders = false;

    for (const item of items) {
        const itemPath = `${folderPath}/${item.name}`;
        // если папка, то вызываем рекурсию
        if (item.isDirectory()) {
            hasFolders = true;
            const subResult = scanFolder(itemPath);
            for (const folder of subResult) {
                result.push(folder);
            }
        // если файл .js, то увеличиваем счетчик
        } else if (item.name.endsWith(".js")) {
            countJs++;
        }
    }
    // добавляем папку в результат, если в ней есть .js файлы и нет вложенных папок
    if (!hasFolders && countJs > 0) {
        result.push([folderPath, countJs]);
    }

    return result;
}

/**
 * Разбиваем массив на N групп, получая в каждой группе примерно одинаковое количество .js файлов
 * @param arr массив с именами папок и количеством .js файлов в них
 * @param n количество групп, на которые нужно разбить массив
 * @returns новый массив, с выровненым количество .js файлов в каждой группе
 */
function splittingArrays(arr: [string, number][], n: number): [string, number][][] {
    const groups: [string, number][][] = [];
    const sums: number[] = [];

    for (let i = 0; i < n; i++) {
        groups.push([]);
        sums.push(0);
    }
    // добавляем папку в группу с минимальным общим количеством .js файлов
    for (const item of arr) {
        let minIndex = 0;

        for (let i = 1; i < n; i++) {
            if (sums[i] < sums[minIndex]) {
                minIndex = i;
            }
        }

        groups[minIndex].push(item);
        sums[minIndex] += item[1];
    }

    return groups;
}

/**
 * Выводит группы папок
 * @param groups группы папок для вывода
 */
function printGroups(groups: [string, number][][]): void {
    let groupNumber = 1;
    for (const group of groups) {
        console.log(`[${groupNumber}]`);
        for (const [folder, count] of group) {
            console.log(`${folder} (${count})`);
        }
        console.log();
        groupNumber++;
    }
}
// Сканирование каталогов
const result: [string, number][] = [];
for (const folder of paths) {
    result.push(...scanFolder(folder));
}
// Распределение по группам
const groups = splittingArrays(result, N);
// Вывод групп
printGroups(groups);