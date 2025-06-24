const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const {withNativeWind} = require('nativewind/metro');
const {
  wrapWithReanimatedMetroConfig,
} = require('react-native-reanimated/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const customConfig = {};

const mergedConfig = mergeConfig(defaultConfig, customConfig);

const reanimatedConfig = wrapWithReanimatedMetroConfig(mergedConfig);

const finalConfig = withNativeWind(reanimatedConfig, {
  input: './src/assets/style/global.css',
});

module.exports = finalConfig;
