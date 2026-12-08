# 03 — Plano de Implantação

> Documento de encerramento. Cobre os tópicos **7 a 10**:
> etapas de desenvolvimento, versionamento, uso no dia a dia e manutenção/suporte.

---

## 7. Etapas de desenvolvimento

| Etapa | Atividades | Entregável |
|---|---|---|
| 1. Levantamento | Entrevistas com o produtor, visitas à fazenda, mapeamento dos processos | Documento de requisitos |
| 2. Prototipação | Criação das 5 telas em HTML5 + CSS3, definição da identidade visual | Protótipo navegável |
| 3. Validação | Apresentação ao cliente, ajustes de layout e conteúdo | Protótipo aprovado |
| 4. Modelagem | Definição do banco relacional e regras de negócio | Diagrama ER + script SQL |
| 5. Desenvolvimento | Back-end (API), integração com banco e tela de login | Sistema funcional |
| 6. Testes | Testes de cadastro, cálculo de saldo, alertas e responsividade | Relatório de testes |
| 7. Implantação | Publicação em nuvem, domínio, HTTPS e backup inicial | Sistema no ar |
| 8. Treinamento | Capacitação da equipe e manual de uso | Equipe treinada |

**Cronograma sugerido:** 8 a 10 semanas, com entregas parciais a cada etapa.
O protótipo atual corresponde à **Etapa 2** concluída.

---

## 8. Versionamento com Git

Estratégia simples de branches:

```
main     → versão estável (o que o cliente usa)
develop  → integração das novidades
feature/* → cada nova funcionalidade (ex.: feature/estoque)
hotfix/* → correções urgentes
```

Boas práticas adotadas:

- Repositório remoto no **GitHub** (privado para o cliente).
- Commits curtos e descritivos, ex.: `feat: cria tela de estoque`.
- Cada alteração entra via **Pull Request** com revisão antes de ir para `main`.
- Tags de versão no formato **SemVer** (ex.: `v1.0.0`).
- Arquivo `README.md` com instruções para abrir o protótipo e rodar o sistema.

---

## 9. Utilização no dia a dia

Rotina sugerida para a equipe da AgroCampo:

| Frequência | Quem | Ação no sistema |
|---|---|---|
| Diária | Operador | Registrar atividades no campo (adubação, pulverização, colheita) |
| Diária | Operador | Dar baixa em insumos utilizados no estoque |
| Semanal | Gestor | Conferir o Dashboard e tratar os alertas críticos |
| Semanal | Gestor | Registrar receitas e despesas no Financeiro |
| Mensal | Gestor | Revisar custo por plantação e lucratividade |
| Sob demanda | Mecânico | Registrar manutenções e horas das máquinas |

**Como acessar:** abrir o navegador (Chrome, Edge ou Firefox), acessar o endereço do
sistema e navegar pelo menu lateral. No protótipo, basta dar **duplo clique em
`index.html`** — não é necessário instalar nada.

---

## 10. Manutenção e suporte

| Tipo | Descrição | Prazo sugerido |
|---|---|---|
| **Corretiva** | Correção de erros e falhas de funcionamento | Até 48 h úteis |
| **Preventiva** | Atualizações de segurança e revisão do ambiente | Mensal |
| **Evolutiva** | Novas funcionalidades solicitadas pelo cliente | Por demanda / sprint |
| **Backup** | Cópia automática do banco de dados | Diário (retenção de 30 dias) |
| **Suporte** | Atendimento por WhatsApp/e-mail em horário comercial | Seg. a sex., 8h–18h |

**Garantias e cuidados:**

- Monitoramento de disponibilidade e de erros da aplicação.
- Ambientes separados de **teste** e **produção**.
- Documentação atualizada a cada versão entregue.
- Plano de continuidade: restauração de backup em caso de falha.

> **Encerramento:** o protótipo AgroCampo valida a solução e prepara o caminho para a
> versão completa, com banco de dados, login e relatórios — mantendo o compromisso de
> simplicidade e leveza no uso diário pelo produtor rural.
