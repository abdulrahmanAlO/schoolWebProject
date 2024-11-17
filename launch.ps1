$env:PORT='3000'
$env:ORIGIN="http://localhost:${env:PORT}"

npm ci --omit dev
npm run build
node build