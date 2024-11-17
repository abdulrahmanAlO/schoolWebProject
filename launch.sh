#ungetestet!
PORT='3000'
ORIGIN="http://localhost:$PORT"
npm ci --omit dev
npm run build
node build