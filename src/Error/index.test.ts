// @vitest-environment jsdom
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { Error as ErrorComponent } from './index'; // Renommé pour éviter le conflit avec la classe globale Error de JS
import type { RenderInterfaceError } from './index';

describe('Error Component (ms-error)', () => {
  let errorComponent: ErrorComponent;
  let container: HTMLElement;
  let mockData: RenderInterfaceError;

  beforeEach(() => {
    // 1. Préparer le DOM de test
    container = document.createElement('div');
    document.body.innerHTML = '';
    document.body.appendChild(container);

    errorComponent = new ErrorComponent(container);

    // 2. Mocks des callbacks de navigation/action
    mockData = {
      errorCode: 'ERR_MONGO_TIMEOUT',
      onRetry: vi.fn(),
      onBack: vi.fn(),
    };
  });

  // TEST 1 : Rendu initial et affichage du code d'erreur
  test('Should render error details and include the exact error code', () => {
    errorComponent.render(mockData);

    // Vérification de la présence du code d'erreur dans les zones dédiées
    const errorBox = container.querySelector('.error-box');
    expect(errorBox?.textContent).toContain(
      'Connexion perdue · ERR_MONGO_TIMEOUT'
    );

    // Vérification de la boîte de détails
    expect(container.innerHTML).toContain('ERR_MONGO_TIMEOUT');
    expect(container.innerHTML).toContain('conservé localement');

    // Vérification de l'activation du layout
    const screen = container.querySelector('#error-screen') as HTMLElement;
    expect(screen?.style.display).toBe('flex');
  });

  // TEST 2 : Animation du tampon d'erreur (Shake)
  test('Should trigger the shaking animation lifecycle on the stamp', () => {
    errorComponent.render(mockData);

    const stamp = container.querySelector('#error-stamp');
    expect(stamp).not.toBeNull();
    // Le test valide le hack du reflow (offsetWidth) en vérifiant que la classe est bien appliquée
    expect(stamp?.classList.contains('shaking')).toBe(true);
  });

  // TEST 3 : Action "Réessayer"
  test('Should call onRetry callback when clicking the retry button', () => {
    errorComponent.render(mockData);

    const retryBtn = container.querySelector('#btn-retry') as HTMLButtonElement;
    expect(retryBtn).not.toBeNull();

    retryBtn.click();

    // On vérifie que le Singleton Réseau est bien resollicité immédiatement
    expect(mockData.onRetry).toHaveBeenCalledTimes(1);
    expect(mockData.onBack).not.toHaveBeenCalled();
  });

  // TEST 4 : Action "Revenir au panier"
  test('Should call onBack callback when clicking the back button', () => {
    errorComponent.render(mockData);

    const backBtn = container.querySelector('#btn-back') as HTMLButtonElement;
    expect(backBtn).not.toBeNull();

    backBtn.click();

    // On vérifie que le contrôleur reçoit le signal pour retourner à l'écran précédent
    expect(mockData.onBack).toHaveBeenCalledTimes(1);
    expect(mockData.onRetry).not.toHaveBeenCalled();
  });
});
