# 2048 Battle — preparação Android

A branch `main` contém a versão web e a preparação mobile. A versão web continua sendo a entrada principal do projeto; a pasta `www/` é gerada localmente para o Capacitor.

## Requisitos

- Node.js 24 ou superior
- npm 12 (instalado com a versão atual do Node)
- Android Studio 2026.1.4 ou superior
- Android SDK Platform 26 ou superior
- Um dispositivo Android ou emulador para testes

O Android Studio instala e gerencia o JDK compatível. Não é necessário instalar um JDK separado manualmente.

## Preparar o projeto

Na raiz do repositório:

```bash
npm install
npm run build:web
npx cap add android
npx cap sync android
npx cap open android
```

Depois, no Android Studio, aguarde a sincronização do Gradle e execute no emulador ou dispositivo.

Se a pasta `android/` já existir, não execute novamente `npx cap add android`; use apenas:

```bash
npm run android:sync
npm run android:open
```

O comando `build:web` valida os arquivos obrigatórios antes de gerar `www/`. Se algum recurso estiver faltando, a preparação será interrompida com o nome do arquivo.

## Identidade do aplicativo

O identificador inicial é `com.othesenhista.battle2048`. Ele deve ser tratado como definitivo antes da primeira publicação na Play Store, pois mudar o applicationId depois cria outro aplicativo.

## Recursos não incluídos na compilação principal

A página principal do jogo não referencia `TurnFight/index.html` (também disponível como `turn.html` na raiz). Essa página auxiliar não é copiada para `www/` nesta etapa. Se ela precisar fazer parte do aplicativo, devemos definir primeiro como o jogador acessará essa experiência.

## Anúncios recompensados

O pacote `@capacitor-community/admob` já está incluído como dependência. A integração funcional ainda depende de:

1. Criar o aplicativo no AdMob e obter o App ID e o Rewarded Ad Unit ID.
2. Definir qual recompensa o jogador recebe.
3. Implementar consentimento (UMP), inicialização e carregamento do anúncio.
4. Testar exclusivamente com IDs de teste antes de publicar.

Nunca usar anúncios reais durante o desenvolvimento ou clicar nos próprios anúncios. O jogo só deve conceder a recompensa após o evento/resultado de recompensa confirmado pelo SDK — fechar o vídeo não significa que a recompensa foi conquistada.

## Estratégia de recompensa pendente

Nenhuma recompensa foi conectada ao jogo ainda. A mecânica original será preservada até a escolha explícita da recompensa (por exemplo, uma única continuação após derrota).
