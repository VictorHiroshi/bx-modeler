# Bˣ modeler

Modelador geométrico.

## Requisitos

- Node.js 22.18 ou superior
- npm 10 ou superior

## Executar localmente

```bash
npm ci
npm run dev
```

O Vite exibirá o endereço local da aplicação.

## Verificações

```bash
# Formatação, lint, TypeScript, testes unitários e build
npm run check

# Preparação dos testes de navegador, necessária uma vez por ambiente
npx playwright install chromium

# Testes E2E
npm run test:e2e
```

## Scripts

| Comando             | Finalidade                         |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento        |
| `npm run build`     | Build de produção em `dist/`       |
| `npm run preview`   | Servidor local do build            |
| `npm run typecheck` | Verificação estática do TypeScript |
| `npm test`          | Testes unitários                   |
| `npm run test:e2e`  | Testes de navegador                |
| `npm run lint`      | Análise estática com ESLint        |
| `npm run format`    | Formatação dos arquivos            |
| `npm run check`     | Verificação completa, exceto E2E   |



## Convenções do projeto

- Uma unidade da cena equivale a 1 mm.
- Medidas editáveis são armazenadas no domínio como inteiros em décimos de milímetro.
- Eixos: `+X` em direção à câmera, `+Y` para a direita e `+Z` para cima.
- O objeto e o alvo da câmera permanecem centrados em `(0, 0, 0)`.
- Não há persistência de edições.
