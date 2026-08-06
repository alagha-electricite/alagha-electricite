import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const __dirname = path.dirname(fileURLToPath(import.meta.url));

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.VITE_FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

const db = getFirestore();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', async (req, res) => {
    const { firstname, lastname, email, phone, motif, message } = req.body;

    if (!firstname || !lastname || !email || !phone || !motif) {
      return res.status(400).json({ error: 'Tous les champs obligatoires doivent être remplis.' });
    }

    try {
      await db.collection('contacts').add({
        firstname,
        lastname,
        email,
        phone,
        motif,
        message: message || '',
        createdAt: new Date().toISOString(),
      });

      console.log(`✅ New contact from ${firstname} ${lastname} (${email})`);
      res.status(200).json({ success: true, message: 'Message envoyé avec succès.' });
    } catch (error: any) {
      console.error('❌ Firestore error:', error);
      res.status(500).json({ error: "Une erreur est survenue lors de l'enregistrement." });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}

startServer();