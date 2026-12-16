import { Component, type ErrorInfo, type ReactNode } from "react";

/* Si una pantalla falla al dibujarse, muestra un aviso en vez de dejar
   toda la app en blanco. `resetKey` (la ruta) la reinicia al navegar. */
type Props = { children: ReactNode; resetKey?: string };
type State = { error: Error | null };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Error en la pantalla:", error, info.componentStack);
  }

  componentDidUpdate(prev: Props) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div role="alert" style={{ padding: "48px 24px", textAlign: "center", fontFamily: "Poppins, sans-serif" }}>
        <h2 style={{ marginBottom: 8 }}>Algo salió mal en esta pantalla</h2>
        <p style={{ color: "#666", marginBottom: 20 }}>
          Recarga la página. Si vuelve a pasar, avisa al encargado de sistemas.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: "#2e7d32", color: "#fff", cursor: "pointer" }}
        >
          Recargar
        </button>
      </div>
    );
  }
}
