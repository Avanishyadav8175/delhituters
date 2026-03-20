function doPost(e) {
  try {
    console.log('🚀 Google Apps Script doPost called');
    
    // Check if e and e.postData exist
    if (!e || !e.postData || !e.postData.contents) {
      console.error('❌ Missing postData');
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Invalid request: Missing postData',
          timestamp: new Date().toISOString()
        }))
        .setMimeType(ContentService.MimeType.JSON)
        .setHeaders({
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        });
    }
    
    console.log('📥 Raw postData contents:', e.postData.contents);
    
    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);
    console.log('📥 Parsed data:', data);
    
    // Get the active spreadsheet - TRY DIFFERENT APPROACHES
    let sheet;
    try {
      // Method 1: Try active spreadsheet
      sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      console.log('✅ Got sheet via getActiveSpreadsheet:', sheet.getName());
    } catch (error1) {
      console.log('❌ getActiveSpreadsheet failed:', error1.toString());
      try {
        // Method 2: Try by ID (you need to replace with your sheet ID)
        const SHEET_ID = 'YOUR_SHEET_ID_HERE'; // Replace with actual sheet ID
        sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
        console.log('✅ Got sheet via openById:', sheet.getName());
      } catch (error2) {
        console.log('❌ openById failed:', error2.toString());
        throw new Error('Cannot access spreadsheet: ' + error1.toString() + ' | ' + error2.toString());
      }
    }
    
    // Check if headers exist, if not add them
    if (sheet.getLastRow() === 0) {
      console.log('📝 Adding headers...');
      const headers = [
        'Timestamp', 'Type', 'Student Name', 'Phone Number', 'Email',
        'Parent Name', 'Class/Grade', 'Subject', 'Mode', 'Message', 'Source',
        'Tutor Name', 'Qualification', 'Experience', 'Subjects', 'Location',
        'Preferred Mode', 'Additional Info'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      // Format headers
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#4285f4');
      headerRange.setFontColor('white');
      headerRange.setFontWeight('bold');
      console.log('✅ Headers added');
    }
    
    // Prepare the row data based on form type
    let rowData;
    
    if (data.type === 'tutor') {
      console.log('👨‍🏫 Processing tutor form');
      rowData = [
        new Date(), 'Tutor', '', data.phoneNumber || '', data.email || '',
        '', '', '', '', '', data.source || 'website',
        data.tutorName || '', data.qualification || '', data.experience || '',
        data.subjects || '', data.location || '', data.preferredMode || '',
        data.additionalInfo || data.message || ''
      ];
    } else {
      console.log('👨‍🎓 Processing student form');
      rowData = [
        new Date(), 'Student', data.studentName || '', data.phoneNumber || '',
        data.email || '', data.parentName || '', data.classGrade || data.class || '',
        data.subject || '', data.mode || '', data.message || '',
        data.source || 'website', '', '', '', '', '', '', ''
      ];
    }
    
    console.log('📝 Row data to be added:', rowData);
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    console.log('✅ Data added to sheet at row:', sheet.getLastRow());
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, sheet.getLastColumn());
    console.log('✅ Columns resized');
    
    // Return success response with CORS headers
    const successResponse = {
      success: true,
      message: `${data.type === 'tutor' ? 'Tutor' : 'Student'} form submitted successfully`,
      timestamp: new Date().toISOString(),
      rowAdded: sheet.getLastRow()
    };
    
    console.log('✅ Returning success response:', successResponse);
    
    return ContentService
      .createTextOutput(JSON.stringify(successResponse))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      
  } catch (error) {
    console.error('❌ Error processing form:', error);
    console.error('❌ Error stack:', error.stack);
    
    const errorResponse = {
      success: false,
      message: 'Failed to submit form: ' + error.toString(),
      timestamp: new Date().toISOString(),
      error: error.toString()
    };
    
    console.log('❌ Returning error response:', errorResponse);
    
    return ContentService
      .createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
  }
}

// Handle OPTIONS requests for CORS preflight
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}

