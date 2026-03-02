const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.css');

const weightMap = {
    'lighter': 'normal',
    'normal': '500',
    'medium': '600',
    'semibold': '700',
    'bold': '800',
    'bolder': '900',
    'black': '900'
};

try {
    let content = fs.readFileSync(filePath, 'utf-8');

    // Replace font-weight: <value>;
    content = content.replace(/font-weight:\s*([a-zA-Z0-9]+)\s*;/g, (match, weightStr) => {
        if (/^\d+$/.test(weightStr)) {
            let weight = parseInt(weightStr, 10);
            let newWeight = weight < 1000 ? Math.min(weight + 100, 1000) : 1000;
            return `font-weight: ${newWeight};`;
        } else {
            let lower = weightStr.toLowerCase();
            let newWeight = weightMap[lower] || weightStr;
            return `font-weight: ${newWeight};`;
        }
    });

    fs.writeFileSync(filePath, content, 'utf-8');
    console.log("Successfully updated font weights in App.css");
} catch (error) {
    console.error("Error processing App.css:", error);
}
