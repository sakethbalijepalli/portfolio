/** The algorithm in go-url-shortener/shortener/shorturl_generator.go, ported to the browser. */
const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export type Steps = { hash: string; number: string; encoded: string; code: string };

export async function shorten(url: string, userId: string): Promise<Steps> {
  const digest = new Uint8Array(
    await crypto.subtle.digest('SHA-256', new TextEncoder().encode(url + userId))
  );
  const hash = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  // big.Int.Uint64() in Go keeps the low 64 bits, which are the last eight bytes.
  const number = BigInt('0x' + hash.slice(-16));
  let n = number;
  let encoded = '';
  while (n > 0n) {
    encoded = ALPHABET[Number(n % 58n)] + encoded;
    n /= 58n;
  }
  return { hash, number: number.toString(), encoded, code: encoded.slice(0, 8) };
}
