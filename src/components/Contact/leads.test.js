import { formatPhone, isValidPhone, leadMessage, validateLead, whatsappWithMessage, REVENUE_OPTIONS } from './leads';

const lead = { company: 'Sorveteria Gelato', name: 'Ana Lima', phone: '67999887766', revenue: REVENUE_OPTIONS[1] };

describe('leads', () => {
  it('formats a phone while it is typed', () => {
    expect(formatPhone('6')).toBe('(6');
    expect(formatPhone('6799')).toBe('(67) 99');
    expect(formatPhone('67999887766')).toBe('(67) 99988-7766');
    expect(formatPhone('6733211234')).toBe('(67) 3321-1234');
    expect(formatPhone('(67) 99988-77661234')).toBe('(67) 99988-7766');
  });

  it('accepts landline and mobile numbers with area code only', () => {
    expect(isValidPhone('(67) 3321-1234')).toBe(true);
    expect(isValidPhone('(67) 99988-7766')).toBe(true);
    expect(isValidPhone('99988-7766')).toBe(false);
    expect(isValidPhone('(20) 99988-7766')).toBe(false); // DDD que não existe
    expect(isValidPhone('(67) 89988-7766')).toBe(false); // celular sem o 9
    expect(isValidPhone('(67) 9998-8776')).toBe(false); // fixo começando com 9
    expect(isValidPhone('(67) 99999-9999')).toBe(false); // número repetido
    expect(isValidPhone('(67) 3333-3333')).toBe(false);
    expect(isValidPhone('(11) 2345-6789')).toBe(true);
  });

  it('flags each missing answer', () => {
    expect(validateLead(lead)).toEqual({});
    expect(Object.keys(validateLead({ company: ' ', name: '', phone: '123', revenue: '' }))).toEqual([
      'company',
      'name',
      'phone',
      'revenue',
    ]);
  });

  it('builds the WhatsApp fallback message with every answer', () => {
    const url = whatsappWithMessage('https://wa.me/5500000000000', lead);
    expect(url.startsWith('https://wa.me/5500000000000?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toBe(leadMessage(lead));
    expect(leadMessage(lead)).toContain('Telefone: (67) 99988-7766');
    expect(leadMessage(lead)).toContain(`Faturamento médio: ${REVENUE_OPTIONS[1]}`);
  });
});
