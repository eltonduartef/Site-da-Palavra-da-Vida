// Dados confirmados pelo perfil @palavradavida.mpdv enviado pela igreja.
export const CHURCH = {
  name: "Palavra da Vida",
  fullName: "Ministério Palavra da Vida",
  denomination: "Ministério cristão",
  tagline: "Firmados na Palavra. Movidos pela fé.",
  address: "Rua Paranaíba, 419",
  district: "Operário",
  city: "Rio das Ostras — RJ",
  cityName: "Rio das Ostras",
  state: "RJ",
  cep: "",
  mapsQuery: "Ministério Palavra da Vida, Rua Paranaíba, 419, Operário, Rio das Ostras, RJ",
  instagram: "https://www.instagram.com/palavradavida.mpdv/",
  instagramHandle: "@palavradavida.mpdv",
  reels: "https://www.instagram.com/palavradavida.mpdv/reels/",
  // Preencha apenas com dados confirmados desta igreja.
  // Enquanto estiverem vazios, esses contatos NÃO aparecem no site.
  phone: "",
  phoneRaw: "",
  cnpj: "",
  cnpjRaw: "",
  email: "",
  youtube: "",
};

export const hasPhone = Boolean(CHURCH.phoneRaw.trim());
export const hasEmail = Boolean(CHURCH.email.trim());
export const hasYoutube = Boolean(CHURCH.youtube.trim());

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CHURCH.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export type WeeklyService = {
  day: number;
  label: string;
  time: string;
  title: string;
  desc: string;
};

// Horários só serão exibidos quando cadastrados pela equipe no painel.
export const SERVICES: WeeklyService[] = [];

export const VERSES = [
  { text: "Porque vivemos por fé, e não pelo que vemos.", ref: "2 Coríntios 5:7" },
  { text: "Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.", ref: "Salmos 119:105" },
  { text: "Pois onde se reunirem dois ou três em meu nome, ali eu estou no meio deles.", ref: "Mateus 18:20" },
];

// BR Code estático: só gera um código quando uma chave confirmada é fornecida.
function field(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}
function crc16(value: string): string {
  let crc = 0xffff;
  for (let i = 0; i < value.length; i++) {
    crc ^= value.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = ((crc << 1) ^ ((crc & 0x8000) ? 0x1021 : 0)) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
export function buildPixPayload(key: string, receiver: string, amount?: number): string {
  if (!key.trim() || key.length > 77) throw new Error("Chave PIX não configurada.");
  const normalize = (s: string, max: number) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9 ]/g, "").toUpperCase().slice(0, max);
  const value = field("00", "01") + field("01", "11") +
    field("26", field("00", "br.gov.bcb.pix") + field("01", key.trim())) +
    field("52", "0000") + field("53", "986") +
    (amount && amount > 0 ? field("54", amount.toFixed(2)) : "") +
    field("58", "BR") + field("59", normalize(receiver, 25)) +
    field("60", "RIO DAS OSTRAS") + field("62", field("05", "***")) + "6304";
  return value + crc16(value);
}

export function formatDateLong(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${iso}T12:00:00-03:00`));
}
export function formatDateShort(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(new Date(`${iso}T12:00:00-03:00`));
}
