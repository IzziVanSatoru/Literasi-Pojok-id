import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import './App.scss';
import './components/PengunjungCounter';
import './components/PeminjamanBuku';
import './components/Visitor';

@customElement('literasi-pojok-id')
export class LiterasiPojokId extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: 'Segoe UI', sans-serif;
      text-align: center;
      padding: 2rem;
      background: #fafafa;
      min-height: 100vh;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 2rem;
    }
  `;

  render() {
    return html`
      <h1>📚 Literasi Pojok id</h1>
      <pengunjung-counter></pengunjung-counter>
      <peminjaman-buku></peminjaman-buku>
      <visitor-list></visitor-list>
    `;
  }
}
