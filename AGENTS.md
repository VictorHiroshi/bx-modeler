# Instruções para agentes — Bˣ modeler

## Estado do projeto

O repositório está no M0. Ele contém somente a fundação, a casca estática e as convenções de unidades. Não antecipe a implementação do M1 sem uma tarefa explícita.

O produto é um modelador geométrico.A interface é importante, mas o núcleo geométrico tem prioridade.

## Comandos

Requisito: Node.js 22.18 ou superior.

```bash
npm ci
npm run dev
npm run check
npx playwright install chromium
npm run test:e2e
```

Antes de concluir uma alteração:

1. Execute `npm run check`.
2. Execute os testes E2E quando houver mudança visível ou de comportamento. Se a tarefa contiver literalmente o comando `ignorar e2e`, não execute os testes E2E e registre essa omissão no relatório final. Esse comando não altera a CI.
3. Informe testes executados, pressupostos e qualquer item não verificado.
4. Nunca reduza regras de TypeScript, lint ou testes para fazer uma verificação passar.
5. Mantenha o código simples. Evite aumentar a complexidade a menos que haja comando explicito ou necessidade justificavel (argumente caso haja necessidade).

## Arquitetura

- `src/domain/`: estado e regras puras; não importar DOM nem Three.js.
- `src/scene/`: geometria, câmera, grade e renderização Three.js; criar somente no M1.
- `src/ui/`: controles DOM e sincronização de eventos; criar quando houver controles reais.
- `src/main.ts`: composição das camadas.
- `tests/unit/`: regras de domínio e cálculos sem WebGL.
- `tests/e2e/`: fluxos reais no navegador.

Manter o núcleo independente permite alterar UI ou adicionar backend sem reescrever as regras geométricas. Não adicionar React, Go, banco de dados ou persistência sem um marco que os exija.

## Unidades e eixos

- Uma unidade da cena = 1 mm.
- Estado editável: inteiros em décimos de milímetro (`16,1 mm` é `161`).
- Conversões devem usar `src/domain/units.ts`.
- `+X`: do objeto em direção à câmera.
- `+Y`: para a direita.
- `+Z`: para cima.
- Grade horizontal: plano XY em `Z = 0`.
- Centro do objeto e alvo da câmera: `(0, 0, 0)`.
- Menu e formatação de saída: uma casa decimal em pt-BR; réguas: inteiros em mm.

## Contrato do M1

### Formas e edição

Exatamente uma forma ativa; nenhuma adição ou composição de formas. A troca de forma descarta as edições anteriores. Não persistir estado entre recarregamentos.

As medidas X/Y/Z são sempre as dimensões externas totais. Escala não uniforme é permitida.

| Forma    | Padrão   | Mínimo | Máximo    |
| -------- | -------- | ------ | --------- |
| Esfera   | 16/16/16 | 2/2/2  | 80/80/80  |
| Cilindro | 5/32/5   | 2/4/2  | 32/120/32 |
| Cubo     | 16/16/16 | 2/2/2  | 80/80/80  |
| Torus    | 4/16/16  | 2/4/4  | 40/80/80  |
| Octaedro | 16/16/16 | 2/2/2  | 80/80/80  |

Valores estão em milímetros. Incremento dos controles: 0,1 mm.

- Forma inicial: Octaedro.
- Cilindro: eixo longitudinal em Y; bases paralelas ao plano XZ.
- Torus: furo no eixo X; anel no plano YZ. No padrão, tubo circular e furo de 8 mm.

### Histórico

- Snapshots imutáveis do estado são suficientes.
- Limite: 20 estados.
- Um arraste de slider produz uma única entrada ao final da interação.
- Uma nova edição após undo elimina a ramificação redo.
- Trocar de forma zera undo e redo.
- Prever botões com estados disabled e atalhos Ctrl+Z / Ctrl+Shift+Z.

### Cena

- Layout desktop: 4/5 para visualização e 1/5 para menu; empilhar em telas estreitas.
- Grade com camadas de 1, 5 e 10 mm, do mais claro ao mais escuro, sem competir com o objeto.
- Réguas numeradas nos eixos, com rótulos em mm inteiros e densidade adaptada ao zoom.
- Rotação orbital ao redor da origem; sem pan.
- Câmera perspectiva e ortográfica com alternância visível; perspectiva é o padrão.
- Posição inicial: partir de `+X`, com 15° de azimute e 15° de elevação, acima do plano XY.

### Enquadramento

Usar a esfera envolvente do objeto, não sua silhueta exata.

- Ocupação inicial: 70% da dimensão limitante do painel.
- Zoom mínimo: 40%; zoom máximo: 95%.
- Considerar largura, altura e campo de visão para garantir que nada seja cortado.
- Edições e redimensionamento da janela preservam o percentual atual de ocupação.
- O enquadramento é automático; não adicionar botão ou controle manual de enquadramento.

## Fluxo de trabalho com agentes

1. Trabalhar a partir de uma issue com critérios de aceite.
2. Usar Plan Mode para mudanças com vários arquivos ou decisões de arquitetura.
3. Fazer alterações pequenas e coesas; não misturar refatoração com funcionalidade.
4. Implementar o cubo ponta a ponta antes das demais formas.
5. Adicionar testes junto com cada regra; não postergar para o final do marco.
6. Revisar o diff antes de commit ou PR.
7. Não criar controles sem comportamento real.
8. Não adicionar servidores MCP, credenciais ou chamadas externas sem necessidade explícita.
9. Não executar `git push`, publicar ou alterar configurações remotas sem autorização do usuário.

## Definição de pronto

Uma tarefa só está pronta quando o comportamento foi exercido, os testes relevantes passaram, o build funciona, a documentação continua correta e as limitações foram relatadas. Compilar ou apenas abrir a página não é suficiente.
