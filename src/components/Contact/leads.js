// Formulário de contato: as respostas vão para uma planilha do Google (Apps Script, ver
// docs/planilha-contatos.gs). O endereço vem de VITE_LEADS_URL; sem ele, o envio abre o WhatsApp
// com a mensagem pronta, para o formulário nunca ficar sem destino.

export const LEADS_URL = import.meta.env.VITE_LEADS_URL ?? '';

export const REVENUE_OPTIONS = [
  'Até R$ 10 mil por mês',
  'De R$ 10 mil a R$ 30 mil por mês',
  'De R$ 30 mil a R$ 100 mil por mês',
  'Acima de R$ 100 mil por mês',
  'Prefiro não informar',
];

export const phoneDigits = (value) => value.replace(/\D/g, '').slice(0, 11);

// (67) 99874-6300 enquanto digita; fixo com 10 dígitos vira (67) 3321-1234
export const formatPhone = (value) => {
  const d = phoneDigits(value);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  const area = `(${d.slice(0, 2)}) `;
  const rest = d.slice(2);
  if (rest.length <= 4) return area + rest;
  const split = d.length === 11 ? 5 : 4;
  return `${area}${rest.slice(0, split)}-${rest.slice(split)}`;
};

// DDDs que existem no Brasil (Anatel)
const AREA_CODES = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48,
  49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89,
  91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

// celular: DDD + 9 + 8 dígitos; fixo: DDD + 8 dígitos começando de 2 a 5. Sequências como 99999-9999 não valem.
export const isValidPhone = (value) => {
  const d = phoneDigits(value);
  if (!AREA_CODES.has(Number(d.slice(0, 2)))) return false;
  const number = d.slice(2);
  if (/^(\d)\1+$/.test(number.slice(-8))) return false;
  if (d.length === 11) return number[0] === '9';
  if (d.length === 10) return /^[2-5]/.test(number);
  return false;
};

// devolve { campo: mensagem } só com os campos que precisam de ajuste
export const validateLead = (lead) => {
  const errors = {};
  if (!lead.company.trim()) errors.company = 'Informe o nome da empresa.';
  if (!lead.name.trim()) errors.name = 'Informe seu nome.';
  if (!isValidPhone(lead.phone)) errors.phone = 'Informe um telefone válido com DDD, por exemplo (67) 91234-5678.';
  if (!REVENUE_OPTIONS.includes(lead.revenue)) errors.revenue = 'Escolha uma faixa de faturamento.';
  return errors;
};

export const leadMessage = (lead) =>
  [
    'Olá! Vim pelo site.',
    `Empresa: ${lead.company.trim()}`,
    `Nome: ${lead.name.trim()}`,
    `Telefone: ${formatPhone(lead.phone)}`,
    `Faturamento médio: ${lead.revenue}`,
  ].join('\n');

export const whatsappWithMessage = (whatsappUrl, lead) =>
  `${whatsappUrl}?text=${encodeURIComponent(leadMessage(lead))}`;

// Apps Script não responde com CORS; no-cors envia mesmo assim e só falha se a rede cair
export async function sendLead(lead, url = LEADS_URL) {
  const body = new URLSearchParams({
    empresa: lead.company.trim(),
    nome: lead.name.trim(),
    telefone: formatPhone(lead.phone),
    faturamento: lead.revenue,
    origem: 'site',
  });
  await fetch(url, { method: 'POST', mode: 'no-cors', body });
}
