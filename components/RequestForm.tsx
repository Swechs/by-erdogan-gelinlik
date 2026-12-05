'use client';
// Appointment request that is sent from the visitor's own WhatsApp to the atelier.
// Nothing is stored on this site; the online calendar replaces it once booking is opened in the admin panel.
import {useState} from 'react';
import type {Data} from './types';
import {wa, event} from './types';

const times = ['09.30 – 12.00', '12.00 – 15.00', '15.00 – 18.00'];
const today = () => new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
const label = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('tr-TR', {day: 'numeric', month: 'long', weekday: 'long', timeZone: 'UTC'});
const isSunday = (iso: string) => !!iso && new Date(iso + 'T12:00:00Z').getUTCDay() === 0;

export default function RequestForm({data, initial = '', compact = false}: {data: Data, initial?: string, compact?: boolean}) {
  const [model, setModel] = useState(initial);
  const [day, setDay] = useState('');
  const [sent, setSent] = useState(false);
  const chosen = data.models.find(m => m.id === model);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      'Merhaba, By Erdoğan’da prova randevusu almak istiyorum.',
      'Ad soyad: ' + String(f.get('name')).trim(),
      'Tercih ettiğim gün: ' + label(String(f.get('day'))) + ', ' + f.get('time'),
      'Gelinlik: ' + (chosen ? chosen.name + ' (' + location.origin + '/koleksiyon/' + chosen.id + ')' : 'Atölyede birlikte seçelim'),
      f.get('wedding') ? 'Düğün tarihi: ' + label(String(f.get('wedding'))) : '',
      String(f.get('note') || '').trim() ? 'Not: ' + String(f.get('note')).trim() : ''
    ].filter(Boolean);
    const url = wa + '?text=' + encodeURIComponent(lines.join('\n'));
    const opened = window.open(url, '_blank', 'noopener');
    if (!opened) location.href = url;
    setSent(true);
    try { event('appointment_requested'); } catch {}
  }

  if (sent) return <div className="stack requestDone" aria-live="polite">
    <h2>WhatsApp açıldı.</h2>
    <p>Mesajı gönderdiğinizde talebiniz atölyeye ulaşır; uygun saati WhatsApp’tan teyit ederiz. WhatsApp açılmadıysa bizi 0532 512 21 00 numarasından arayabilirsiniz.</p>
    <button className="btn line" onClick={() => setSent(false)}>Talebi düzenle</button>
  </div>;

  return <form className="stack requestForm" onSubmit={submit}>
    {!compact && <h2>Prova talebi gönderin</h2>}
    <p className="hint">Formu doldurun, talebiniz WhatsApp’ta hazır bir mesaj olarak açılsın. Gönderdiğinizde size dönüş yapalım.</p>
    <label>Ad soyad<input name="name" autoComplete="name" required minLength={3} maxLength={100}/></label>
    <div className="two">
      <label>Tercih ettiğiniz gün<input name="day" type="date" required min={today()} value={day} onChange={e => setDay(e.target.value)}/></label>
      <label>Saat aralığı<select name="time" required defaultValue={times[0]}>{times.map(t => <option key={t}>{t}</option>)}</select></label>
    </div>
    {isSunday(day) && <p className="error">Pazar günleri kapalıyız; lütfen pazartesi ile cumartesi arasında bir gün seçin.</p>}
    <label>Denemek istediğiniz gelinlik<select name="model" value={model} onChange={e => setModel(e.target.value)}>
      <option value="">Atölyede birlikte seçelim</option>
      {data.models.map(m => <option key={m.id} value={m.id}>{m.name}{m.silhouette ? ' · ' + m.silhouette : ''}</option>)}
    </select></label>
    <label>Düğün tarihi <small>(isteğe bağlı)</small><input name="wedding" type="date" min={today()}/></label>
    <label>Notunuz <small>(isteğe bağlı)</small><textarea name="note" rows={3} maxLength={500}/></label>
    <button className="btn dark" disabled={isSunday(day)}>WhatsApp ile talep gönder</button>
    <p className="fine">Bilgileriniz bu sitede saklanmaz; mesajı WhatsApp’ta siz gönderirsiniz.</p>
  </form>;
}
