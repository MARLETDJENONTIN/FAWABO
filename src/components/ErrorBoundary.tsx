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
        <div className="min-h-screen bg-[#ffffff] text-[#141216] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-[#FAF9F7] border border-stone-200 p-8 space-y-5">
            <p className="lbl text-[11px] text-[#8A621E]">
              Sanctuaire FAWABO · Interruption
            </p>
            <h1 className="font-serif text-3xl font-semibold text-[#141216]">
              Une erreur technique s’est produite
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              L’opération n’a pas pu aboutir. Vous pouvez recharger la page ou vérifier votre connexion.
            </p>
            <p className="text-xs font-mono text-stone-600 bg-white border border-stone-200 p-3 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="lbl text-[11px] px-5 py-3 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] transition-colors cursor-pointer"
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
