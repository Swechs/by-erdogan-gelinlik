// New-booking e-mails to the atelier.
// Primary: Cloudflare Email Sending through the Worker's EMAIL binding (free, domain byerdogangelinlik.com).
// Fallback: Resend's HTTP API when RESEND_API_KEY is set.
// NOTIFY_EMAIL overrides the inbox; NOTIFY_FROM overrides the sender.
import {env} from './env.mjs';

const INBOX = 'ispartaerdogangelinlik@gmail.com';
const SENDER = 'randevu@byerdogangelinlik.com';
const inbox = () => (/^\S+@\S+\.\S+$/.test(env.NOTIFY_EMAIL || '') ? env.NOTIFY_EMAIL : INBOX);

export function mailConfigured() {
  return Boolean(env.EMAIL?.send || env.RESEND_API_KEY);
}

const escape = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export async function sendBookingNotice({name, phone, start, model, wedding, origin}) {
  if (!mailConfigured()) return {sent: false, reason: 'not-configured'};
  const when = new Date(start).toLocaleString('tr-TR', {timeZone: 'Europe/Istanbul', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'});
  const rows = [['Ad soyad', name], ['Telefon', phone], ['Prova', when], ['Model', model || 'Atölyede birlikte seçilecek'], ['Düğün tarihi', wedding || 'Belirtilmedi']];
  const subject = 'Yeni randevu talebi: ' + when;
  const text = 'Yeni prova randevusu talebi\n\n' + rows.map(([k, v]) => k + ': ' + v).join('\n') + '\n\nOnaylamak veya saatini değiştirmek için: ' + origin + '/yonetim';
  const html = '<div style="font-family:Georgia,serif;color:#0e2414"><h2 style="font-weight:400">Yeni prova randevusu talebi</h2><table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">' +
    rows.map(([k, v]) => '<tr><td style="color:#4a5d4e">' + escape(k) + '</td><td>' + escape(v) + '</td></tr>').join('') +
    '</table><p style="font-family:Arial,sans-serif;font-size:14px"><a href="' + escape(origin) + '/yonetim">Yönetim panelinde aç</a></p></div>';
  if (env.EMAIL?.send) {
    await env.EMAIL.send({from: {email: env.NOTIFY_FROM || SENDER, name: 'By Erdoğan Randevu'}, to: inbox(), subject, text, html});
    return {sent: true};
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({from: env.NOTIFY_FROM || 'By Erdoğan <onboarding@resend.dev>', to: [inbox()], subject, text, html}),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('mail ' + response.status);
  return {sent: true};
}
