# MindooDB for React Native

MindooDB is a database that people share: documents and files that are on the device, work without a connection, and sync with others
through a server that cannot read them. This package has all of it for React Native, with its own small library inside. No other
program has to run on the device, and no account with anybody is needed.

> **Early version.** Version 0.0.8 is for trying it out. Names may still change.

MindooDB has the [Apache License 2.0](LICENSE): apps with it can be sold, and need not be open. `THIRD-PARTY.txt` has the licences of what is
built in, such as SQLCipher. Apps have to show these to people, usually on a page "Licences".

## Add it to an app

React Native with the new architecture (tested with 0.89), iOS 17, Android 8 (API level 26).

```sh
npm install "git+https://github.com/klehmann/mindoodb-sdk-react-native.git#0.0.8" @ubjs/react-native@0.31.0-8
cd ios && pod install
```

In the `Podfile` set `platform :ios, '17.0'`, and in `android/build.gradle`
`minSdkVersion = 26`. It contains native code, so with Expo it needs a development build, not Expo Go.

A debug build for iOS stops when the JavaScript is loaded again as a whole, because of an assertion in `@ubjs/react-native` 0.31.0-8 that
release builds do not have. With Expo, add `"mindoodb-react-native/expo-plugin.cjs"` to `plugins` in `app.json`; it compiles that one
file without assertions. Without Expo, take the lines for the `Podfile` from that file.

## First steps

```tsx
import { Tenant } from 'mindoodb-react-native';
import { useQuery } from 'mindoodb-react-native/react';

const team = (await Tenant.exists(directory))
  ? await Tenant.open(directory, { password })
  : await Tenant.create(directory, { label: 'Our shopping', name: 'Anna Smith/Acme', password });

const list = team.database<{ title: string; done: boolean }>('shopping');
await list.create({ title: 'Milk', done: false });

// In a component; it is drawn again after every change:
const { rows } = useQuery(list, { sortBy: [{ field: 'title' }] });
```

`directory` is a path in the files of the app, for example `${DocumentDirectoryPath}/team` of `@dr.pogodin/react-native-fs`.

**[The guide](GUIDE.md)** goes on from here: a second person, sync, search, views, files, drafts, history, agents.

## The example

`example` is a small notes app: it makes a tenant, or joins one with an invitation, syncs, and approves other devices of the same person.
The password is in the keychain or keystore.

```sh
cd example && npm install && npm run android     # or: (cd ios && pod install) && npm run ios
```

## When an app crashes

An error inside of the library names its place in the source and comes to the app as an error like any other. Something worse, such as too little memory, ends the
app, and the report of the phone has only addresses of this library. The files that turn them into functions and lines are at the
[release](https://github.com/klehmann/mindoodb-sdk-react-native/releases/tag/0.0.8):

- **iOS:** `mindoodb-react-native-0.0.8-dSYMs.zip`. Give them to Crashlytics, Sentry or whoever collects your reports. For Xcode, put those of the
  platform into the folder `dSYMs` of the archive before you upload the app.
- **Android:** `mindoodb-react-native-0.0.8-native-debug-symbols.zip`. Upload it for the version of your app in the Play Console (App bundle
  explorer › Downloads › Native debug symbols), or ask for
  one address: `llvm-symbolizer --obj=arm64-v8a/libmindoodb_rn.so 0x11c520c`, a tool of the NDK.

## Good to know

- The data is in the directory you name, as SQLite with SQLCipher. The password protects the private keys, from which the keys of
  the databases come. [Where it is, the format, another password, backups](GUIDE.md#your-data-on-the-device).
- The library adds about 25 MB to an app for a phone.
- Everything runs on other threads; calls return promises and do not block JavaScript.
- The types are in the package. `Tenant.database<Item>('…')` gives results the type of your documents.
