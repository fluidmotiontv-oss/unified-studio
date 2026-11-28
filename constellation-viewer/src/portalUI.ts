export function createPortalHUD() {
  const hud = document.createElement('div');
  hud.id = 'portal-hud';
  hud.innerHTML = `
    <style>
      #portal-hud {
        position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
        display: flex; gap: 12px; z-index: 1000; font-family: monospace;
      }
      .portal-btn {
        background: rgba(12, 14, 24, 0.85); color: #00ffcc; border: 1px solid rgba(0, 255, 204, 0.4);
        padding: 12px 20px; border-radius: 8px; cursor: pointer; backdrop-filter: blur(8px);
        box-shadow: 0 0 20px rgba(0, 255, 204, 0.15); transition: all 0.2s ease; font-size: 0.9rem;
      }
      .portal-btn:hover { background: rgba(0, 255, 204, 0.2); color: #ffffff; border-color: #00ffcc; }
      .portal-modal {
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(5, 5, 10, 0.85); backdrop-filter: blur(12px);
        display: none; justify-content: center; align-items: center; z-index: 2000;
      }
      .modal-card {
        background: rgba(12, 14, 24, 0.95); border: 1px solid rgba(0, 255, 204, 0.5);
        padding: 2.5rem; border-radius: 16px; max-width: 500px; width: 90%; color: #ffffff;
        box-shadow: 0 0 40px rgba(0, 255, 204, 0.2); font-family: monospace;
      }
      .modal-card h2 { margin-top: 0; color: #00ffcc; font-size: 1.3rem; }
      .modal-card p { color: #a0aab5; line-height: 1.5; font-size: 0.95rem; }
      .modal-actions { display: flex; gap: 10px; margin-top: 1.5rem; }
      .action-btn {
        flex: 1; padding: 12px; border-radius: 8px; border: none; font-weight: bold; cursor: pointer; text-align: center; text-decoration: none;
      }
      .btn-primary { background: #00ffcc; color: #05050a; }
      .btn-secondary { background: rgba(255, 255, 255, 0.1); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.2); }
      .btn-close { background: transparent; color: #ff5555; border: 1px solid rgba(255, 85, 85, 0.3); }
    </style>

    <button class="portal-btn" onclick="openModal('xmas-modal')">🎁 Free Xmas Gifts</button>
    <button class="portal-btn" onclick="openModal('ebook-modal')">📘 $9 Distinguished Thoughts Ebook</button>

    <div id="xmas-modal" class="portal-modal">
      <div class="modal-card">
        <h2>December 2026 Free Holiday Drops</h2>
        <p>Choose your free downloadable gift pack courtesy of FluidmotionTV & Dragon 9:</p>
        <ul style="color: #00ffcc; padding-left: 20px; margin: 1rem 0;">
          <li><strong>Holiday Card Pack:</strong> Print & social suites</li>
          <li><strong>Sovereign ISP Kit:</strong> Local mesh & DNS scripts</li>
        </ul>
        <div class="modal-actions">
          <a href="/downloads/FluidmotionTV_Xmas_Pack_2026.zip" class="action-btn btn-primary" download>Get Cards ZIP</a>
          <a href="/downloads/Sovereign_ISP_Xmas_Kit_2026.zip" class="action-btn btn-primary" download>Get ISP Kit ZIP</a>
        </div>
        <div class="modal-actions" style="margin-top: 10px;">
          <button class="action-btn btn-close" onclick="closeModal('xmas-modal')">Close</button>
        </div>
      </div>
    </div>

    <div id="ebook-modal" class="portal-modal">
      <div class="modal-card">
        <h2>Distinguished Thoughts Ebook ($9 USD)</h2>
        <p>The Future Fluid Media Framework by Dr. Agonine. Includes instant PDF/EPUB download + <strong>Deniro 9</strong> token reward pass.</p>
        <p style="font-size: 0.85rem; color: #708090;">Secure checkout routed via business PayPal: <code>fluidmotion.tv@gmail.com</code></p>
        <div class="modal-actions">
          <a href="https://paypal.me/fluidmotiontv/9usd" target="_blank" class="action-btn btn-primary">Buy $9 Ebook (PayPal)</a>
          <button class="action-btn btn-close" onclick="closeModal('ebook-modal')">Close</button>
        </div>
      </div>
    </div>

    <script>
      window.openModal = function(id) { document.getElementById(id).style.display = 'flex'; }
      window.closeModal = function(id) { document.getElementById(id).style.display = 'none'; }
    </script>
  `;
  document.body.appendChild(hud);
}
