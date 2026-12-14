import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dedicated TTS client with apiVersion: "v1beta" (required for speechMetadata & speechConfig)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type VoicePersona = 'teacher' | 'ener' | 'summary';

const PERSONA_CONFIG: Record<VoicePersona, { voiceName: string; style: string }> = {
  teacher: {
    voiceName: 'Kore',
    style:
      'Giọng cô giáo tiểu học người Việt Nam truyền cảm, ấm áp, tươi vui và giàu cảm xúc; nhấn nhá tự nhiên vào từ khóa quan trọng, ngắt nghỉ nhẹ nhàng như đang kể chuyện khoa học cho học sinh lớp 4.',
  },
  ener: {
    voiceName: 'Puck',
    style:
      'Giọng người bạn đồng hành hoạt hình vui nhộn, hào hứng, thân thiện và diễn cảm bằng tiếng Việt, truyền năng lượng tích cực để cổ vũ các bạn nhỏ lớp 4 khám phá khoa học.',
  },
  summary: {
    voiceName: 'Kore',
    style:
      'Giọng đọc diễn cảm, trong trẻo, nhịp điệu rõ ràng và lôi cuốn bằng tiếng Việt, nhấn mạnh các ý chốt kiến thức khoa học giúp học sinh dễ ghi nhớ.',
  },
};

// In-memory LRU-like cache for generated WAV audio (keeps up to 80 clips for instant replay)
const ttsCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 80;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const rawPersona = req.body?.persona;
      const persona: VoicePersona =
        rawPersona === 'ener' || rawPersona === 'summary' ? rawPersona : 'teacher';

      if (!rawText) {
        return res.status(400).json({ error: 'Thiếu nội dung văn bản cần thuyết minh.' });
      }
      if (rawText.length > 1600) {
        return res.status(400).json({ error: 'Nội dung thuyết minh quá dài.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'Chưa cấu hình GEMINI_API_KEY cho tính năng thuyết minh diễn cảm.',
        });
      }

      const config = PERSONA_CONFIG[persona];
      const cacheKey = crypto
        .createHash('sha256')
        .update(`${persona}:${rawText}`)
        .digest('hex');

      const cachedBase64 = ttsCache.get(cacheKey);
      if (cachedBase64) {
        return res.json({ audioBase64: cachedBase64, mimeType: 'audio/wav', cached: true });
      }

      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: rawText,
                speechMetadata: {
                  style: config.style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: config.voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        return res.status(502).json({
          error: 'Không nhận được dữ liệu âm thanh từ dịch vụ thuyết minh.',
        });
      }

      if (ttsCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, base64Audio);

      return res.json({ audioBase64: base64Audio, mimeType: 'audio/wav', cached: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Lỗi tạo giọng thuyết minh.';
      console.error('[TTS Error]', message);
      return res.status(500).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
