// Pure status rules. Precedence: suspicious > failed > pending > verified/unverified.
export function decide({ fields, record, receiver, flags = [], confidence = 0 }) {
  const reasons = [...flags];
  const readable = fields.reference && fields.amountMinor != null && fields.minute && confidence >= 70;
  if (record && readable) {
    if (Number(record.amount_minor) !== fields.amountMinor) reasons.push('amount_conflict');
    if (record.txn_minute !== fields.minute) reasons.push('time_conflict');
    if (record.receiver !== receiver) reasons.push('receiver_conflict');
  }
  if (reasons.length) return { status: 'suspicious', reasons };
  if (record && ['failed', 'reversed', 'declined'].includes(record.status)) return { status: 'failed', reasons: ['record_' + record.status] };
  if (!readable) return { status: 'pending', reasons: ['needs_manual_check'] };
  if (!record) return { status: 'unverified', reasons: ['no_trusted_record'] };
  if (record.status !== 'success') return { status: 'pending', reasons: ['record_not_settled'] };
  return { status: 'verified', reasons: ['all_fields_match'] };
}
