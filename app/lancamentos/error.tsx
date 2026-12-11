"use client";

export default function ErroLancamentos({ retry }: { retry: () => void }) {
  return (
    <div>
      <p>Não foi possível carregar os lançamentos.</p>
      <button type="button" onClick={retry}>
        Tentar novamente
      </button>
    </div>
  );
}
