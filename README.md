<div align="center">

# 🚀 UPSHIFT

**Requalificação profissional com trilhas de aprendizagem, acompanhamento de bem-estar e projeção de carreira.**

Uma plataforma que une estudo, humor e evolução de carreira em um só lugar.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Java](https://img.shields.io/badge/Java-JAX--RS%20(Jersey)-ED8B00?logo=openjdk&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-Database-F80000?logo=oracle&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-Jetty-C71A36?logo=apachemaven&logoColor=white)

---

## 📌 Sobre o projeto

O mercado de trabalho muda rápido, e quem precisa se requalificar costuma enfrentar dois problemas: não saber **qual caminho seguir** e perder o **ritmo e a motivação** no meio da jornada. O **UPSHIFT** propõe uma plataforma de *reskilling* que olha para os dois lados:

- 🎓 **Trilhas de aprendizagem** por área (IA, desenvolvimento, design, dados, sustentabilidade e liderança), com níveis de dificuldade.
- 😊 **Monitoramento de humor, energia e estresse**, cruzado com a produtividade nos estudos.
- 🧭 **Projeção de carreira**, com mapa visual, skills adquiridas, skills faltantes e cursos sugeridos para cobrir cada lacuna.
- 🎮 **Gamificação**, com missões diárias, badges, XP e recompensas.
- 🤖 **Insights da IA** e dicas de saúde mental e bem-estar.

### O que existe nesta entrega

| Parte | O que é | Tecnologias |
|---|---|---|
| 🌐 **Front-end** | Landing page, login/cadastro, catálogo de cursos, detalhe do curso e área do usuário com dashboard | React, Vite, React Router, Recharts, Lucide |
| ☕ **API REST** | CRUD de usuários, trilhas, progresso nas trilhas e check-ins de bem-estar, com acesso ao Oracle via JDBC | Java, Jersey (JAX-RS), Maven, Jetty |
| 🗄️ **Banco de dados** | Script DDL das tabelas, diagrama ER (DER) e diagrama UML | Oracle |

> ℹ️ **Estado atual:** o front-end funciona de forma independente, com dados de exemplo e `localStorage`, e ainda não consome a API.

---

## 🌐 Front-end

### Páginas

| Rota | Página | O que faz |
|---|---|---|
| `/` | Home | Carrossel de apresentação, destaques da plataforma e cursos em destaque |
| `/login` | Login e cadastro | Entrar ou criar conta (os usuários ficam no `localStorage`) |
| `/cursos` | Todos os cursos | Catálogo completo de cursos |
| `/curso/:id` | Detalhe do curso | Informações do curso e opção de adicionar à biblioteca |
| `/dashboard` | Dashboard | Painel completo do aluno (veja abaixo) |
| `/meus-cursos` | Meus cursos | Biblioteca com os cursos do usuário |
| `/alterar-senha` | Alterar senha | Troca de senha do usuário logado |

As rotas `/dashboard`, `/meus-cursos` e `/alterar-senha` compartilham o `UserLayout`, com menu lateral (Dashboard, Meus cursos, Alterar senha e Sair).

### Dashboard

O painel é montado por componentes independentes, cada um cuidando de uma parte da jornada:

| Componente | O que mostra |
|---|---|
| `HeroSection` | Boas-vindas e resumo do aluno |
| `MoodTracking` | Monitoramento de humor e correlação humor × produtividade |
| `RewardsGamification` | Missões personalizadas do dia, badges ligados ao humor e recompensas desbloqueadas |
| `CareerProjection` | Mapa visual da carreira, skills adquiridas e faltantes, cursos sugeridos por lacuna |
| `LearningProgress` | Progresso nas trilhas, tempo de estudo semanal, histórico de consistência, dificuldades detectadas e últimos módulos finalizados |
| `AIInsights` | Insights gerados pela IA |
| `WellbeingCard` | Dicas, ações rápidas e alertas de saúde mental e bem-estar |
| `Benchmarks` | Seu ritmo × ritmo recomendado, semana atual × anteriores e mapa emocional ao longo da trilha |

### Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20.19 ou superior.

```bash
cd front-end
npm install
npm run dev
```

Abra o endereço exibido no terminal (por padrão, `http://localhost:5173`).

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (pasta `dist`) |
| `npm run preview` | Visualiza o build localmente |
| `npm run lint` | Executa o ESLint |

---

## ☕ API REST

API em **Java** com **Jersey (JAX-RS, Jakarta)**, executável com o plugin do **Jetty**. A organização segue um padrão em camadas simples:

```mermaid
flowchart LR
    C["Cliente<br/>Postman • Insomnia"] -- "JSON / HTTP" --> R["Resource<br/>rotas JAX-RS"]
    R --> D["DAO<br/>JDBC + SQL"]
    D --> F["ConnectionFactory"]
    F --> O[("Oracle")]
```

| Pacote (`br.com.fiap`) | Função |
|---|---|
| `resource` | Endpoints REST (um por recurso) |
| `dao` | Acesso ao banco com `PreparedStatement` |
| `model` | Classes de domínio serializadas em JSON |
| `factory` | `ConnectionFactory`, que abre a conexão com o Oracle |

### Endpoints

| Recurso | Rota | Operações |
|---|---|---|
| Usuários | `/usuarios` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Trilhas | `/trilhas` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Progresso nas trilhas | `/progresso` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Check-ins de bem-estar | `/checkins` | `GET /usuario/{idUsuario}`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |

Exemplo de `POST /usuarios`:

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "senha": "minha-senha",
  "objetivoProfissional": "Analista de dados"
}
```

### Como executar

Pré-requisitos: JDK 15 ou superior, Maven e acesso a um banco Oracle.

1. Abra a pasta `java` na IDE.
2. Em `factory/ConnectionFactory.java`, troque `seu_usuario` e `sua_senha` pelas credenciais do seu banco Oracle.
3. Suba a API:

   ```bash
   mvn jetty:run
   ```

4. Teste os endpoints no Postman, Insomnia ou similar, em `http://localhost:8080`.

