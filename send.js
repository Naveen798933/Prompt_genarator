// Opens WhatsApp or the email app with the message filled in. The visitor presses Send there.
async function sendDetails(way, subject, text, note){
  let copied = false;
  if (way === 'mail') {
    // some email apps cut very long links, so long text also goes to the clipboard
    let body = text;
    if (encodeURIComponent(body).length > 1800) {
      try { await navigator.clipboard.writeText(text); copied = true; } catch {}
      if (copied) body = 'Please paste your copied requirements here.';
    }
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = (copied ? 'Details copied: paste them in the email and press Send. ' : 'Press Send in your email app. ') + 'If nothing opened, mail ' + SITE.email;
  } else {
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    note.textContent = 'Press Send in WhatsApp to deliver your details.';
  }
}