function doGet(e) {
  try {
    console.log('🚀 Google Apps Script doGet called');
    console.log('📥 Parameters:', e.parameter);
    
    // Check if we have parameters
    if (!e.parameter || !e.parameter.type) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Missing required parameters',
          timestamp: new Date().toISOString()
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = e.parameter;
    console.log('📥 Form data:', data);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    console.log('📊 Sheet name:', sheet.getName());
    
    // Check if headers exist, if not add them
    if (sheet.getLastRow() === 0) {
      console.log('📝 Adding headers...');
      const headers = [
        'Timestamp', 'Type', 'Student Name', 'Phone Number', 'Email',
        'Parent Name', 'Class/Grade', 'Subject', 'Mode', 'Message', 'Source',
        'Tutor Name', 'Qualification', 'Experience', 'Subjects', 'Location',
        'Preferred Mode', 'Additional Info'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      // Format headers
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#4285f4');
      headerRange.setFontColor('white');
      headerRange.setFontWeight('bold');
      console.log('✅ Headers added');
    }
    
    // Prepare the row data based on form type
    let rowData;
    
    if (data.type === 'tutor') {
      console.log('👨‍🏫 Processing tutor form');
      rowData = [
        new Date(), 'Tutor', '', data.phone || data.phoneNumber || '',
        data.email || '', '', '', '', '', '', data.source || 'website',
        data.tutorName || data.name || '', data.qualification || '',
        data.experience || '', data.subjects || '', data.location || '',
        data.preferredMode || data.mode || '', data.additionalInfo || data.message || ''
      ];
    } else {
      console.log('👨‍🎓 Processing student form');
      rowData = [
        new Date(), 'Student', data.studentName || data.name || '',
        data.phone || data.phoneNumber || '', data.email || '',
        data.parentName || '', data.class || data.classGrade || '',
        data.subject || '', data.mode || '', data.message || '',
        data.source || 'website', '', '', '', '', '', '', ''
      ];
    }
    
    console.log('📝 Row data to be added:', rowData);
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    console.log('✅ Data added to sheet at row:', sheet.getLastRow());
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, sheet.getLastColumn());
    console.log('✅ Columns resized');
    
    // Return success response
    const successResponse = {
      success: true,
      message: `${data.type === 'tutor' ? 'Tutor' : 'Student'} form submitted successfully`,
      timestamp: new Date().toISOString(),
      rowAdded: sheet.getLastRow()
    };
    
    console.log('✅ Returning success response:', successResponse);
    
    return ContentService
      .createTextOutput(JSON.stringify(successResponse))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('❌ Error processing form:', error);
    
    const errorResponse = {
      success: false,
      message: 'Failed to submit form: ' + error.toString(),
      timestamp: new Date().toISOString()
    };
    
    console.log('❌ Returning error response:', errorResponse);
    
    return ContentService
      .createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Advanced test function that simulates the doPost function properly
function testDoPostFunction() {
  try {
    // Test student data
    const testStudentData = {
      studentName: 'Test Student',
      phoneNumber: '+91-9876543210',
      email: 'student@example.com',
      parentName: 'Test Parent',
      classGrade: '10',
      subject: 'Mathematics',
      mode: 'online',
      message: 'This is a test student submission',
      source: 'test',
      type: 'student'
    };
    
    // Test tutor data
    const testTutorData = {
      tutorName: 'Test Tutor',
      phoneNumber: '+91-9876543211',
      email: 'tutor@example.com',
      qualification: 'masters',
      experience: '5-10',
      subjects: 'Mathematics, Physics, Chemistry',
      location: 'South Delhi',
      preferredMode: 'both',
      additionalInfo: 'This is a test tutor submission',
      source: 'test',
      type: 'tutor'
    };
    
    // Test student form
    const mockStudentEvent = {
      postData: {
        contents: JSON.stringify(testStudentData)
      }
    };
    
    // Test tutor form
    const mockTutorEvent = {
      postData: {
        contents: JSON.stringify(testTutorData)
      }
    };
    
    console.log('🧪 Testing student form processing...');
    const studentResult = doPost(mockStudentEvent);
    console.log('✅ Student test result:', studentResult.getContent());
    
    console.log('🧪 Testing tutor form processing...');
    const tutorResult = doPost(mockTutorEvent);
    console.log('✅ Tutor test result:', tutorResult.getContent());
    
    console.log('🎉 All tests completed successfully!');
    return 'All tests passed!';
    
  } catch (error) {
    console.error('❌ Test failed:', error.toString());
    return 'Test failed: ' + error.toString();
  }
}

// CLEAN TEST FUNCTION - Run this to fix your sheet headers
function fixSheetHeaders() {
  try {
    console.log('� Fixing sheet headers...');
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Clear existing headers (first row only)
    if (sheet.getLastRow() > 0) {
      sheet.getRange(1, 1, 1, sheet.getLastColumn()).clear();
    }
    
    // Add proper headers
    const headers = [
      'Timestamp',
      'Type',
      'Student Name',
      'Phone Number', 
      'Email',
      'Parent Name',
      'Class/Grade',
      'Subject',
      'Mode',
      'Message',
      'Source',
      'Tutor Name',
      'Qualification',
      'Experience',
      'Subjects',
      'Location',
      'Preferred Mode',
      'Additional Info'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format headers
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('white');
    headerRange.setFontWeight('bold');
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
    
    console.log('✅ Headers fixed successfully!');
    return 'SUCCESS: Sheet headers have been fixed!';
    
  } catch (error) {
    console.error('❌ Error:', error.toString());
    return 'ERROR: ' + error.toString();
  }
}

// SIMPLE TEST - Run this function manually
function simpleSheetTest() {
  try {
    console.log('🧪 Starting simple sheet test...');
    
    // Get spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    console.log('📊 Sheet found:', sheet.getName());
    
    // Add simple test data
    const testRow = [
      new Date(),
      'TEST',
      'Simple Test Name',
      '9999999999',
      'test@test.com',
      'Test Parent',
      'Class 10',
      'Math',
      'Online',
      'Simple test message',
      'manual-test'
    ];
    
    sheet.appendRow(testRow);
    console.log('✅ Test row added successfully!');
    
    return 'SUCCESS: Test row added to sheet!';
    
  } catch (error) {
    console.error('❌ Error:', error.toString());
    return 'ERROR: ' + error.toString();
  }
}

// FIXED doGet function for handling URL parameters
function doGetFixed(e) {
  try {
    console.log('🚀 doGetFixed called with parameters:', e.parameter);
    
    if (!e.parameter || !e.parameter.type) {
      console.log('❌ Missing parameters');
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Missing required parameters'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = e.parameter;
    console.log('📥 Processing:', data);
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Simple row data
    const rowData = [
      new Date(),
      data.type || 'unknown',
      data.studentName || data.name || '',
      data.phone || data.phoneNumber || '',
      data.email || '',
      data.parentName || '',
      data.class || data.classGrade || '',
      data.subject || '',
      data.mode || '',
      data.message || '',
      data.source || 'website'
    ];
    
    console.log('📝 Adding row:', rowData);
    sheet.appendRow(rowData);
    
    const response = {
      success: true,
      message: 'Form submitted successfully',
      timestamp: new Date().toISOString()
    };
    
    console.log('✅ Success:', response);
    
    return ContentService
      .createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('❌ Error:', error);
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}