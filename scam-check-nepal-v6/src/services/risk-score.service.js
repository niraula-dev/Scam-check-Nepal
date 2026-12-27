const W = { reference_reused: 90, same_file: 90, amount_conflict: 85, receiver_conflict: 85, time_conflict: 60, similar_image: 40, editor_metadata: 50 };
// Supporting signal only: it never sets the status.
export const risk = ({ status, reasons }) => status === 'verified' ? 0 :
  Math.min(100, reasons.reduce((s, r) => s + (W[r] || 0), status === 'failed' ? 80 : 30));
