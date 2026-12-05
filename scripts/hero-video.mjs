// Prepares a home-page video and installs it, with a poster frame.
// Usage: node scripts/hero-video.mjs <video-file> [--remote] [--from <s>] [--to <s>] [--rotate left|right] [--target hero|fitting]
// --target hero (default) is the opening screen; fitting is the "Asıl karar provada verilir" section.
// Without --remote only the local development database and bucket change.
// --from/--to trim the clip; --rotate turns footage that was filmed sideways.
// The video is re-encoded to a silent, web-friendly MP4 (H.264, long side at most 1280, about 4-5 MB for 30 s, fast start).
import {spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {statSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const args = process.argv.slice(2);
const input = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.match(/^--(from|to|rotate|target)$/));
const opt = name => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : undefined; };
if (!input) { console.error('Kullanım: node scripts/hero-video.mjs <video-dosyası> [--remote] [--from sn] [--to sn] [--rotate left|right]'); process.exit(1); }
const where = args.includes('--remote') ? '--remote' : '--local';
const from = opt('from'), to = opt('to'), rotate = opt('rotate'), target = opt('target') || 'hero';
if (!['hero', 'fitting'].includes(target)) { console.error('--target hero veya fitting olmalı.'); process.exit(1); }
if (rotate && !['left', 'right'].includes(rotate)) { console.error('--rotate left veya right olmalı.'); process.exit(1); }
const run = (cmd, list) => {
  const r = spawnSync(cmd, list, {stdio: 'inherit', shell: process.platform === 'win32'});
  if (r.status !== 0) { console.error(cmd + ' başarısız oldu.'); process.exit(1); }
};

const filters = [];
if (rotate) filters.push(rotate === 'left' ? 'transpose=2' : 'transpose=1');
filters.push("scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':-2");
const trim = [...(from ? ['-ss', from] : []), ...(to ? ['-to', to] : [])];

const id = randomUUID(), posterId = randomUUID();
const dir = mkdtempSync(join(tmpdir(), 'hero-'));
const out = join(dir, id + '.mp4'), poster = join(dir, posterId + '.jpg');
run('ffmpeg', ['-y', '-loglevel', 'error', ...trim, '-i', input, '-an', '-vf', `"${filters.join(',')}"`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', out, '-frames:v', '1', '-q:v', '4', poster]);
console.log('Hazırlanan video: ' + (statSync(out).size / 1e6).toFixed(1) + ' MB, kapak: ' + (statSync(poster).size / 1e3).toFixed(0) + ' KB');

const bucket = 'by-erdogan-gelinlik-media/media/';
run('npx', ['wrangler', 'r2', 'object', 'put', bucket + id + '.mp4', '--file', out, '--content-type', 'video/mp4', where]);
run('npx', ['wrangler', 'r2', 'object', 'put', bucket + posterId + '.jpg', '--file', poster, '--content-type', 'image/jpeg', where]);
run('npx', ['wrangler', 'd1', 'execute', 'DB', where, '--command', `"UPDATE docs SET data=json_set(data,'$.${target}Video','/api/media/${id}.mp4','$.${target}Poster','/api/media/${posterId}.jpg') WHERE id='content'"`]);
console.log(target + ' videosu ayarlandı: /api/media/' + id + '.mp4 (' + where.slice(2) + ')');
