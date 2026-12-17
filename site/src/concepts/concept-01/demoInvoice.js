// Anonymous version of INV-0431 in the December 17 buyer and supplier portals.
export const invoiceAmounts = {
  amount: 1155600,
  earlyPayment: 776616,
  balance: 346680,
  cost: 32304,
};

export const formatSAR = value => 'SAR ' + value.toLocaleString('en-US');

export const demoInvoice = {
  id: 'INV-0431',
  amount: formatSAR(invoiceAmounts.amount),
  earlyPayment: formatSAR(invoiceAmounts.earlyPayment),
  financed: formatSAR(invoiceAmounts.earlyPayment + invoiceAmounts.cost),
  balance: formatSAR(invoiceAmounts.balance),
  cost: formatSAR(invoiceAmounts.cost),
  dueDate: '13 Feb 2027',
};

const terms = [
  ['Invoice value', demoInvoice.amount],
  ['Balance later', demoInvoice.balance],
  ['Agent cost', demoInvoice.cost],
];

export const invoicePreviews = {
  approval: {
    role: 'Main contractor',
    fields: [['Invoice value', demoInvoice.amount], ['Due', demoInvoice.dueDate]],
    result: 'Approved',
    tone: 'approval',
  },
  request: {
    role: 'Supplier',
    summary: ['You get early', demoInvoice.earlyPayment],
    fields: terms,
    result: 'Requested',
    tone: 'request',
  },
  supplierPaid: {
    role: 'Supplier',
    summary: ['Paid early', demoInvoice.earlyPayment],
    fields: [['Balance later', demoInvoice.balance], ['Original due date', demoInvoice.dueDate]],
    result: 'Paid',
    tone: 'payment',
  },
  payout: {
    role: 'Licensed agent',
    summary: ['Supplier payout', demoInvoice.earlyPayment],
    fields: [['Financed amount', demoInvoice.financed], ['Agent cost', demoInvoice.cost]],
    result: 'Paid',
    tone: 'payment',
  },
  breakdown: {
    title: 'Payment breakdown',
    role: `${demoInvoice.id} · Main contractor`,
    summary: ['Amount payable', demoInvoice.amount],
    fields: [['Payable to', 'Licensed agent'], ['Due', demoInvoice.dueDate]],
    result: 'Assigned',
    tone: 'approval',
  },
  settlement: {
    role: 'Licensed agent · Collections',
    summary: ['Invoice value', demoInvoice.amount],
    fields: [['Collected from', 'Main contractor'], ['Supplier balance', demoInvoice.balance], ['Funder repayment', 'Recorded']],
    result: 'Settled',
    tone: 'payment',
  },
  buyerPayments: {
    title: 'Payments due',
    role: 'Main contractor',
    summary: ['Total due', 'SAR 5,530,100'],
    fields: [['Due in 30 days', 'SAR 1,267,200'], ['Overdue', 'SAR 967,300']],
    result: 'View invoices',
    tone: 'action',
  },
  buyerAudience: {
    role: 'Buyer home',
    title: 'Needs you',
    fields: [['Invoice', 'INV-0451'], ['Supplier', 'Interior supplier'], ['Invoice value', 'SAR 167,250']],
    result: 'Approve',
    tone: 'action',
  },
  supplierAudience: {
    role: 'Supplier home',
    title: 'Available for early payment',
    summary: ['Today', 'SAR 559,355.42'],
    fields: [['Balance later', 'SAR 249,787.50'], ['Available invoices', '2']],
    result: 'Request early payment (2)',
    tone: 'action',
  },
  eligible: {
    id: 'INV-0444',
    role: 'Supplier · Available',
    summary: ['You get early', 'SAR 294,395.45'],
    fields: [['Balance later', 'SAR 131,287.50'], ['Agent cost', 'SAR 11,942.05']],
    result: 'Request',
    tone: 'action',
  },
  agentAudience: {
    id: 'INV-0442',
    role: 'Licensed agent',
    fields: [['Invoice value', 'SAR 1,000,000'], ['Status', 'Unpaid']],
    result: 'Payout to record',
    tone: 'request',
  },

};
