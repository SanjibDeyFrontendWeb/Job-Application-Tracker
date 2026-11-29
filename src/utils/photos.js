// Free photos from Unsplash (unsplash.com/license), loaded from their image server
const photo = (id, width) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`

export const photos = {
  hero: photo('photo-1758876020491-9560594ec362', 1000),
  notes: photo('photo-1758876201935-0d85989a52e2', 900),
  interview: photo('photo-1573497620053-ea5300f94f21', 900),
  handshake: photo('photo-1698047682091-782b1e5c6536', 900),
  team: photo('photo-1522202176988-66273c2fd55f', 1400),
  // Large versions for the full-screen slider
  slideDesk: photo('photo-1758876020491-9560594ec362', 2000),
  slideTeam: photo('photo-1522202176988-66273c2fd55f', 2000),
  slideInterview: photo('photo-1573497620053-ea5300f94f21', 2000),
}
