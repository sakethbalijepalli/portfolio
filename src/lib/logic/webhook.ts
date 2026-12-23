/** The decisions in SpaceBook's WebhookService.processPayload, in the same order. */
export type Booking = { status: 'PENDING' | 'CONFIRMED'; amount: number };
export type Delivery = { signed: boolean; amount: number };

export function deliver(booking: Booking, d: Delivery): { booking: Booking; result: string; ok: boolean } {
  if (!d.signed) return { booking, ok: false, result: 'Signature does not match. Rejected.' };
  if (booking.status === 'CONFIRMED')
    return { booking, ok: true, result: 'Already confirmed. Duplicate skipped.' };
  if (d.amount !== booking.amount)
    return { booking, ok: false, result: 'Amount does not match the booking. Rejected.' };
  return { booking: { ...booking, status: 'CONFIRMED' }, ok: true, result: 'Booking confirmed, notification sent.' };
}
