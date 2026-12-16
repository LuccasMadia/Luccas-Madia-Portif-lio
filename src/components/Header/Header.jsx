import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import logoMark from '../../assets/brand/logo-mark.png';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/scrollToSection';
import './Header.css';

const NAV_ITEMS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
];

const CLIENTS_ITEM = { id: 'clientes', label: 'Clientes' };

// "Clientes" só entra no menu quando a seção tem conteúdo (ela some sem fotos nem avaliações)
function navItemsFor(showClients) {
  if (!showClients) return NAV_ITEMS;
  const afterProjects = NAV_ITEMS.findIndex((item) => item.id === 'projetos') + 1;
  return [...NAV_ITEMS.slice(0, afterProjects), CLIENTS_ITEM, ...NAV_ITEMS.slice(afterProjects)];
}

// ready: a abertura saiu; o logo aparece e depois os itens do menu entram um a um
export function Header({ name, whatsapp, showClients = false, ready = true }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = navItemsFor(showClients);
  const activeId = useActiveSection(navItems.map((item) => item.id));

  const closeMenu = () => setIsMenuOpen(false);
  const isHome = typeof window !== 'undefined' && window.location.pathname === '/';

  const handleNavClick = (event, id) => {
    if (!isHome) {
      closeMenu();
      return;
    }
    event.preventDefault();
    scrollToSection(id);
    closeMenu();
  };

  return (
    <header className={`header ${ready ? 'header--enter' : 'header--waiting'}`}>
      <div className="header__inner">
        <a
          href={isHome ? '#sobre' : '/#sobre'}
          className="header__logo"
          onClick={(event) => handleNavClick(event, 'sobre')}
        >
          <img src={logoMark} alt={name} className="header__logo-image" />
        </a>
        <div className="header__actions">
          <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={isHome ? `#${item.id}` : `/#${item.id}`}
                className={`header__link ${activeId === item.id ? 'header__link--active' : ''}`}
                style={{ '--i': index }}
                onClick={(event) => handleNavClick(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="header__whatsapp" style={{ '--i': navItems.length }}>
              <FaWhatsapp aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            className="header__toggle"
            aria-label="Abrir menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
