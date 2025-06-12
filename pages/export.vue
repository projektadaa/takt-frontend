<template>
  <div>
    <v-btn @click="exportCSV">Download Analytics</v-btn>
  </div>
</template>

<script setup>

function escapeCSV(value) {
    if (value === null || value === undefined) {
        return '';
    }

    const stringValue = String(value);

    // If the value contains comma, quote, or newline, wrap in quotes and escape quotes
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n') || stringValue.includes('\r')) {
        return '"' + stringValue.replace(/"/g, '""') + '"';
    }

    return stringValue;
}

// Function to convert array of objects to CSV

function arrayToCSV(data) {
    if (!data || data.length === 0) {
        return '';
    }

    // Get all unique keys from all objects
    const allKeys = new Set();
    data.forEach(obj => {
        Object.keys(obj).forEach(key => allKeys.add(key));
    });

    const headers = Array.from(allKeys);

    // Create CSV content
    let csv = headers.map(header => escapeCSV(header)).join(',') + '\n';

    // Add data rows
    data.forEach(row => {
        const values = headers.map(header => escapeCSV(row[header] || ''));
        csv += values.join(',') + '\n';
    });

    return csv;
}

// Function to download CSV
function downloadCSV(csvContent, filename = 'survey_data.csv') {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');

    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

function transformAnswersToObject(answersArray) {
  const result = {};
  
  answersArray.forEach(item => {
    const answerData = item.answers_id;
    
    // Find English question
    const englishQuestion = answerData.question.translations.find(
      translation => translation.languages_code === "en"
    );
    
    // Find English answer
    const englishAnswer = answerData.translations.find(
      translation => translation.languages_code === "en"
    );
    
    if (englishQuestion && englishAnswer) {
      result[englishQuestion.question] = englishAnswer.answer;
    }
  });
  
  return result;
}
async function exportCSV() { 
 const { data } = await $fetch(
  'https://armn.takt.city/items/survey_analytics?fields=*,answers.answers_id.*,answers.answers_id.question.translations.*,answers.answers_id.translations.*',
  {
    headers: new Headers({'Authorization': "Bearer Rd1ri8Zu4JSTlkgjJ7SWSpFPEQ"})
  })

  const normalizedData = data.map(e => {
    const questionAnswerObject = transformAnswersToObject(e.answers);

    return { 
        id: e.id,
        date_created: e.date_created,
        age: e.age,
        gender: e.gender,
        ...questionAnswerObject
        
    }
  })
  const csvContent = arrayToCSV(normalizedData);
  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
  const filename = `kimiko_festival_survey_${timestamp}.csv`;
  downloadCSV(csvContent, filename);
}
  

</script>

<style>

</style>