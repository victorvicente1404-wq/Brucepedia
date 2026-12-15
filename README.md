# Brucepédia

Leitor offline de arquivos **ZIM** para dispositivos compatíveis com o firmware Bruce, começando pelo ESP32 CYD 320×240.

> Projeto experimental. O objetivo é ler arquivos ZIM reais, com artigos, links internos, imagens e caracteres UTF-8, sem substituir o firmware Bruce.

## Objetivos

- Continuar usando o Bruce como firmware principal.
- Interface inspirada na Wikipédia: fundo branco, links azuis, texto escuro e divisórias cinza-claro.
- Leitura paginada e econômica em RAM: carregar apenas os dados necessários para a tela/artigo atual.
- Suporte a português (acentos e cedilha) e imagens.
- Busca por títulos e navegação por links internos.
- Distribuição pública e documentação para outros usuários Bruce/CYD.

## Limitação técnica que orienta o projeto

O ESP32 tem memória limitada. Não é razoável presumir que ele consiga descompactar diretamente qualquer bloco de um ZIM grande. A arquitetura será validada antes de escolher a implementação:

1. Investigar a API BJS disponível na versão Bruce alvo (tela, toque, SD e leitura por partes).
2. Fazer um protótipo BJS mínimo, sem alterar o firmware, para validar desenho, toque, leitura do SD e UTF-8.
3. Estudar o formato ZIM e escolher entre leitura nativa em blocos ou preparação offline em um formato auxiliar compacto.
4. Implementar e medir uso de RAM, flash e armazenamento com arquivos de teste pequenos antes de testar uma Wikipedia completa.

Não será anunciado como leitor ZIM completo até abrir um arquivo ZIM real e validar artigos, links, imagens e acentos no hardware.

## Primeiro teste BJS

O arquivo `reader/brucepedia-smoke-test.js` é um teste visual inicial para Bruce 1.17. Copie-o para uma pasta de scripts no cartão SD (por exemplo, `/BruceScripts/`) e execute pelo menu Scripts. Ele testa desenho básico, texto em português e entrada pelo módulo `keyboard`. Ainda não é um leitor ZIM.

## Estrutura planejada

- `reader/` — leitor executado no Bruce (BJS, se as APIs forem suficientes).
- `tools/` — ferramentas opcionais de preparação/inspeção de arquivos ZIM.
- `docs/` — arquitetura, compatibilidade, instalação e testes.
- `examples/` — dados pequenos para testes, nunca dumps de Wikipedia.

## Estado atual

Planejamento e auditoria técnica. Ainda não há leitor funcional nem compatibilidade de hardware confirmada.

## Licença

A licença será definida após a escolha das dependências e a revisão das licenças do código reutilizado.