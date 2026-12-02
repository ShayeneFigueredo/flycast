import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, MessageCircle } from 'lucide-react';
import { searchSite } from '../data/searchIndex';
import './SiteSearch.css';

const SUGGESTIONS = ['Livecast', 'FlyHub', 'FlyBox', 'Câmeras', 'Escolas', 'Telemetria'];

const WHATSAPP_URL =
  'https://wa.me/5534999793418?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20equipe%20da%20Flycast.';

/** Botão de lupa + painel de busca por palavras-chave. */
const SiteSearch = ({ onOpen }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchSite(query), [query]);

  const openSearch = () => {
    onOpen?.();
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(0);
  };

  // Atalho Ctrl/Cmd + K abre a busca
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Foco no campo e trava a rolagem da página enquanto aberto
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const goTo = (item) => {
    close();
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(item.to);
    }
  };

  const onInputKeyDown = (e) => {
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown' && results.length) {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length) {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      goTo(results[active]);
    }
  };

  const hasQuery = query.trim().length > 1;

  const panel = open && (
    <div className="site-search-overlay" onMouseDown={close}>
      <div
        className="site-search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Buscar no site"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="site-search-field">
          <Search size={20} className="site-search-field-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Buscar no site: Livecast, FlyHub, câmeras..."
            aria-label="Palavra-chave"
            aria-controls="site-search-results"
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className="site-search-close" onClick={close} aria-label="Fechar busca">
            <X size={18} />
          </button>
        </div>

        <div className="site-search-body">
          {!hasQuery && (
            <div className="site-search-suggestions">
              <span className="site-search-label">Sugestões</span>
              <div className="site-search-chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="site-search-chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasQuery && results.length > 0 && (
            <ul className="site-search-results" id="site-search-results" role="listbox">
              {results.map((item, idx) => (
                <li key={`${item.title}-${idx}`} role="option" aria-selected={idx === active}>
                  <button
                    type="button"
                    className={`site-search-result ${idx === active ? 'active' : ''}`}
                    onClick={() => goTo(item)}
                    onMouseEnter={() => setActive(idx)}
                  >
                    <span className="site-search-result-text">
                      <span className="site-search-result-page">{item.page}</span>
                      <span className="site-search-result-title">{item.title}</span>
                      <span className="site-search-result-excerpt">{item.excerpt}</span>
                    </span>
                    <ArrowRight size={18} className="site-search-result-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {hasQuery && results.length === 0 && (
            <div className="site-search-empty">
              <p>
                Nenhum resultado para <strong>“{query.trim()}”</strong>.
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="site-search-whatsapp" onClick={close}>
                <MessageCircle size={16} /> Pergunte para a nossa equipe
              </a>
            </div>
          )}
        </div>

        <div className="site-search-footer" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> navegar</span>
          <span><kbd>Enter</kbd> abrir</span>
          <span><kbd>Esc</kbd> fechar</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        className="search-toggle-btn"
        onClick={openSearch}
        aria-label="Buscar no site"
        title="Buscar no site (Ctrl + K)"
      >
        <Search size={18} />
      </button>
      {panel && createPortal(panel, document.body)}
    </>
  );
};

export default SiteSearch;
