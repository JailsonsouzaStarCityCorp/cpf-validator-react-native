/**
 * Remove caracteres não numéricos do CPF
 * @param {string} cpf - CPF com ou sem formatação
 * @returns {string} CPF apenas com números
 */
export const cleanCPF = (cpf) => {
  return cpf.replace(/[^\d]/g, '');
};

/**
 * Verifica se o CPF tem 11 dígitos
 * @param {string} cpf - CPF limpo (apenas números)
 * @returns {boolean} true se tem 11 dígitos
 */
export const hasValidLength = (cpf) => {
  return cpf.length === 11;
};

/**
 * Verifica se o CPF não é uma sequência de números iguais
 * @param {string} cpf - CPF limpo (apenas números)
 * @returns {boolean} true se não é sequência
 */
export const isNotSequential = (cpf) => {
  return !/(\d)\1{10}/.test(cpf);
};

/**
 * Calcula o dígito verificador do CPF
 * @param {string} cpf - CPF limpo (apenas números)
 * @param {number} position - Posição do dígito (1 ou 2)
 * @returns {number} Dígito verificador calculado
 */
export const calculateDigit = (cpf, position) => {
  let sum = 0;
  const weights = position === 1 ? [10, 9, 8, 7, 6, 5, 4, 3, 2] : [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  
  for (let i = 0; i < weights.length; i++) {
    sum += parseInt(cpf[i]) * weights[i];
  }
  
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
};

/**
 * Valida o CPF completo
 * @param {string} cpf - CPF com ou sem formatação
 * @returns {Object} Objeto com isValid e message
 */
export const validateCPF = (cpf) => {
  const cleanCpf = cleanCPF(cpf);
  
  if (!hasValidLength(cleanCpf)) {
    return { isValid: false, message: 'CPF deve ter 11 dígitos' };
  }
  
  if (!isNotSequential(cleanCpf)) {
    return { isValid: false, message: 'CPF não pode ser uma sequência de números iguais' };
  }
  
  const digit1 = calculateDigit(cleanCpf, 1);
  const digit2 = calculateDigit(cleanCpf, 2);
  
  if (parseInt(cleanCpf[9]) !== digit1 || parseInt(cleanCpf[10]) !== digit2) {
    return { isValid: false, message: 'CPF inválido' };
  }
  
  return { isValid: true, message: 'CPF válido' };
};

/**
 * Formata o CPF com pontos e traço
 * @param {string} cpf - CPF com ou sem formatação
 * @returns {string} CPF formatado (000.000.000-00)
 */
export const formatCPF = (cpf) => {
  const cleanCpf = cleanCPF(cpf);
  return cleanCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

/**
 * Gera um CPF válido aleatório
 * @returns {string} CPF válido gerado
 */
export const generateValidCPF = () => {
  // Gera os primeiros 9 dígitos aleatoriamente
  const randomNumbers = Math.floor(Math.random() * 900000000) + 100000000;
  const cpfString = randomNumbers.toString();
  
  // Calcula o primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpfString[i]) * (10 - i);
  }
  let digit1 = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  
  // Calcula o segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpfString[i]) * (11 - i);
  }
  sum += digit1 * 2;
  let digit2 = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  
  return cpfString + digit1 + digit2;
};
