const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>GitHub Actions Test</title>
        <style>
            body {
                margin: 0;
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                background: linear-gradient(135deg, #0f172a, #1e293b);
                font-family: Arial, sans-serif;
            }

            .container {
                background: white;
                padding: 40px 60px;
                border-radius: 12px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                text-align: center;
            }

            h1 {
                color: #16a34a;
                margin: 0;
                font-size: 2rem;
            }

            p {
                color: #64748b;
                margin-top: 10px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>✅ GithubActions Pipeline is Working
                        On Ec2 Server </h1>
            <p>CI/CD Test Successful</p>
        </div>
    </body>
    </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});