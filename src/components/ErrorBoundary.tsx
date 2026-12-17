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
        <div className="min-h-screen bg-[#F7F9FB] text-[#091145] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 shadow-lg shadow-[#091145]/[0.05] p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
              Sanctuaire FAWABO · Interruption
            </p>
            <h1 className="text-2xl font-bold text-[#091145]">
              Une erreur technique s’est produite
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              L’opération n’a pas pu aboutir. Vous pouvez recharger la page ou vérifier votre connexion.
            </p>
            <p className="text-xs font-mono text-slate-600 bg-[#F7F9FB] border border-slate-200 rounded-xl p-3 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-3 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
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
