$env:PORT='3000'
$env:ORIGIN="http://127.0.0.1:${env:PORT}"

npm ci --omit dev
npm run build
node build