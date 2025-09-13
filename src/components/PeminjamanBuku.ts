import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('peminjaman-buku')
export class PeminjamanBuku extends LitElement {
  @state() private nama = '';
  @state() private judulBuku = '';
  @state() private pesan = '';

  static styles = css`
    .form {
      margin: 1rem auto;
      padding: 1rem;
      max-width: 400px;
      border-radius: 8px;
      background: #fff8f0;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      text-align: left;
    }
    input {
      width: 100%;
      padding: 0.5rem;
      margin: 0.5rem 0;
      border: 1px solid #ccc;
      border-radius: 5px;
    }
    button {
      margin-top: 0.5rem;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      background: #e67e22;
      color: white;
      font-weight: bold;
    }
    .success {
      margin-top: 1rem;
      color: green;
      font-weight: bold;
    }
  `;

  private handleSubmit(e: Event) {
    e.preventDefault();
    if (this.nama && this.judulBuku) {
      this.pesan = `✅ ${this.nama} berhasil meminjam buku "${this.judulBuku}"`;

      // 🔥 kirim event ke Visitor.ts
      const event = new CustomEvent("buku-dipinjam", {
        detail: { nama: this.nama, judulBuku: this.judulBuku },
      });
      window.dispatchEvent(event);

      // reset form
      this.nama = '';
      this.judulBuku = '';
    } else {
      this.pesan = '⚠️ Mohon isi semua field!';
    }
  }

  render() {
    return html`
      <div class="form">
        <h3>Form Peminjaman Buku</h3>
        <form @submit=${this.handleSubmit}>
          <input 
            type="text" 
            placeholder="Nama Peminjam" 
            .value=${this.nama} 
            @input=${(e: any) => (this.nama = e.target.value)}
          />
          <input 
            type="text" 
            placeholder="Judul Buku" 
            .value=${this.judulBuku} 
            @input=${(e: any) => (this.judulBuku = e.target.value)}
          />
          <button type="submit">Pinjam</button>
        </form>
        ${this.pesan ? html`<p class="success">${this.pesan}</p>` : ''}
      </div>
    `;
  }
}
