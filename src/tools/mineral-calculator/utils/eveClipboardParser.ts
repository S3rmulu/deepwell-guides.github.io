import { MATERIALS_CATALOG } from '../data/materialsCatalog';
import { BasketItem, MaterialItem } from '../types';

export interface ParsedEveClipboardResult {
  matched: { item: MaterialItem; quantity: number }[];
  unmatchedLines: string[];
  totalLinesProcessed: number;
}

function normalizeName(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

const NAME_LOOKUP: Map<string, MaterialItem> = (() => {
  const map = new Map<string, MaterialItem>();
  for (const item of MATERIALS_CATALOG) {
    map.set(normalizeName(item.name), item);
    if (item.aliases) {
      for (const alias of item.aliases) {
        map.set(normalizeName(alias), item);
      }
    }
  }
  return map;
})();

/**
 * Parses EVE numeric quantities like "12,500", "12.500", "12 500", "12500", "12,500.00".
 */
function parseQuantity(raw: string): number | null {
  const cleaned = raw.trim().replace(/\u00a0/g, ' ');
  if (!cleaned) return null;

  // Reject volume strings like "1,250.5 m3" or ISK strings
  if (/m3|m³|isk/i.test(cleaned)) return null;

  // Match integers with optional thousands separators (comma, dot, space) or decimal tail
  let numeric = cleaned.replace(/^x\s*/i, '').replace(/\s*x$/i, '').trim();

  // If both comma and dot exist, assume the last one is decimal separator
  if (numeric.includes(',') && numeric.includes('.')) {
    const lastComma = numeric.lastIndexOf(',');
    const lastDot = numeric.lastIndexOf('.');
    if (lastComma > lastDot) {
      numeric = numeric.replace(/\./g, '').replace(',', '.');
    } else {
      numeric = numeric.replace(/,/g, '');
    }
  } else if (/^\d{1,3}([.,\s]\d{3})+$/.test(numeric)) {
    // Pure thousands separators (e.g. "12,500" or "12.500" or "12 500")
    numeric = numeric.replace(/[.,\s]/g, '');
  } else {
    numeric = numeric.replace(/\s/g, '').replace(',', '.');
  }

  const parsed = Number(numeric);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed);
}

/**
 * Parses copy-pasted text from EVE Online Inventory, Mining Hold, Hangar, Contract, or Multibuy.
 *
 * Supported formats:
 * - Tab-separated inventory rows: "Compressed Veldspar\t25,000\tVeldspar\t\t\t25 m3\t1,234,567 ISK"
 * - "Name x 5000" or "Name x5,000"
 * - "5,000 Name" or "5000x Name"
 * - "Name 5000" (space-separated trailing count)
 */
export function parseEveClipboard(rawText: string): ParsedEveClipboardResult {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const accumulated = new Map<number, { item: MaterialItem; quantity: number }>();
  const unmatchedLines: string[] = [];

  for (const line of lines) {
    let matchedItem: MaterialItem | undefined;
    let qty: number | null = null;

    // 1. Tab-separated (native EVE Online Ctrl+C from Inventory / Hangar / Cargo)
    if (line.includes('\t')) {
      const cols = line.split('\t').map((c) => c.trim());
      const firstColItem = NAME_LOOKUP.get(normalizeName(cols[0] ?? ''));
      if (firstColItem) {
        matchedItem = firstColItem;
        // Quantity is usually column 1; if empty (single unstacked item), default to 1
        qty = cols[1] ? parseQuantity(cols[1]) : 1;
        if (qty === null) qty = 1;
      }
    }

    // 2. "Item Name x 5,000" or "Item Name x5000"
    if (!matchedItem) {
      const suffixX = line.match(/^(.+?)\s+[x×]\s*([\d.,\s]+)$/i);
      if (suffixX) {
        const candidate = NAME_LOOKUP.get(normalizeName(suffixX[1]));
        const parsedQty = parseQuantity(suffixX[2]);
        if (candidate && parsedQty !== null) {
          matchedItem = candidate;
          qty = parsedQty;
        }
      }
    }

    // 3. "5,000 x Item Name" or "5000 Item Name"
    if (!matchedItem) {
      const prefixQty = line.match(/^([\d.,]+)\s*(?:[x×]\s*)?(.+)$/i);
      if (prefixQty) {
        const candidate = NAME_LOOKUP.get(normalizeName(prefixQty[2]));
        const parsedQty = parseQuantity(prefixQty[1]);
        if (candidate && parsedQty !== null) {
          matchedItem = candidate;
          qty = parsedQty;
        }
      }
    }

    // 4. "Item Name 5,000" (space-separated trailing number)
    if (!matchedItem) {
      const trailingQty = line.match(/^(.+?)\s+([\d.,]+)$/);
      if (trailingQty) {
        const candidate = NAME_LOOKUP.get(normalizeName(trailingQty[1]));
        const parsedQty = parseQuantity(trailingQty[2]);
        if (candidate && parsedQty !== null) {
          matchedItem = candidate;
          qty = parsedQty;
        }
      }
    }

    // 5. Bare item name without quantity -> quantity 1
    if (!matchedItem) {
      const bare = NAME_LOOKUP.get(normalizeName(line));
      if (bare) {
        matchedItem = bare;
        qty = 1;
      }
    }

    if (matchedItem && qty !== null) {
      const existing = accumulated.get(matchedItem.typeId);
      if (existing) {
        existing.quantity += qty;
      } else {
        accumulated.set(matchedItem.typeId, { item: matchedItem, quantity: qty });
      }
    } else {
      unmatchedLines.push(line);
    }
  }

  return {
    matched: Array.from(accumulated.values()),
    unmatchedLines,
    totalLinesProcessed: lines.length,
  };
}

export function mergeBasketItems(
  current: BasketItem[],
  incoming: { item: MaterialItem; quantity: number }[],
  mode: 'append' | 'replace'
): BasketItem[] {
  const map = new Map<number, number>();
  if (mode === 'append') {
    for (const entry of current) {
      if (entry.quantity > 0) {
        map.set(entry.typeId, (map.get(entry.typeId) ?? 0) + entry.quantity);
      }
    }
  }
  for (const entry of incoming) {
    if (entry.quantity > 0) {
      map.set(entry.item.typeId, (map.get(entry.item.typeId) ?? 0) + entry.quantity);
    }
  }
  return Array.from(map.entries()).map(([typeId, quantity]) => ({ typeId, quantity }));
}
