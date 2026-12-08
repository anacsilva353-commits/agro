# 02 — Tecnologia e Modelagem

> Documento técnico. Cobre os tópicos **5 e 6**:
> tecnologias utilizadas e arquitetura/modelagem de dados.

---

## 5. Tecnologias utilizadas

### Protótipo entregue (front-end estático)

| Tecnologia | Uso no projeto |
|---|---|
| **HTML5 semântico** | Estrutura das 5 páginas, formulários nativos, tabelas e links de navegação |
| **CSS3 puro** | Layout com Flexbox e Grid, variáveis de cor, cards, tabelas, badges e gráficos de barra |
| **Menu lateral fixo** | Sidebar compartilhada, com destaque da página ativa via classe `.ativo` |
| **JavaScript básico** | Arquivo `script.js` (vanilla) com feedback de formulários, cadastro dinâmico de insumos, busca nas tabelas e contagem de alertas |

**Por que um protótipo estático?** Ele abre com duplo clique no `index.html`, não exige
instalação, servidor ou Node/npm, e permite validar rapidamente o visual e a navegação
com o cliente antes de investir no back-end.

### Proposta para a versão de produção

| Camada | Tecnologia sugerida |
|---|---|
| Front-end | HTML5, CSS3 e JavaScript/TypeScript (opcional: React ou Vue) |
| Back-end | Node.js + Express **ou** PHP + Laravel |
| Banco de dados | **PostgreSQL** (relacional), alternativa MySQL |
| Autenticação | Login com usuário, senha e perfis (gestor / operador) |
| Hospedagem | Servidor em nuvem com HTTPS e domínio próprio |
| Relatórios | Exportação em PDF/CSV a partir das consultas SQL |

---

## 6. Arquitetura e modelagem de dados

### Arquitetura proposta (cliente-servidor)

```
Navegador (HTML/CSS/JS)
        │  HTTPS
        ▼
API / Aplicação Web (Node.js ou Laravel)
        │
        ▼
Banco de Dados Relacional (PostgreSQL)
```

O front-end consome a API, que valida as regras de negócio e persiste os dados no banco.
No protótipo, os formulários já têm **interação local com JavaScript** (feedback e
inserção de linhas na tabela), mas ainda **não enviam dados a um servidor** — servindo
de base para os futuros endpoints.

### Diagrama Entidade-Relacionamento (Mermaid.js)

```mermaid
erDiagram
    TALHAO ||--o{ PLANTACAO : possui
    PLANTACAO ||--o{ ATIVIDADE : registra
    PLANTACAO ||--o{ MOVIMENTACAO_FINANCEIRA : gera
    INSUMO ||--o{ MOVIMENTACAO_ESTOQUE : movimenta
    MAQUINA ||--o{ MANUTENCAO : recebe

    TALHAO {
        int id PK
        string nome
        float area_ha
        string status
    }

    PLANTACAO {
        int id PK
        int talhao_id FK
        string cultura
        date data_plantio
        float produtividade_sc_ha
    }

    ATIVIDADE {
        int id PK
        int plantacao_id FK
        date data
        string tipo
        string responsavel
        string observacao
    }

    INSUMO {
        int id PK
        string nome
        string categoria
        float quantidade_atual
        float estoque_minimo
        string fornecedor
    }

    MOVIMENTACAO_ESTOQUE {
        int id PK
        int insumo_id FK
        date data
        string tipo
        float quantidade
    }

    MOVIMENTACAO_FINANCEIRA {
        int id PK
        int plantacao_id FK
        date data
        string descricao
        string tipo
        decimal valor
    }

    MAQUINA {
        int id PK
        string nome
        string tipo
        float horas_trabalhadas
        float proxima_revisao
    }

    MANUTENCAO {
        int id PK
        int maquina_id FK
        date data
        string tipo
        string responsavel
        decimal custo
    }
```

### Regras de negócio principais

- Um **talhão** pode ter várias **plantações** ao longo das safras.
- Cada **plantação** acumula atividades e movimentações financeiras (receita/despesa).
- O **estoque** é atualizado por movimentações de entrada e saída; quando
  `quantidade_atual < estoque_minimo`, o sistema gera um **alerta**.
- Cada **máquina** possui histórico de manutenções; revisões vencidas geram **alerta**.
- O **Dashboard** é calculado a partir das tabelas financeiras e de produtividade.
