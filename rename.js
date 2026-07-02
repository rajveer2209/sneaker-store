const fs = require('fs');
const files = ['index.html', 'category.html', 'product.html', 'wishlist.html', 'products.js'];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Casual -> Lows
    content = content.replace(/CASUAL/g, 'LOWS');
    content = content.replace(/Casual/g, 'Lows');
    content = content.replace(/casual/g, 'lows');
    
    // Basketball -> Highs
    content = content.replace(/BASKETBALL/g, 'HIGHS');
    content = content.replace(/Basketball/g, 'Highs');
    content = content.replace(/basketball/g, 'highs');
    
    fs.writeFileSync(file, content);
});
console.log('Done!');
