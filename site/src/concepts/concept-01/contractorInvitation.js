const subject = 'Invitation to Siola’s early payment programme';
const body = 'Could you join Siola’s Contractor Early Payment Programme so we can request early payment on approved invoices?\n\nReview the programme and request a demo at https://siola.co/cepp';

export const contractorInvitation = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
