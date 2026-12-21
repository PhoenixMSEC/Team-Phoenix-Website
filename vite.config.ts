import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { performLiveWebSearch, performLiveMepcoSearch } from './api/web-search';
import { queryGeminiBackend } from './api/ai-chat';

process.env.BROWSERSLIST_ROOT_PATH = process.cwd();
process.env.BROWSERSLIST_CONFIG = path.resolve(process.cwd(), '.browserslistrc');

const DB_FILE = path.resolve(process.cwd(), 'src/data/database_state.json');

function serverDatabasePlugin(): Plugin {
  return {
    name: 'server-database-sync',
    configureServer(server) {
      server.middlewares.use('/api/ai-chat', (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ configured: false, error: 'Method Not Allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(body || '{}');
            const out = await queryGeminiBackend(parsed.question || '', parsed.history || []);
            res.statusCode = 200;
            res.end(JSON.stringify(out));
          } catch (err: any) {
            res.statusCode = 200;
            res.end(JSON.stringify({ configured: false, error: err?.message || 'AI error' }));
          }
        });
      });

      server.middlewares.use('/api/web-search', async (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        try {
          const reqUrl = new URL(req.url || '/', 'http://localhost');
          const q = reqUrl.searchParams.get('q') || '';
          const scope = reqUrl.searchParams.get('scope') || 'web';
          const results =
            scope === 'mepco'
              ? await performLiveMepcoSearch(q)
              : await performLiveWebSearch(q);
          res.statusCode = 200;
          res.end(JSON.stringify({ query: q, scope, results }));
        } catch (err: any) {
          res.statusCode = 500;
          res.end(JSON.stringify({ query: '', scope: 'web', results: [], error: err?.message || 'Search error' }));
        }
      });

      server.middlewares.use('/api/db', (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        if (req.method === 'GET') {
          try {
            if (fs.existsSync(DB_FILE)) {
              const content = fs.readFileSync(DB_FILE, 'utf-8');
              res.setHeader('Content-Type', 'application/json');
              res.end(content);
              return;
            }
          } catch (e: any) {
            console.error('[API DB] Read error:', e);
          }
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ exists: false }));
        } else if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            try {
              if (body) {
                fs.writeFileSync(DB_FILE, body, 'utf-8');
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, timestamp: Date.now() }));
            } catch (err: any) {
              console.error('[API DB] Write error:', err);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
        } else {
          res.statusCode = 405;
          res.end('Method Not Allowed');
        }
      });
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    serverDatabasePlugin(),
    react({
      babel: {
        configFile: false,
        babelrc: false
      }
    })
  ],
  server: {
    port: 5173,
    host: true
  }
});
