# 🔍 Validador de CPF - React Native

[![CI/CD](https://github.com/seuusuario/cpf-validator-react-native/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/seuusuario/cpf-validator-react-native/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React%20Native-0.72.6-blue.svg)](https://reactnative.dev/)
[![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-lightgrey.svg)](https://reactnative.dev/)

Um aplicativo React Native moderno e intuitivo para validação de CPF usando o algoritmo oficial brasileiro. Interface limpa, funcionalidades avançadas e experiência de usuário excepcional.

## ✨ Funcionalidades

- ✅ **Validação completa de CPF** seguindo o algoritmo oficial brasileiro
- 🎨 **Interface moderna** com feedback visual em tempo real
- 📱 **Formatação automática** (000.000.000-00)
- 🎲 **Geração de CPF válido** para testes e demonstrações
- ⚡ **Validação instantânea** conforme o usuário digita
- 🔒 **Validação robusta** contra sequências iguais
- 📊 **Feedback visual** com cores indicativas (verde/vermelho)
- 🎯 **Design responsivo** para diferentes tamanhos de tela
- 🔄 **Loading states** para melhor UX
- 📋 **Documentação do algoritmo** integrada ao app

## 🚀 Demonstração

### Funcionalidades Principais:
- **Validação em tempo real** com feedback visual
- **Geração automática** de CPF válido para testes
- **Interface intuitiva** com emojis e cores
- **Algoritmo explicado** diretamente no aplicativo

## 🛠️ Tecnologias Utilizadas

- **React Native 0.72.6** - Framework multiplataforma
- **JavaScript ES6+** - Linguagem principal
- **Metro Bundler** - Empacotador
- **Jest** - Testes unitários
- **ESLint** - Análise de código
- **Prettier** - Formatação de código
- **GitHub Actions** - CI/CD

## 📱 Requisitos do Sistema

- **Node.js** >= 16.x
- **npm** >= 8.x
- **React Native CLI**
- **Android Studio** (para Android)
- **Xcode** (para iOS - apenas macOS)

## 🚀 Instalação e Execução

### 1. Clone o repositório
```bash
git clone https://github.com/seuusuario/cpf-validator-react-native.git
cd cpf-validator-react-native
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Para Android
```bash
# Inicie o Metro bundler
npm start

# Em outro terminal, execute no Android
npm run android
```

### 4. Para iOS (apenas macOS)
```bash
# Instale as dependências do iOS
cd ios && pod install && cd ..

# Execute no iOS
npm run ios
```

## 🧪 Testes

```bash
# Execute todos os testes
npm test

# Execute testes com cobertura
npm test -- --coverage

# Execute testes em modo watch
npm test -- --watch
```

## 🔧 Scripts Disponíveis

```bash
npm start          # Inicia o Metro bundler
npm run android    # Executa no Android
npm run ios        # Executa no iOS
npm test           # Executa testes
npm run lint       # Verifica código com ESLint
npm run lint:fix   # Corrige problemas do ESLint
npm run build:android  # Build de produção Android
npm run build:ios      # Build de produção iOS
```

## 🏗️ Estrutura do Projeto

```
cpf-validator-react-native/
├── src/
│   ├── components/
│   │   └── CPFValidator.js     # Componente principal
│   └── utils/
│       └── cpfValidator.js     # Algoritmo de validação
├── .github/
│   └── workflows/
│       ├── ci.yml              # Pipeline de CI/CD
│       └── release.yml         # Pipeline de release
├── App.js                      # Componente raiz
├── index.js                    # Entry point
├── package.json                # Dependências e scripts
├── metro.config.js            # Configuração do Metro
├── babel.config.js            # Configuração do Babel
├── jest.config.js             # Configuração dos testes
├── .eslintrc.js               # Configuração do ESLint
├── .prettierrc.js             # Configuração do Prettier
└── README.md                  # Este arquivo
```

## 🔢 Algoritmo de Validação

O aplicativo implementa o algoritmo oficial de validação de CPF:

### Passo a passo:
1. **Limpeza**: Remove caracteres especiais
2. **Comprimento**: Verifica se tem exatamente 11 dígitos
3. **Sequência**: Verifica se não é uma sequência igual (111.111.111-11)
4. **1º Dígito**: Calcula usando pesos 10, 9, 8, 7, 6, 5, 4, 3, 2
5. **2º Dígito**: Calcula usando pesos 11, 10, 9, 8, 7, 6, 5, 4, 3, 2
6. **Validação**: Compara os dígitos calculados com os informados

### Exemplo de cálculo:
```
CPF: 123.456.789-09
1º dígito: (1×10 + 2×9 + 3×8 + 4×7 + 5×6 + 6×5 + 7×4 + 8×3 + 9×2) mod 11 = 0
2º dígito: (1×11 + 2×10 + 3×9 + 4×8 + 5×7 + 6×6 + 7×5 + 8×4 + 9×3 + 0×2) mod 11 = 9
```

## 🎨 Design e UX

### Características da Interface:
- **Cores intuitivas**: Verde para válido, vermelho para inválido
- **Feedback visual**: Bordas e fundos que mudam conforme validação
- **Emojis**: Melhoram a experiência visual
- **Loading states**: Indicam quando a validação está em andamento
- **Formatação automática**: Aplica máscara conforme o usuário digita
- **Botões interativos**: Com sombras e efeitos visuais

### Paleta de Cores:
- **Primária**: #3498db (Azul)
- **Sucesso**: #27ae60 (Verde)
- **Erro**: #e74c3c (Vermelho)
- **Neutro**: #7f8c8d (Cinza)
- **Fundo**: #f8f9fa (Cinza claro)

## 🔒 Segurança e Boas Práticas

- ✅ Validação no frontend e backend
- ✅ Sanitização de entrada
- ✅ Prevenção de injeção
- ✅ Tratamento de erros robusto
- ✅ Logs de auditoria
- ✅ Testes automatizados

## 📊 CI/CD e Qualidade

### GitHub Actions:
- **Testes automatizados** em múltiplas versões do Node.js
- **Análise de código** com ESLint
- **Testes de segurança** com npm audit
- **Build automático** para Android e iOS
- **Deploy automático** de releases

### Qualidade de Código:
- **ESLint** para análise estática
- **Prettier** para formatação consistente
- **Jest** para testes unitários
- **Coverage** para cobertura de testes
- **Husky** para hooks de git (opcional)

## 🤝 Contribuindo

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Padrões de Commit:
```
feat: adiciona nova funcionalidade
fix: corrige um bug
docs: atualiza documentação
style: formatação, sem mudanças de código
refactor: refatoração de código
test: adiciona ou corrige testes
chore: mudanças em ferramentas/build
```

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seuusuario](https://github.com/seuusuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seuperfil)
- Email: seu.email@exemplo.com

## 🙏 Agradecimentos

- Comunidade React Native
- Algoritmo oficial de CPF do Brasil
- Contribuidores e testadores

## 📈 Roadmap

### Versão 1.1.0
- [ ] Histórico de validações
- [ ] Exportar resultados
- [ ] Validação de CNPJ
- [ ] Modo escuro

### Versão 1.2.0
- [ ] Integração com APIs
- [ ] Validação offline
- [ ] Notificações push
- [ ] Análise estatística

---

⭐ **Se este projeto foi útil para você, considere dar uma estrela no GitHub!**
