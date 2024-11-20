#ungetestet!
PORT='3000'
ORIGIN="http://127.0.0.1:$PORT"
npm ci --omit dev
npm run build
node build