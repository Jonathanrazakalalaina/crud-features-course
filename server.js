const http = require('http');
const app = require('./app');

app.set('port', process.env.PORT || 5000);

const server = http.createServer(app);

server.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT || 5000}`));