export type TituloProps = {
  name: string;
};

export function Titulo({ name }: TituloProps) {
  return <h1 className="text-2xl font-bold text-slate-900">{name}</h1>;
}
