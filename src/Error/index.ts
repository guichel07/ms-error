export interface RenderInterfaceError {
  errorCode: string;
  onRetry: () => void;
  onBack: () => void;
}

export class Error {
  private el: HTMLElement;

  constructor(mountPoint: HTMLElement) {
    this.el = mountPoint;
  }

  render(interfaceRender: RenderInterfaceError): void {
    this.el.innerHTML = `
      <div id="error-screen">
        <div class="stamp lg" id="error-stamp"></div>
        <h2>Échec de la vente</h2>
        <div class="desc" style="margin-bottom:14px;">Impossible d'enregistrer la transaction</div>
        <div class="error-box">Connexion perdue · ${interfaceRender.errorCode}</div>
        <div class="detail-box">
          <div class="detail-line"><span class="k">Vérifiez votre</span><span class="v">connexion Wi-Fi / 4G</span></div>
          <div class="detail-line"><span class="k">Le panier est</span><span class="v" style="color:var(--green);">conservé localement</span></div>
          <div class="detail-line"><span class="k">Code erreur</span><span class="v">${interfaceRender.errorCode}</span></div>
        </div>
        <button class="btn-retry" id="btn-retry">↺ Réessayer</button>
        <button class="btn-back" id="btn-back">Revenir au panier</button>
      </div>
    `;

    const screen = this.el.querySelector<HTMLElement>('#error-screen')!;
    screen.style.display = 'flex';

    const stamp = this.el.querySelector<HTMLElement>('#error-stamp')!;
    stamp.classList.remove('shaking');
    void stamp.offsetWidth;
    stamp.classList.add('shaking');

    this.el.querySelector('#btn-retry')?.addEventListener('click', () => {
      interfaceRender.onRetry();
    });

    this.el.querySelector('#btn-back')?.addEventListener('click', () => {
      interfaceRender.onBack();
    });
  }
}
