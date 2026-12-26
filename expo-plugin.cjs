// For apps with Expo: "plugins": ["mindoodb-react-native/expo-plugin.cjs"] in app.json.
// A full reload of the JavaScript aborts a debug build in @ubjs/react-native 0.31.0-8: ~UniffiPlayerRoot asserts
// that it runs on the JS thread, but Hermes frees it on another one. The code behind the assertion copes with that, and
// release builds do not have the assertion. So it is compiled without assertions, as in a release.
const { withPodfile, withProjectBuildGradle } = require('expo/config-plugins');

const MARK = '# mindoodb-react-native/expo-plugin.cjs';
const FIX = `
    ${MARK}
    shim = installer.pods_project.targets.find { |t| t.name == 'UbjsReactNative' }
      &.source_build_phase&.files&.find { |f| f.file_ref&.path&.end_with?('shim.cpp') }
    raise 'mindoodb-react-native/expo-plugin.cjs: shim.cpp of @ubjs/react-native was not found' unless shim
    shim.settings = { 'COMPILER_FLAGS' => "#{shim.settings&.dig('COMPILER_FLAGS')} -DNDEBUG".strip }
`;

const GRADLE_MARK = '// mindoodb-react-native/expo-plugin.cjs';
const GRADLE_FIX = `
${GRADLE_MARK}
subprojects { lib ->
  if (lib.name == 'ubjs_react-native') {
    lib.plugins.withId('com.android.library') { lib.android.defaultConfig.externalNativeBuild.cmake.cppFlags '-DNDEBUG' }
  }
}
`;

const ios = (config) =>
  withPodfile(config, (config) => {
    const podfile = config.modResults;
    if (podfile.contents.includes(MARK)) return config;
    const end = /(\n    react_native_post_install\([\s\S]*?\n    \)\n)/;
    if (!end.test(podfile.contents)) throw new Error('mindoodb-react-native/expo-plugin.cjs: no react_native_post_install in the Podfile');
    podfile.contents = podfile.contents.replace(end, (found) => found + FIX);
    return config;
  });

const android = (config) =>
  withProjectBuildGradle(config, (config) => {
    const gradle = config.modResults;
    if (gradle.language !== 'groovy') throw new Error('mindoodb-react-native/expo-plugin.cjs: android/build.gradle is not in Groovy');
    if (!gradle.contents.includes(GRADLE_MARK)) gradle.contents += GRADLE_FIX;
    return config;
  });

module.exports = (config) => android(ios(config));
