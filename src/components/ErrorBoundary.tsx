import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Une erreur inattendue est survenue.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[var(--surface-2)] text-[var(--light)] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] shadow-lg shadow-[#673DE6]/10 p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Sanctuaire FAWABO · Interruption
            </p>
            <h1 className="text-2xl font-bold text-[var(--light)]">
              Une erreur technique s’est produite
            </h1>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              L’opération n’a pas pu aboutir. Vous pouvez recharger la page ou vérifier votre connexion.
            </p>
            <p className="text-xs font-mono text-[var(--muted)] bg-[var(--surface-2)] border border-[var(--hairline)] rounded-xl p-3 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Recharger le site
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
