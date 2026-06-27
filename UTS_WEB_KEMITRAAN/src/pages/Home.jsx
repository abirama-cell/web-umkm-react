import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import './Home.css';


function Home() {
  useEffect(() => {
    if (window.location.hash === '#kontak') {
      const element = document.getElementById('kontak');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  }, []);

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🔥 Toko Ayam</span>
          <h1 className="hero-title">
            Ayam Bakar<br />
            <span className="hero-title-accent">Djokdja</span>
          </h1>
          <p className="hero-desc">
            Cita rasa ayam bakar autentik dengan bumbu rempah khas Jogja.
            Dimasak dengan arang pilihan, disajikan hangat untuk keluarga tercinta.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="hero-btn hero-btn--primary">Lihat Menu</Link>
            <a href="#kontak" className="hero-btn hero-btn--outline">Hubungi Kami</a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-plate">🍗</div>
        </div>
      </section>

      {/* ── Keunggulan ── */}
      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🔥</span>
            <h3>Dibakar Langsung</h3>
            <p>Menggunakan arang pilihan untuk cita rasa smoky yang khas</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🌿</span>
            <h3>Bumbu Rempah</h3>
            <p>Resep bumbu turun-temurun dengan rempah pilihan berkualitas</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h3>Saji Cepat</h3>
            <p>Pesanan diproses cepat, ayam bakar siap dalam hitungan menit</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💚</span>
            <h3>Halal & Higienis</h3>
            <p>Bahan-bahan segar pilihan, proses memasak bersih dan higienis</p>
          </div>
        </div>
      </section>

      {/* ── Alamat / Kontak ── */}
      <section className="kontak" id="kontak">
        <div className="kontak-container">
          <h2 className="kontak-title">📍 Temukan Kami</h2>
          <p className="kontak-subtitle">Kami siap melayani kamu di lokasi berikut</p>

          <div className="kontak-grid">
            {/* Alamat */}
            <div className="kontak-card">
              <div className="kontak-card-icon">🏠</div>
              <h3>Alamat</h3>
              <p>Perum GTSI - Dukuwaluh</p>
              <p>Purwokerto, Jawa Tengah</p>
              <a 
                href="https://maps.app.goo.gl/5qDJT1Na8tmTYXdV8" 
                target="_blank" 
                rel="noreferrer" 
                style={{ display: 'inline-block', marginTop: '8px', color: '#ff6b6b', textDecoration: 'underline', fontWeight: 'bold' }}
              >
                Lihat Lokasi
              </a>
            </div>

            {/* Jam Buka */}
            <div className="kontak-card">
              <div className="kontak-card-icon">🕐</div>
              <h3>Jam Operasional</h3>
              <p>Senin – Sabtu</p>
              <p><strong>10.00 – 21.00 WIB</strong></p>
            </div>

            {/* Kontak */}
            <div className="kontak-card">
              <div className="kontak-card-icon">📱</div>
              <h3>Hubungi Kami</h3>
              <a
                href="https://wa.me/6281234567890"
                className="kontak-wa-btn"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Kami
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Ayam Bakar Djokdja · Perum GTSI-dukuwaluh</p>
      </footer>
    </>
  );
}

export default Home;
