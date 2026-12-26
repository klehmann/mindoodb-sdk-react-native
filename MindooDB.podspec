require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name = "MindooDB"
  s.version = package["version"]
  s.summary = package["description"]
  s.homepage = package["homepage"]
  s.license = package["license"]
  s.authors = package["author"]
  s.platforms = { :ios => "17.0" }
  s.source = { :path => "." }
  # Built by build.sh. The code that calls it is in the other pod, a dependency of the app.
  s.vendored_frameworks = "ios/mindoodb_rn.xcframework"
  s.frameworks = "SystemConfiguration", "Network", "Security"
  s.libraries = 'resolv'
  s.dependency "UbjsReactNative"
end
