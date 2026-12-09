import { ReactNode } from "react";

export type BotaoProps = {
  children: ReactNode;
  tipo: "submit" | "reset" | "button" | undefined;
};

export type BotaoDeFiltroProps = BotaoProps & {
  ativo: boolean;
  onClick: () => void;
};

export function Botao({ children, tipo }: BotaoProps) {
  return (
    <button
      type={tipo}
      className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      {children}
    </button>
  );
}

export function BotaoDeFiltro({
  onClick,
  children,
  ativo,
  tipo,
}: BotaoDeFiltroProps) {
  return (
    <button
      type={tipo}
      onClick={onClick}
      aria-pressed={ativo}
      className={`rounded-md border px-4 py-2 text-sm font-medium
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
    ${
      ativo
        ? "border-blue-700 bg-blue-700 text-white"
        : "border-slate-300 text-slate-700 hover:bg-slate-100"
    }`}
    >
      {children}
    </button>
  );
}
