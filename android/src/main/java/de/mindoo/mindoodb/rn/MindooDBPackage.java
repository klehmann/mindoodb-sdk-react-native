package de.mindoo.mindoodb.rn;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;
import java.util.List;

/** React Native only takes a library along that has one of these. */
public class MindooDBPackage implements ReactPackage {
  @Override
  public List<NativeModule> createNativeModules(ReactApplicationContext context) {
    return List.of();
  }

  @Override
  public List<ViewManager> createViewManagers(ReactApplicationContext context) {
    return List.of();
  }
}
