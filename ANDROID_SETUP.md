# 2048 Battle — preparação Android

A versão web original continua na branch `main`. O trabalho mobile fica isolado na branch `mobile-redesign`.

## Requisitos

- Node.js compatível com Capacitor 9
- Android Studio atualizado
- Android SDK Platform 26 ou superior
- Um dispositivo Android ou emulador para testes

## Preparar o projeto

```bash
npm install
npm run build:web
npx cap add android
npx cap sync android
npx cap open android
```

Depois, no Android Studio, aguarde a sincronização do Gradle e execute no emulador ou dispositivo.

Se a pasta `android/` já existir, não execute novamente `npx cap add android`; use apenas `npm run android:sync`.

## Identidade do aplicativo

O identificador inicial é `com.othesenhista.battle2048`. Ele deve ser tratado como definitivo antes da primeira publicação na Play Store, pois mudar o applicationId depois cria outro aplicativo.

## Anúncios recompensados

O pacote `@capacitor-community/admob` já está incluído como dependência. A integração funcional ainda depende de:
1. Criar o aplicativo no AdMob e obter o App ID e o Rewarded Ad Unit ID.
2. Definir qual recompensa o jogador recebe.
3. Implementar consentimento (UMP), inicialização e carregamento do anúncio.
4. Testar exclusivamente com IDs de teste antes de publicar.

Nunca usar anúncios reais durante o desenvolvimento ou clicar nos próprios anúncios. O jogo só deve conceder a recompensa após o evento/resultado de recompensa confirmado pelo SDK — fechar o vídeo não significa que a recompensa foi conquistada.

## Estratégia de recompensa pendente

Nenhuma recompensa foi conectada ao jogo ainda. A mecânica original será preservada até a escolha explícita da recompensa (por exemplo, uma única continuação após derrota).
