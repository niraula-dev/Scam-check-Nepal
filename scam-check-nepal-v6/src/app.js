import express from 'express'; import helmet from 'helmet';
import { r } from './routes/index.js'; import { init } from './db.js';
for (const k of ['DATABASE_URL', 'STAFF_KEY', 'MANAGER_KEY', 'RECEIVER_ID']) if (!process.env[k]) throw new Error(`Missing ${k}`);
const app = express();
app.use(helmet({ contentSecurityPolicy: { directives: { 'img-src': ["'self'", 'blob:', 'data:'] } } }), express.json({ limit: '20kb' }), express.static('public', { index: 'index.html' }));
app.use('/api', r);
app.use((e, q, s, n) => { console.error(e.message); s.status(500).json({ message: 'Check could not finish. Do not release goods; try again.' }); });
await init(); app.listen(process.env.PORT || 8000);
