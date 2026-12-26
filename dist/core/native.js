import { Platform } from 'react-native';
import '@ubjs/react-native'; // Has to come before the generated code, which looks for it.
import core, { endAllChanges } from '../generated/mindoodb_rn';
if (Platform.OS === 'web')
    throw new Error('mindoodb-react-native is for phones and tablets. In browsers, use mindoodb.');
core.initialize();
endAllChanges(); // Of the JavaScript before, if the app loaded it again.
export * from '../generated/mindoodb_rn';
/** Whether `addFile` reads a `Blob` by itself. */
export const takesBlobs = false;
