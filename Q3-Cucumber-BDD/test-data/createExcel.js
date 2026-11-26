
const ExcelJS = require('exceljs');
const path = require('path');

async function createExcel() {
    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet('Registration');

    worksheet.addRow([
        'firstName',
        'lastName',
        'email',
        'password',
        'gender'
    ]);

    worksheet.addRows([
        ['Abhimanyu', 'Test', 'test@example.com', 'Test@12345', 'Male'],
        ['Rahul', 'Test', 'test2@example.com', 'Test@12345', 'Male'],
        ['Anu', 'Test', 'test3@example.com', 'Test@12345', 'Female']
    ]);

    worksheet.columns = [
        { width: 18 },
        { width: 18 },
        { width: 30 },
        { width: 18 },
        { width: 14 }
    ];

    await workbook.xlsx.writeFile(
        path.join(__dirname, 'userData.xlsx')
    );

    console.log('Excel file created successfully!');
}

createExcel().catch(console.error);
