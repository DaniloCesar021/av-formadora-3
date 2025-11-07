import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.climatewardrobebuddy',
  appName: 'Climate Wardrobe Buddy',
  webDir: 'dist',
  // A seção 'server' foi removida, o app agora carregará o conteúdo local da pasta 'dist'
  ios: {
    contentInset: 'always'
  },
  android: {
    allowMixedContent: true
  }
};

export default config;