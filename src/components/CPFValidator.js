import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { validateCPF, formatCPF, cleanCPF, generateValidCPF } from '../utils/cpfValidator';

const CPFValidator = () => {
  const [cpf, setCpf] = useState('');
  const [result, setResult] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleInputChange = (text) => {
    // Remove caracteres não numéricos
    const cleanText = cleanCPF(text);
    
    // Limita a 11 dígitos
    if (cleanText.length <= 11) {
      setCpf(cleanText);
      setResult(null);
    }
  };

  const validateCPFHandler = () => {
    if (cpf.length === 0) {
      Alert.alert('Erro', 'Por favor, digite um CPF');
      return;
    }

    setIsValidating(true);
    
    // Simula um pequeno delay para melhor UX
    setTimeout(() => {
      const validation = validateCPF(cpf);
      setResult(validation);
      setIsValidating(false);
    }, 500);
  };

  const clearAll = () => {
    setCpf('');
    setResult(null);
  };

  const generateValidCPFHandler = () => {
    const validCPF = generateValidCPF();
    setCpf(validCPF);
    setResult(null);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>🔍 Validador de CPF</Text>
          <Text style={styles.subtitle}>
            Digite um CPF para validar sua autenticidade usando o algoritmo oficial brasileiro
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>CPF:</Text>
          <TextInput
            style={[
              styles.input,
              result && !result.isValid && styles.inputError,
              result && result.isValid && styles.inputSuccess
            ]}
            value={cpf}
            onChangeText={handleInputChange}
            placeholder="00000000000"
            keyboardType="numeric"
            maxLength={14}
            editable={!isValidating}
          />
          {cpf.length > 0 && (
            <Text style={styles.formattedCPF}>
              {formatCPF(cpf)}
            </Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.button,
              styles.validateButton,
              isValidating && styles.buttonDisabled
            ]}
            onPress={validateCPFHandler}
            disabled={isValidating}
          >
            {isValidating ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>✅ Validar CPF</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.generateButton]}
            onPress={generateValidCPFHandler}
          >
            <Text style={styles.buttonText}>🎲 Gerar CPF Válido</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={clearAll}
          >
            <Text style={styles.buttonText}>🗑️ Limpar</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={[
            styles.resultContainer,
            result.isValid ? styles.resultSuccess : styles.resultError
          ]}>
            <Text style={[
              styles.resultText,
              result.isValid ? styles.resultTextSuccess : styles.resultTextError
            ]}>
              {result.isValid ? '✅' : '❌'} {result.message}
            </Text>
            <Text style={styles.formattedResult}>
              CPF: {formatCPF(cpf)}
            </Text>
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>📋 Como funciona:</Text>
          <Text style={styles.infoText}>
            • Digite um CPF com 11 dígitos{'\n'}
            • O algoritmo verifica os dígitos verificadores{'\n'}
            • CPFs com sequências iguais são considerados inválidos{'\n'}
            • Use o botão "Gerar CPF Válido" para testar{'\n'}
            • A formatação é aplicada automaticamente
          </Text>
        </View>

        <View style={styles.algorithmContainer}>
          <Text style={styles.algorithmTitle}>🔢 Algoritmo de Validação:</Text>
          <Text style={styles.algorithmText}>
            1. Remove caracteres especiais{'\n'}
            2. Verifica se tem 11 dígitos{'\n'}
            3. Verifica se não é sequência igual{'\n'}
            4. Calcula 1º dígito: soma ponderada × (10→2){'\n'}
            5. Calcula 2º dígito: soma ponderada × (11→2){'\n'}
            6. Compara com os dígitos informados
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    backgroundColor: '#fff',
    textAlign: 'center',
    fontWeight: '500',
  },
  inputError: {
    borderColor: '#e74c3c',
    backgroundColor: '#fdf2f2',
  },
  inputSuccess: {
    borderColor: '#27ae60',
    backgroundColor: '#d5f4e6',
  },
  formattedCPF: {
    textAlign: 'center',
    marginTop: 8,
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 15,
    marginBottom: 25,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  validateButton: {
    backgroundColor: '#3498db',
  },
  generateButton: {
    backgroundColor: '#9b59b6',
  },
  clearButton: {
    backgroundColor: '#95a5a6',
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 25,
    alignItems: 'center',
  },
  resultSuccess: {
    backgroundColor: '#d5f4e6',
    borderWidth: 1,
    borderColor: '#27ae60',
  },
  resultError: {
    backgroundColor: '#fdf2f2',
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  resultText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  resultTextSuccess: {
    color: '#27ae60',
  },
  resultTextError: {
    color: '#e74c3c',
  },
  formattedResult: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ecf0f1',
    marginBottom: 15,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  algorithmContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  algorithmTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  algorithmText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});

export default CPFValidator;