> ⚠️ **Nunca versione suas credenciais do banco.** Mantenha usuário e senha fora do repositório.

---

## 🗄️ Banco de dados

O script `upshift.sql` cria 4 tabelas no **Oracle**, com chaves primárias e chaves estrangeiras entre elas. Os diagramas estão em `upshift DER.png` e `upshift UML.png`.

### Modelo relacional

```mermaid
erDiagram
    TB_USUARIO ||--o{ TB_CHECKING_BEMESTAR : registra
    TB_USUARIO ||--o{ TB_PROGRESSO_TRILHA : possui
    TB_TRILHA ||--o{ TB_PROGRESSO_TRILHA : "é cursada em"

    TB_USUARIO {
        number id_usuario PK
        varchar nome_usuario
        varchar email
        varchar senha
        varchar objetivo_profissional
    }
    TB_TRILHA {
        number id_trilha PK
        varchar nome_trilha
        varchar area
        number nivel_trilha
    }
    TB_PROGRESSO_TRILHA {
        number id_progresso PK
        number fk_id_usuario FK
        number fk_id_trilha FK
        varchar status
        number xp
    }
    TB_CHECKING_BEMESTAR {
        number id_checkin PK
        number fk_id_usuario FK
        number humor
        number energia
        number estresse
        date data_checkin
    }
```

---

## 📁 Estrutura da entrega

```text
Entrega/
├── front-end/                     # React + Vite
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── components/
│       │   ├── Dashboard/         # cards do painel
│       │   └── UserArea/          # layout com menu lateral
│       └── pages/                 # Home, Login, TodosCursos, Course,
│                                  # Dashboard, MyCourses, ChangePassword
├── java/                          # API REST (Maven)
│   ├── pom.xml
│   └── src/main/java/br/com/fiap/
│       ├── dao/                   # DAOs com JDBC
│       ├── factory/               # ConnectionFactory
│       ├── model/                 # classes de domínio
│       └── resource/              # endpoints REST
├── upshift.sql                    # DDL das tabelas (Oracle)
├── upshift DER.png                # diagrama entidade-relacionamento
├── upshift UML.png                # diagrama UML
├── pitch.txt                      # integrantes e link do pitch
└── README.txt                     # instruções rápidas de execução
```

---

## 🛠️ Tecnologias

| Área | Tecnologias |
|---|---|
| Front-end | React 19, Vite 7, React Router DOM 7, Recharts 3, Lucide React, ESLint 9 |
| API | Java 15, Jersey 3.1 (JAX-RS/Jakarta), Jackson (JSON), JDBC (`ojdbc8`), Maven, Jetty 11 |
| Banco de dados | Oracle Database |

---

## 🔮 Próximos passos

- Conectar o front-end à API, substituindo os dados de exemplo e o `localStorage`.
- Alinhar os nomes de tabelas e colunas usados nos DAOs com o script `upshift.sql`, e criar sequences/triggers para gerar as chaves primárias.
- Adicionar autenticação (por exemplo, JWT) e armazenar senhas com hash.
- Gerar os *insights* da IA e as projeções de carreira a partir dos dados reais de progresso e humor.
- Incluir uma classe `ApplicationConfig` (`@ApplicationPath`) ou `web.xml` para registrar os resources no Jersey.
