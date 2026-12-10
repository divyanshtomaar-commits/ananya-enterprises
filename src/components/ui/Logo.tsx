import React from 'react';

/**
 * Logo Component
 * 
 * Clean component specifically designed to receive the final Ananya Enterprises logo asset.
 * Uses a text fallback until the logo is provided.
 * 
 * TODO: When the real logo is provided, place it in src/assets/logo.png or logo.svg,
 * import it, and set LOGO_AVAILABLE to true.
 */

const LOGO_AVAILABLE = true; // Toggle this when the asset is ready
// import logoSrc from '../../assets/logo.png?url';

export const Logo: React.FC = () => {
  if (LOGO_AVAILABLE) {
    return (
      <img
        src="/logo.jpg" // User's uploaded logo
        alt="Ananya Enterprises"
        className="navbar__logo-img"
        width={72}
        height={72}
      />
    );
  }

  // Brand text fallback
  return (
    <span className="navbar__logo-text" aria-hidden="false">
      <span className="navbar__logo-monogram">AE</span>
      <span className="navbar__logo-wordmark">
        <span className="navbar__logo-name">Ananya</span>
        <span className="navbar__logo-sub">Enterprises</span>
      </span>
    </span>
  );
};
