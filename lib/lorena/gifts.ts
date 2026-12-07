/**
 * Lorena — lista de presentes (convitelorena.vercel.app/lista-de-presentes).
 *
 * Edite aqui. Regras:
 *  - `id` identifica o item no banco: depois de publicado, NÃO mude o id
 *    (nome, nota e quantidade podem mudar). Ids: letras minúsculas, números e hífen.
 *  - `total` = quantas unidades precisamos (sem `total` = 1).
 *    Cada "Comprei" desconta da coluna "Faltam"; o item só é riscado quando chega a 0.
 *  - `unit` = [singular, plural], usado em "Quantos pacotes você comprou?".
 *  - `examples` = produtos que aparecem no botão "ver exemplos" (com links).
 */
export type ExampleLink = { label: string; url: string };
export type Example = { name: string; note?: string; links: readonly ExampleLink[] };
export type Gift = {
  id: string;
  name: string;
  note?: string;
  total?: number;
  unit?: readonly [string, string];
  /** texto no topo da popup de exemplos */
  examplesNote?: string;
  examples?: readonly Example[];
};
/** `tab` = nome curto na barra de categorias (opcional; senão usa `title`) */
export type GiftGroup = { id: string; title: string; tab?: string; note?: string; items: readonly Gift[] };

const PACOTE = ["pacote", "pacotes"] as const;

/**
 * Links de produto de farmácia podem sair do ar quando a loja troca o cadastro:
 * se um quebrar, troque a URL ou use uma busca do Google (google()).
 */
const google = (q: string): ExampleLink => ({ label: "Google", url: `https://www.google.com/search?q=${encodeURIComponent(q)}` });

const pampers = (size: string): Example[] => [
  { name: `Pampers Premium Care · ${size}`, note: "Pacote Jumbo", links: [google(`Pampers Premium Care Jumbo ${size}`)] },
];

export const giftList: { examples: boolean; groups: readonly GiftGroup[] } = {
  /** true mostra o aviso "Itens de exemplo" na página */
  examples: false,

  groups: [
    {
      id: "fraldas",
      title: "Fraldas",
      // P quase todo o período · M o período inteiro (~2–6 meses) · G o começo
      items: [
        { id: "fralda-p", name: "Fralda tamanho P", total: 7, unit: PACOTE, examples: pampers("P") },
        { id: "fralda-m", name: "Fralda tamanho M", total: 15, unit: PACOTE, examples: pampers("M") },
        { id: "fralda-g", name: "Fralda tamanho G", total: 10, unit: PACOTE, examples: pampers("G") },
      ],
    },
  ],
};

export const allGifts: readonly Gift[] = giftList.groups.flatMap((g) => g.items);

/** Meta of `id` (1 for regular items), or null if it isn't on the list. */
export function giftMax(id: string): number | null {
  const g = allGifts.find((i) => i.id === id);
  return g ? (g.total ?? 1) : null;
}
