
const ExcelJS = require('exceljs');
const path = require('path');

const excelFile = path.join(__dirname, 'userData.xlsx');

async function readExcelData(sheetName, rowNumber = 2) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(excelFile);

    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
        throw new Error(`Worksheet "${sheetName}" not found`);
    }

    const row = worksheet.getRow(rowNumber);

    return {
        firstName: row.getCell(1).text,
        lastName: row.getCell(2).text,
        email: row.getCell(3).text,
        password: row.getCell(4).text,
        gender: row.getCell(5).text
    };
}

async function readAllExcelData(sheetName) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(excelFile);

    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
        throw new Error(`Worksheet "${sheetName}" not found`);
    }

    const records = [];

    for (let i = 2; i <= worksheet.rowCount; i++) {
        const row = worksheet.getRow(i);

        const record = {
            firstName: row.getCell(1).text,
            lastName: row.getCell(2).text,
            email: row.getCell(3).text,
            password: row.getCell(4).text,
            gender: row.getCell(5).text
        };

        if (record.firstName && record.email && record.password) {
            records.push(record);
        }
    }

    return records;
}
async function updateExcelCredentials(email, password) {
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(excelFile);

    const worksheet = workbook.getWorksheet('Registration');

    if (!worksheet) {
        throw new Error('Registration worksheet not found');
    }

    worksheet.getRow(2).getCell(3).value = email;
    worksheet.getRow(2).getCell(4).value = password;

    await workbook.xlsx.writeFile(excelFile);
}
module.exports = {
    readExcelData,
    readAllExcelData,
    updateExcelCredentials
};
