const http = require('http');
const fs = require('fs');
function generateRandomScore() {
    return Math.floor(Math.random() * 101);
}


function getRecommendationMessage(average) {
    if (average <= 30) return "Uh-oh... Maybe stay friends";
    if (average <= 60) return "There's potential. Keep trying";
    if (average <= 85) return "You both are a great match";
    return "Perfect soulmates";
}


const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/calculate') {
        let body = '';

        
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const { name1, name2 } = JSON.parse(body);

                if (!name1 || !name2) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Both names are required' }));
                    return;
                }

                console.log("Calculating compatibility...");
                setTimeout(() => {
                    console.log("Analyzing hearts...");
                    setTimeout(() => {
                        console.log("Generating result...");

                        // Genera
                        const score1 = generateRandomScore();
                        const score2 = generateRandomScore();
                        const average = Math.round((score1 + score2) / 2);
                        const message = getRecommendationMessage(average);

                        const result = {
                            name1,
                            score1,
                            name2,
                            score2,
                            average,
                            message
                        };

                        // Append results to results.json
                        fs.appendFile('results.json', JSON.stringify(result) + '\n', err => {
                            if (err) console.error('Error writing to results.json:', err);
                        });

                        // Append results to results.txt
                        const textResult =` ${name1} scored ${score1}%\n${name2} scored ${score2}%\nAverage: ${average}% - ${message}\n\n;`
                        fs.appendFile('results.txt', textResult, err => {
                            if (err) console.error('Error writing to results.txt:', err);
                        });

                        // Send the response
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify(result));
                    }, 2000);
                }, 1000);
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON input' }));
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Endpoint not found' }));
    }
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});