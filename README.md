# 🔗 URL Encoder / Decoder

Ferramenta online gratuita para codificar e decodificar URLs de forma rápida, segura e diretamente no navegador.

👉 Acesse: https://www.devcodeweb.online/tools/url-encoder

---

## 📌 Sobre o Projeto

O **URL Encoder / Decoder** é uma ferramenta simples e eficiente que permite transformar textos e URLs em um formato seguro para transmissão na web (percent-encoding), além de reverter esse processo.

Esse tipo de codificação é essencial porque URLs só suportam um conjunto limitado de caracteres — qualquer caractere especial precisa ser convertido para evitar erros em requisições, APIs ou navegação.

---

## ⚙️ Funcionalidades

- 🔐 Codificação de URLs (Encode)
- 🔓 Decodificação de URLs (Decode)
- 📊 Suporte a caracteres especiais e Unicode
- ⚡ Processamento instantâneo no navegador
- 🔒 Privacidade total (nenhum dado enviado ao servidor)

---

## 🚀 Como Usar

1. Acesse a ferramenta  
2. Insira o texto ou URL no campo de entrada  
3. Escolha:
   - **Encode** → para converter em formato seguro (%XX)
   - **Decode** → para retornar ao formato original  
4. Copie o resultado gerado

---

## 💡 Exemplos

### Encoding
```
Input:  https://example.com/search?q=hello world
Output: https://example.com/search?q=hello%20world
```

### Decoding
```
Input:  hello%20world
Output: hello world
```

---

## 🧠 Casos de Uso

- Construção de URLs com parâmetros (query strings)
- Integração com APIs REST
- Envio de dados via formulários
- Debug de URLs codificadas
- Manipulação de caracteres especiais em links

---

## 🧩 Tipos de Codificação

- **Component Encoding**: para parâmetros individuais (`encodeURIComponent`)
- **Full URL Encoding**: para URLs completas (`encodeURI`)

---

## 🔒 Privacidade

Toda a codificação e decodificação ocorre localmente no navegador. Nenhuma informação é enviada para servidores externos.

---

## 🛠️ Stack

- React
- TypeScript
- Vite

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo LICENSE para detalhes.