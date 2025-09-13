import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";

interface Visitor {
  nama: string;
  judulBuku: string;
}

@customElement("visitor-list")
export class VisitorList extends LitElement {
  @state() private visitors: Visitor[] = [];

  static styles = css`
    .list {
      margin: 1rem auto;
      padding: 1rem;
      max-width: 400px;
      border-radius: 8px;
      background: #f4f9f9;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
      text-align: left;
    }
    h3 {
      margin-top: 0;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      padding: 0.5rem 0;
      border-bottom: 1px solid #ddd;
    }
    .empty {
      color: #888;
      font-style: italic;
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("buku-dipinjam", this.handleEvent as EventListener);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("buku-dipinjam", this.handleEvent as EventListener);
  }

  private handleEvent = (e: Event) => {
    const custom = e as CustomEvent<Visitor>;
    this.visitors = [...this.visitors, custom.detail];
  };

  render() {
    return html`
      <div class="list">
        <h3>📖 Daftar Peminjam Buku</h3>
        ${this.visitors.length > 0
          ? html`
              <ul>
                ${this.visitors.map(
                  (v) => html`<li><strong>${v.nama}</strong> meminjam "${v.judulBuku}"</li>`
                )}
              </ul>
            `
          : html`<p class="empty">Belum ada yang meminjam buku</p>`}
      </div>
    `;
  }
}
