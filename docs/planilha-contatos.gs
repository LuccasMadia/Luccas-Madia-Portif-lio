/**
 * Recebe o formulário de contato do site e grava uma linha por contato na planilha.
 *
 * Como ligar (uma vez):
 * 1. Crie uma planilha no Google Sheets (ex.: "Contatos do site").
 * 2. Na planilha: Extensões > Apps Script. Apague o que estiver lá e cole este arquivo inteiro. Salve.
 * 3. Implantar > Nova implantação > tipo "App da Web".
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 *    Autorize com a sua conta do Google e copie a URL do app da Web (termina em /exec).
 * 4. Na Vercel: Settings > Environment Variables > VITE_LEADS_URL = a URL copiada. Faça um novo deploy.
 *    Para testar local, crie um arquivo .env.local na raiz com VITE_LEADS_URL=<a URL>.
 *
 * Se mudar este script, faça Implantar > Gerenciar implantações > editar > Nova versão (a URL continua a mesma).
 */

const SHEET_NAME = 'Contatos';
const HEADERS = ['Recebido em', 'Empresa', 'Nome', 'Telefone', 'Faturamento médio', 'Origem'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      clean_(p.empresa),
      clean_(p.nome),
      clean_(p.telefone),
      clean_(p.faturamento),
      clean_(p.origem),
    ]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// corta textos longos e impede que um valor começando com = + - @ vire fórmula na planilha
function clean_(value) {
  const text = String(value || '').trim().slice(0, 200);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
