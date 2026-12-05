// Prepares a video for the home-page hero and installs it.
// Usage: node scripts/hero-video.mjs <video-file> [--remote]
// Without --remote only the local development database and bucket change.
// The video is re-encoded to a silent, web-friendly MP4 (H.264, max 1080px tall, fast start).
import {spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {statSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const [input, flag] = process.argv.slice(2);
if (!input) { console.error('Kullanım: node scripts/hero-video.mjs <video-dosyası> [--remote]'); process.exit(1); }
const where = flag === '--remote' ? '--remote' : '--local';
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, {stdio: 'inherit', shell: process.platform === 'win32'});
  if (r.status !== 0) { console.error(cmd + ' başarısız oldu.'); process.exit(1); }
};

const id = randomUUID();
const out = join(mkdtempSync(join(tmpdir(), 'hero-')), id + '.mp4');
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', input, '-an', '-vf', "scale='if(gt(ih,1080),-2,iw)':'min(ih,1080)'", '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
console.log('Hazırlanan video: ' + (statSync(out).size / 1e6).toFixed(1) + ' MB');
run('npx', ['wrangler', 'r2', 'object', 'put', 'by-erdogan-gelinlik-media/media/' + id + '.mp4', '--file', out, '--content-type', 'video/mp4', where]);
run('npx', ['wrangler', 'd1', 'execute', 'DB', where, '--command', `"UPDATE docs SET data=json_set(data,'$.heroVideo','/api/media/${id}.mp4') WHERE id='content'"`]);
console.log('Giriş videosu ayarlandı: /api/media/' + id + '.mp4 (' + where.slice(2) + ')');
