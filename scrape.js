import https from 'https';

https.get('https://doctorsalliance.org/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    let styles = '';
    const styleMatches = data.match(/<style[^>]*>([\s\S]*?)<\/style>/g) || [];
    styleMatches.forEach(tag => {
      styles += tag;
    });
    
    const colors = {};
    const regex = /color:\s*(#[0-9a-fA-F]{3,6})/g;
    let match;
    while ((match = regex.exec(styles)) !== null) {
      colors[match[1].toLowerCase()] = (colors[match[1].toLowerCase()] || 0) + 1;
    }
    const bgRegex = /background(-color)?:\s*(#[0-9a-fA-F]{3,6})/g;
    while ((match = bgRegex.exec(styles)) !== null) {
      colors[match[2].toLowerCase()] = (colors[match[2].toLowerCase()] || 0) + 1;
    }
    
    const sortedColors = Object.entries(colors).sort((a,b) => b[1] - a[1]);
    console.log("Common Colors in Inline Styles:");
    console.log(sortedColors.slice(0, 10));
  });
});
