const fs = require('fs');
const axios = require('axios');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const vectors = JSON.parse(fs.readFileSync('knowledgeVectors.json', 'utf8'));
axios.post('https://generativelanguage.googleapis.com/v1beta/models/embed', { text: vectors[0] });
