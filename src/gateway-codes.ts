const KNOWN_GATEWAY_CODES: Record<string, string> = {
  IGFS_000: "Transazione autorizzata",
  IGFS_002: "Carta scaduta",
  IGFS_003: "Carta errata",
  IGFS_008: "Autorizzazione negata",
  IGFS_010: "Merchant non abilitato",
  IGFS_029: "Data scadenza errata",
  IGFS_030: "Fondi insufficienti",
  IGFS_032: "Importo non valido",
  IGFS_04000: "URL expired",
  IGFS_086: "Malfunzionamento sistema",
  IGFS_911: "Time out",
  IGFS_913: "Transazione duplicata"
};

export function getGatewayCodeDescription(code?: string): string | undefined {
  if (!code) {
    return undefined;
  }

  return KNOWN_GATEWAY_CODES[code] ?? "Unknown gateway code";
}
