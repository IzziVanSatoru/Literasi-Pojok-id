import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('pengunjung-counter')
export class PengunjungCounter extends LitElement {
  @state() private count = 0;

  static styles = css`
    .counter {
      margin: 1rem 0;
      padding: 1rem;
      border-radius: 8px;
      background: #f0f4ff;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    button {
      margin-top: 0.5rem;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      background: #4a90e2;
      color: white;
      font-weight: bold;
    }
  `;

  private tambahPengunjung() {
    this.count++;

    // Broadcast event global (bisa ditangkap VisitorList)
    const event = new CustomEvent('pengunjung-tambah', {
      detail: { count: this.count },
    });
    window.dispatchEvent(event);
  }

  render() {
    return html`
      <div class="counter">
        <h3>Jumlah Pengunjung Literasi</h3>
        <p><strong>${this.count}</strong> orang</p>
        <button @click=${this.tambahPengunjung}>+ Tambah Pengunjung</button>
      </div>
    `;
  }
}
