# 01 — Apresentação do Projeto AgroCampo

> Documento de abertura da apresentação. Cobre os tópicos **1 a 4**:
> empresa desenvolvedora, caracterização do cliente, diagnóstico e solução proposta.

---

## 1. Identidade da empresa desenvolvedora

| Item | Descrição |
|---|---|
| **Nome** | Campo Digital — Soluções Web |
| **Slogan** | "Tecnologia simples para o campo produzir mais." |
| **Segmento** | Desenvolvimento de sites e sistemas web leves para o agronegócio |
| **Paleta** | Verde escuro `#1B4332`, verde médio `#2D6A4F`, fundo claro `#F4F6F5` |
| **Logotipo** | Espiga de trigo estilizada dentro de um quadrado verde, representando tecnologia e produção |
| **Valores** | Simplicidade, transparência, proximidade com o produtor e sustentabilidade |

A Campo Digital é uma empresa fictícia de desenvolvimento front-end, especializada em
protótipos e sistemas web acessíveis para pequenos e médios produtores rurais.

---

## 2. Caracterização da AgroCampo

A **AgroCampo Produção Rural** é uma propriedade agrícola familiar de médio porte,
localizada no interior, que cultiva soja, milho, feijão e algodão em três talhões
principais (Norte, Sul e Leste), totalizando cerca de **105 hectares**.

- **Porte:** pequena/média empresa rural
- **Equipe:** produtor, 3 colaboradores fixos e apoio técnico eventual
- **Frota:** 6 equipamentos (2 tratores, 2 colheitadeiras, 2 pulverizadores)
- **Gestão atual:** planilhas avulsas, cadernos e anotações em papel
- **Safra de referência:** 2025/2026

---

## 3. Diagnóstico dos problemas

| Problema | Impacto no negócio |
|---|---|
| Informações espalhadas em planilhas e papel | Dificuldade para consultar dados e retrabalho |
| Estoque controlado "de cabeça" | Falta de insumos em momentos críticos (ex.: ureia) |
| Manutenção de máquinas sem calendário | Revisões vencidas e paradas não planejadas |
| Sem visão de custo por plantação | Impossível saber qual cultura realmente dá lucro |
| Financeiro sem consolidação | Decisões tomadas com base em estimativas |
| Nenhum painel único de indicadores | Gestor não enxerga a situação geral da fazenda |

**Resumo do diagnóstico:** a AgroCampo produz bem, mas **não tem controle gerencial**.
Os dados existem, porém estão dispersos e não geram informação para decisão.

---

## 4. Solução proposta

O **AgroCampo** é um sistema de gestão agrícola leve, acessível pelo navegador,
organizado em cinco módulos integrados por um menu lateral fixo:

1. **Dashboard** — visão geral de custos, receita, lucratividade, produtividade e alertas.
2. **Estoque** — cadastro de insumos, quantidades e avisos de estoque mínimo.
3. **Plantações** — cards dos talhões e histórico de atividades rurais.
4. **Financeiro** — receitas, despesas e saldo vinculados a cada plantação.
5. **Máquinas** — frota, horas trabalhadas e status de manutenção preventiva.

**Benefícios esperados:** centralização da informação, redução de perdas com insumos,
manutenção no prazo, visão de lucratividade por cultura e decisões mais rápidas.

> Esta entrega é um **protótipo navegável em HTML5 + CSS3**, com um **JavaScript básico
> (vanilla)** para interações como feedback de formulários, cadastro de insumos na tabela
> e busca ao vivo. É pensado para validar a identidade visual e a experiência de uso antes
> do desenvolvimento da versão com banco de dados.
