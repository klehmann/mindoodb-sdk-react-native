import { type Cursor as UniffiCursor, type UniffiByteArray, type UniffiGcObject, type UniffiHandle, FfiConverterObject, UniffiAbstractObject, destructorGuardSymbol, pointerLiteralSymbol, uniffiTypeNameSymbol } from "@ubjs/core";
/**
 * Asks to be let into a tenant. Returns a code to compare with the administrator. Then `enter`
 * until it returns something.
 */
export declare function askToJoin(dir: string, link: string, name: string, password: string, device: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<string>;
/**
 * Founds a tenant that is only on this device. Its id is made here; `label` is for people.
 */
export declare function createTenant(dir: string, label: string, name: string, password: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<MindooLike>;
/**
 * Deletes what a tenant left in this directory, without its password. Nobody may have it open.
 */
export declare function deleteAt(dir: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<void>;
/**
 * Ends all `Changes` and `Messages`. For the start of the JavaScript: when an app loads it again, this library
 * stays, and with it threads and connections that nobody can stop any more.
 */
export declare function endAllChanges(): void;
/**
 * None as long as nobody let this device in. After `requestToJoin` it needs the server.
 */
export declare function enter(dir: string, password: string, server: string | undefined, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<MindooLike | undefined>;
/**
 * What guests do with a link, see `App::guest`.
 */
export declare function guest(request: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<string>;
/**
 * Whether there is a tenant in this directory.
 */
export declare function hasTenant(dir: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<boolean>;
/**
 * For a device where nobody types one: to be kept in its keychain.
 */
export declare function newPassword(): string;
export declare function openTenant(dir: string, password: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<MindooLike>;
/**
 * Makes this device one of somebody who has lost theirs. `help` is `[{ "text", "password" }]`, see `App::recover`.
 */
export declare function recover(dir: string, password: string, device: string, help: string, server: string | undefined, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<MindooLike | undefined>;
/**
 * The same without a link. Returns a text for another device that can let this one in.
 */
export declare function requestToJoin(dir: string, name: string, password: string, device: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<string>;
/**
 * So many seconds the server wants to be left alone, see `App::seconds_to_wait`.
 */
export declare function secondsToWait(dir: string): number | undefined;
/**
 * Before there is a tenant in this directory.
 */
export declare function setStorage(dir: string, storage: Storage, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<void>;
/**
 * The code of a request that is still waiting.
 */
export declare function waitingCode(dir: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<string | undefined>;
/**
 * That text, as long as it is waiting.
 */
export declare function waitingRequest(dir: string, asyncOpts_?: {
    signal: AbortSignal;
}): Promise<string | undefined>;
/**
 * Another device of the tenant.
 */
export type Device = {
    id: string;
    /**
     * Whose it is.
     */
    name: string;
    label: string;
    /**
     * Of the person at this one.
     */
    isMine: boolean;
    /**
     * In the same network right now. Others may be reachable over the internet.
     */
    isNearby: boolean;
};
/**
 * Generated factory for {@link Device} record objects.
 */
export declare const Device: Readonly<{
    create: (partial: Partial<Device> & Required<Omit<Device, never>>) => Device;
    new: (partial: Partial<Device> & Required<Omit<Device, never>>) => Device;
    defaults: () => Partial<Device>;
}>;
/**
 * Somebody who asks to join.
 */
export type JoinRequest = {
    id: string;
    name: string;
    device: string;
    /**
     * To compare with what their device shows, unless `isProven`.
     */
    code: string;
    /**
     * It came through the link of this very person.
     */
    isProven: boolean;
    /**
     * It names the person at this device, who can add it without an administrator: `addOwnDevice`.
     */
    isOwnName: boolean;
    /**
     * Why it cannot be accepted. Empty if it can.
     */
    problems: Array<string>;
};
/**
 * Generated factory for {@link JoinRequest} record objects.
 */
export declare const JoinRequest: Readonly<{
    create: (partial: Partial<JoinRequest> & Required<Omit<JoinRequest, never>>) => JoinRequest;
    new: (partial: Partial<JoinRequest> & Required<Omit<JoinRequest, never>>) => JoinRequest;
    defaults: () => Partial<JoinRequest>;
}>;
/**
 * A database of which there is something on this device.
 */
export type LocalDatabase = {
    name: string;
    /**
     * So many changes of documents and files are not on the server, also those in drafts.
     */
    unsent: number;
};
/**
 * Generated factory for {@link LocalDatabase} record objects.
 */
export declare const LocalDatabase: Readonly<{
    create: (partial: Partial<LocalDatabase> & Required<Omit<LocalDatabase, never>>) => LocalDatabase;
    new: (partial: Partial<LocalDatabase> & Required<Omit<LocalDatabase, never>>) => LocalDatabase;
    defaults: () => Partial<LocalDatabase>;
}>;
/**
 * A further device of the person at this one.
 */
export type OwnDevice = {
    id: string;
    label: string;
    /**
     * What `deviceCode` says there.
     */
    code: string;
};
/**
 * Generated factory for {@link OwnDevice} record objects.
 */
export declare const OwnDevice: Readonly<{
    create: (partial: Partial<OwnDevice> & Required<Omit<OwnDevice, never>>) => OwnDevice;
    new: (partial: Partial<OwnDevice> & Required<Omit<OwnDevice, never>>) => OwnDevice;
    defaults: () => Partial<OwnDevice>;
}>;
/**
 * How far a sync is.
 */
export type SyncProgress = {
    /**
     * Of all databases, from 0 to 1.
     */
    fraction: number;
    /**
     * Which one it is at.
     */
    database: string;
    /**
     * Its files, not its documents.
     */
    isFiles: boolean;
    isSending: boolean;
    /**
     * Transferred so far.
     */
    entries: number;
    bytes: number;
};
/**
 * Generated factory for {@link SyncProgress} record objects.
 */
export declare const SyncProgress: Readonly<{
    create: (partial: Partial<SyncProgress> & Required<Omit<SyncProgress, never>>) => SyncProgress;
    new: (partial: Partial<SyncProgress> & Required<Omit<SyncProgress, never>>) => SyncProgress;
    defaults: () => Partial<SyncProgress>;
}>;
export type SyncResult = {
    received: number;
    sent: number;
    /**
     * The server did not take them, because of the rights there. They stay on this device.
     */
    refused: number;
    /**
     * What came goes on being there, and the next sync goes on from here.
     */
    cancelled: boolean;
};
/**
 * Generated factory for {@link SyncResult} record objects.
 */
export declare const SyncResult: Readonly<{
    create: (partial: Partial<SyncResult> & Required<Omit<SyncResult, never>>) => SyncResult;
    new: (partial: Partial<SyncResult> & Required<Omit<SyncResult, never>>) => SyncResult;
    defaults: () => Partial<SyncResult>;
}>;
export declare enum MindooError_Tags {
    Failed = "Failed"
}
export declare const MindooError: Readonly<{
    instanceOf: (obj: any) => obj is MindooError;
    Failed: {
        new (inner: {
            reason: string;
            kindName: string;
            wait?: number;
            attemptsLeft?: number;
            isLocked: boolean;
        }): {
            readonly tag: MindooError_Tags.Failed;
            readonly inner: Readonly<{
                reason: string;
                kindName: string;
                wait?: number;
                attemptsLeft?: number;
                isLocked: boolean;
            }>;
            /**
             * @private
             * This field is private and should not be used, use `tag` instead.
             */
            readonly [uniffiTypeNameSymbol]: "MindooError";
            name: string;
            message: string;
            stack?: string;
            cause?: unknown;
        };
        isError(error: unknown): error is Error;
        "new"(inner: {
            reason: string;
            kindName: string;
            wait?: number;
            attemptsLeft?: number;
            isLocked: boolean;
        }): {
            readonly tag: MindooError_Tags.Failed;
            readonly inner: Readonly<{
                reason: string;
                kindName: string;
                wait?: number;
                attemptsLeft?: number;
                isLocked: boolean;
            }>;
            /**
             * @private
             * This field is private and should not be used, use `tag` instead.
             */
            readonly [uniffiTypeNameSymbol]: "MindooError";
            name: string;
            message: string;
            stack?: string;
            cause?: unknown;
        };
        instanceOf(obj: any): obj is {
            readonly tag: MindooError_Tags.Failed;
            readonly inner: Readonly<{
                reason: string;
                kindName: string;
                wait?: number;
                attemptsLeft?: number;
                isLocked: boolean;
            }>;
            /**
             * @private
             * This field is private and should not be used, use `tag` instead.
             */
            readonly [uniffiTypeNameSymbol]: "MindooError";
            name: string;
            message: string;
            stack?: string;
            cause?: unknown;
        };
        hasInner(obj: any): obj is {
            readonly tag: MindooError_Tags.Failed;
            readonly inner: Readonly<{
                reason: string;
                kindName: string;
                wait?: number;
                attemptsLeft?: number;
                isLocked: boolean;
            }>;
            /**
             * @private
             * This field is private and should not be used, use `tag` instead.
             */
            readonly [uniffiTypeNameSymbol]: "MindooError";
            name: string;
            message: string;
            stack?: string;
            cause?: unknown;
        };
        getInner(obj: {
            readonly tag: MindooError_Tags.Failed;
            readonly inner: Readonly<{
                reason: string;
                kindName: string;
                wait?: number;
                attemptsLeft?: number;
                isLocked: boolean;
            }>;
            /**
             * @private
             * This field is private and should not be used, use `tag` instead.
             */
            readonly [uniffiTypeNameSymbol]: "MindooError";
            name: string;
            message: string;
            stack?: string;
            cause?: unknown;
        }): Readonly<{
            reason: string;
            kindName: string;
            wait?: number;
            attemptsLeft?: number;
            isLocked: boolean;
        }>;
    };
}>;
export type MindooError = InstanceType<typeof MindooError['Failed']>;
/**
 * Who can sync directly with this device.
 */
export declare enum Reach {
    /**
     * Also over the internet. Where devices do not find a direct way, relays pass on what they
     * cannot read.
     */
    Everywhere = 0,
    /**
     * Only in the same network, which needs no internet.
     */
    Network = 1,
    /**
     * Only on this device itself, for tests.
     */
    Machine = 2
}
/**
 * How entries are kept. The keys and what is derived from documents are encrypted in any case.
 */
export declare enum Storage {
    /**
     * In encrypted SQLite files, which is the default.
     */
    Encrypted = 0,
    /**
     * In SQLite files that MindooDB for Node.js can use too. Others can read who wrote when, but no
     * content.
     */
    Plain = 1,
    /**
     * The same as single files.
     */
    Files = 2
}
/**
 * Changes of a database or on the server, until `stop`.
 */
export interface ChangesLike {
    /**
     * Waits for something new. False after `stop`.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    stop(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
}
/**
 * @deprecated Use `ChangesLike` instead.
 */
export type ChangesInterface = ChangesLike;
/**
 * Changes of a database or on the server, until `stop`.
 */
export declare class Changes extends UniffiAbstractObject implements ChangesLike {
    readonly [uniffiTypeNameSymbol] = "Changes";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    /**
     * Waits for something new. False after `stop`.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    stop(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is Changes;
}
/**
 * A file that is open for reading anywhere in it.
 */
export interface FileReaderLike {
    /**
     * At most `length` bytes from `start` on: fewer at the end of the file, none behind it.
     */
    read(start: number, length: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    size(): number;
}
/**
 * @deprecated Use `FileReaderLike` instead.
 */
export type FileReaderInterface = FileReaderLike;
/**
 * A file that is open for reading anywhere in it.
 */
export declare class FileReader extends UniffiAbstractObject implements FileReaderLike {
    readonly [uniffiTypeNameSymbol] = "FileReader";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    /**
     * At most `length` bytes from `start` on: fewer at the end of the file, none behind it.
     */
    read(start: number, length: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    size(): number;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is FileReader;
}
/**
 * Takes a file piece by piece. Without `finish` nothing of it stays.
 */
export interface FileWriterLike {
    cancel(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Returns the id of the file.
     */
    finish(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    write(bytes: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
}
/**
 * @deprecated Use `FileWriterLike` instead.
 */
export type FileWriterInterface = FileWriterLike;
/**
 * Takes a file piece by piece. Without `finish` nothing of it stays.
 */
export declare class FileWriter extends UniffiAbstractObject implements FileWriterLike {
    readonly [uniffiTypeNameSymbol] = "FileWriter";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    cancel(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Returns the id of the file.
     */
    finish(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    write(bytes: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is FileWriter;
}
/**
 * What others send to whoever uses a database right now.
 */
export interface MessagesLike {
    /**
     * Waits for the next one: a JSON object with `from`, `kind`, `data` and `at`. None after `stop`.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    stop(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
}
/**
 * @deprecated Use `MessagesLike` instead.
 */
export type MessagesInterface = MessagesLike;
/**
 * What others send to whoever uses a database right now.
 */
export declare class Messages extends UniffiAbstractObject implements MessagesLike {
    readonly [uniffiTypeNameSymbol] = "Messages";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    /**
     * Waits for the next one: a JSON object with `from`, `kind`, `data` and `at`. None after `stop`.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    stop(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is Messages;
}
/**
 * A sync that is running.
 */
export interface SyncRunLike {
    /**
     * The newest step. None at the end.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<SyncProgress | undefined>;
    /**
     * Once.
     */
    result(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<SyncResult>;
}
/**
 * @deprecated Use `SyncRunLike` instead.
 */
export type SyncRunInterface = SyncRunLike;
/**
 * A sync that is running.
 */
export declare class SyncRun extends UniffiAbstractObject implements SyncRunLike {
    readonly [uniffiTypeNameSymbol] = "SyncRun";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    /**
     * The newest step. None at the end.
     */
    next(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<SyncProgress | undefined>;
    /**
     * Once.
     */
    result(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<SyncResult>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is SyncRun;
}
/**
 * A place in a view, which moves. Requests and answers are JSON.
 */
export interface ViewWalkLike {
    ask(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
}
/**
 * @deprecated Use `ViewWalkLike` instead.
 */
export type ViewWalkInterface = ViewWalkLike;
/**
 * A place in a view, which moves. Requests and answers are JSON.
 */
export declare class ViewWalk extends UniffiAbstractObject implements ViewWalkLike {
    readonly [uniffiTypeNameSymbol] = "ViewWalk";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    ask(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is ViewWalk;
}
export interface MindooLike {
    /**
     * Returns the id of the file.
     */
    addFile(db: string, id: string, name: string, mimeType: string, bytes: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * For files of any size. Returns the id of the file.
     */
    addFileFrom(db: string, id: string, name: string, mimeType: string, path: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Lets another device of the same person in. `request` is what `requestToJoin` returned there.
     */
    addOwnDevice(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Totals by groups.
     */
    aggregate(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * For more at the end of a file.
     */
    appendFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileWriterLike>;
    /**
     * Whether this device may add others of the same person.
     */
    canAddDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    /**
     * Ends the sync that is running after the batches that are on their way.
     */
    cancelSync(): void;
    /**
     * Inside of fields, parts of texts and lists, as `applyDocumentUpdate` in TypeScript has it.
     */
    changeDoc(db: string, id: string, update: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * The same for many documents, with few writes: `[{ "id": .., "update": .. }]`. Returns `{ "changed": .., "skipped": .. }`.
     */
    changeDocs(db: string, updates: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of this device. The databases stay as they are.
     */
    changePassword(old: string, next: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Of this database.
     */
    changes(db: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * The documents that changed after a place, each once and as it is now.
     * `{ "docs": [..], "next": place, "more": whether there is more now }`
     */
    changesSince(db: string, after: string | undefined, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * All of it, a database or some of its documents.
     */
    commitDraft(draft: string, db: string | undefined, docs: Array<string> | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * `fields` is a JSON object. Returns the id.
     */
    createDoc(db: string, fields: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Changes that stay on this device until someone has looked at them. Its databases have the
     * names `draft:ID/NAME`. Returns the id.
     */
    createDraft(label: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The databases that this device has something of.
     */
    databases(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<LocalDatabase>>;
    /**
     * The other device learns of it after a sync on both.
     */
    decideDevice(id: string, approve: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    decideJoinRequest(id: string, accept: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Only from this device. Fails if there are changes that are not on the server, unless `unsentToo`.
     */
    deleteDatabase(db: string, unsentToo: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    deleteDoc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * All of the tenant, only from this device. Nothing works with this object afterwards.
     */
    deleteTenant(anyway: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * For comparing before this device is approved on another one.
     */
    deviceCode(): string;
    /**
     * The others, as far as this one knows by its last sync.
     */
    devices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<Device>>;
    discardDraft(draft: string, db: string | undefined, docs: Array<string> | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * As JSON.
     */
    doc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * The document as it was after a change.
     */
    docAfter(db: string, id: string, change: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * Who may read a document, copies, conflicts and words in files: `{ "do": "readers", "id" }` and
     * others, see `App::documents` in the core.
     */
    documents(db: string, request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * What a draft changed, by database.
     */
    draftChanges(draft: string, db: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The fields of a document that differ from the live one.
     */
    draftDiff(draft: string, db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * `[{ "id", "createdAt", "label", "databases" }]`
     */
    drafts(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Several steps as one change, a list of `{ "do": "set", "field": .., .. }`. `since` is the
     * version of a `text` that somebody had on the screen.
     */
    editDoc(db: string, id: string, steps: string, since: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Documents with their history and files. Not encrypted.
     */
    exportDocs(db: string, docs: Array<string>, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    file(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    /**
     * Bytes `start..end`.
     */
    fileRange(db: string, id: string, file: string, start: number, end: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    files(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The changes of a document, the oldest first. `{ "changes": [..], "next": number or null }`
     */
    history(db: string, id: string, from: number, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Returns the ids of the documents.
     */
    importDocs(db: string, archive: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<string>>;
    /**
     * A link with which people can ask to join, or only that person.
     */
    invite(label: string | undefined, days: number, person: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    isAdmin(): boolean;
    /**
     * Whether this device has the keys of its person. A second device has them once it was
     * approved on the first one.
     */
    isApproved(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    isDirect(): boolean;
    joinRequests(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<JoinRequest>>;
    /**
     * What people call the tenant.
     */
    label(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * What others send to whoever uses this database right now. `App::documents` sends it.
     */
    liveMessages(db: string, key: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<MessagesLike>;
    /**
     * People, groups and rights: `{ "do": "members" }` and others, see `App::manage` in the core.
     */
    manage(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    openFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileReaderLike>;
    /**
     * Those that were added like that.
     */
    ownDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<OwnDevice>>;
    /**
     * When the app goes to the background.
     */
    pause(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Puts the tenant on a server. `user` is the identity file of somebody who may create tenants
     * there, with its password.
     */
    publish(url: string, user: string | undefined, password: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * A query and its result as JSON, as `queryDocuments` in TypeScript has them.
     */
    query(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of what a query shows, also from other databases.
     */
    queryChanges(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * What another device returned from `requestToJoin`.
     */
    readRequest(text: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<JoinRequest>;
    removeFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    removeOwnDevice(id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    restoreDoc(db: string, id: string, change: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Writes a file of a document to `path`.
     */
    saveFile(db: string, id: string, file: string, path: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * The best documents first.
     */
    search(db: string, words: string, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    server(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * Something is new on the server, or the connection is back: time for a sync.
     */
    serverChanges(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * Fields inside of others that queries can ask for on this device, and indexes:
     * `{ "include": ["address.city"], "indexes": [["lat", "lng"]] }`. To be said at each start.
     */
    setFields(db: string, config: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Which fields can be searched on this device, `{}` for all. To be said at each start.
     */
    setSearch(db: string, config: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * From now on other devices of the tenant can sync with this one. They learn about it by the
     * next sync. `label` is what people call this device.
     */
    startDirect(reach: Reach, label: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    stopDirect(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Starts one with the server, or with a device: these databases and those that are here.
     */
    sync(device: string | undefined, dbs: Array<string>): SyncRunLike;
    tenantId(): string;
    /**
     * `{ "text": .., "spans": [..], "version": .. }` of a field, whose name or path is JSON.
     */
    text(db: string, id: string, field: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    undeleteDoc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * For many documents: a JSON list of their ids. Returns the same as `change_docs`.
     */
    undeleteDocs(db: string, ids: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Sets these fields and leaves the others alone. `null` takes one away.
     */
    updateDoc(db: string, id: string, fields: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * A page of documents below categories, with totals. The rows stay on this device, so the
     * next page is quick. `{ "rows": [..], "next": place or null }`
     */
    view(db: string, design: string, page: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of what a view shows.
     */
    viewChanges(db: string, design: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * Devices of the same person that are not approved yet, after a sync.
     */
    waitingDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<OwnDevice>>;
    /**
     * `options` is `{}` or has `category`, `only`, `ids` or `merge`.
     */
    walk(db: string, design: string, options: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ViewWalkLike>;
    /**
     * For a file that comes piece by piece.
     */
    writeFile(db: string, id: string, name: string, mimeType: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileWriterLike>;
}
/**
 * @deprecated Use `MindooLike` instead.
 */
export type MindooInterface = MindooLike;
export declare class Mindoo extends UniffiAbstractObject implements MindooLike {
    readonly [uniffiTypeNameSymbol] = "Mindoo";
    readonly [destructorGuardSymbol]: UniffiGcObject;
    readonly [pointerLiteralSymbol]: UniffiHandle;
    private constructor();
    /**
     * Returns the id of the file.
     */
    addFile(db: string, id: string, name: string, mimeType: string, bytes: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * For files of any size. Returns the id of the file.
     */
    addFileFrom(db: string, id: string, name: string, mimeType: string, path: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Lets another device of the same person in. `request` is what `requestToJoin` returned there.
     */
    addOwnDevice(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Totals by groups.
     */
    aggregate(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * For more at the end of a file.
     */
    appendFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileWriterLike>;
    /**
     * Whether this device may add others of the same person.
     */
    canAddDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    /**
     * Ends the sync that is running after the batches that are on their way.
     */
    cancelSync(): void;
    /**
     * Inside of fields, parts of texts and lists, as `applyDocumentUpdate` in TypeScript has it.
     */
    changeDoc(db: string, id: string, update: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * The same for many documents, with few writes: `[{ "id": .., "update": .. }]`. Returns `{ "changed": .., "skipped": .. }`.
     */
    changeDocs(db: string, updates: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of this device. The databases stay as they are.
     */
    changePassword(old: string, next: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Of this database.
     */
    changes(db: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * The documents that changed after a place, each once and as it is now.
     * `{ "docs": [..], "next": place, "more": whether there is more now }`
     */
    changesSince(db: string, after: string | undefined, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * All of it, a database or some of its documents.
     */
    commitDraft(draft: string, db: string | undefined, docs: Array<string> | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * `fields` is a JSON object. Returns the id.
     */
    createDoc(db: string, fields: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Changes that stay on this device until someone has looked at them. Its databases have the
     * names `draft:ID/NAME`. Returns the id.
     */
    createDraft(label: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The databases that this device has something of.
     */
    databases(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<LocalDatabase>>;
    /**
     * The other device learns of it after a sync on both.
     */
    decideDevice(id: string, approve: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    decideJoinRequest(id: string, accept: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Only from this device. Fails if there are changes that are not on the server, unless `unsentToo`.
     */
    deleteDatabase(db: string, unsentToo: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    deleteDoc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * All of the tenant, only from this device. Nothing works with this object afterwards.
     */
    deleteTenant(anyway: boolean, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * For comparing before this device is approved on another one.
     */
    deviceCode(): string;
    /**
     * The others, as far as this one knows by its last sync.
     */
    devices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<Device>>;
    discardDraft(draft: string, db: string | undefined, docs: Array<string> | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * As JSON.
     */
    doc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * The document as it was after a change.
     */
    docAfter(db: string, id: string, change: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * Who may read a document, copies, conflicts and words in files: `{ "do": "readers", "id" }` and
     * others, see `App::documents` in the core.
     */
    documents(db: string, request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * What a draft changed, by database.
     */
    draftChanges(draft: string, db: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The fields of a document that differ from the live one.
     */
    draftDiff(draft: string, db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * `[{ "id", "createdAt", "label", "databases" }]`
     */
    drafts(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Several steps as one change, a list of `{ "do": "set", "field": .., .. }`. `since` is the
     * version of a `text` that somebody had on the screen.
     */
    editDoc(db: string, id: string, steps: string, since: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Documents with their history and files. Not encrypted.
     */
    exportDocs(db: string, docs: Array<string>, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    file(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    /**
     * Bytes `start..end`.
     */
    fileRange(db: string, id: string, file: string, start: number, end: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ArrayBuffer>;
    files(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * The changes of a document, the oldest first. `{ "changes": [..], "next": number or null }`
     */
    history(db: string, id: string, from: number, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Returns the ids of the documents.
     */
    importDocs(db: string, archive: ArrayBuffer, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<string>>;
    /**
     * A link with which people can ask to join, or only that person.
     */
    invite(label: string | undefined, days: number, person: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    isAdmin(): boolean;
    /**
     * Whether this device has the keys of its person. A second device has them once it was
     * approved on the first one.
     */
    isApproved(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<boolean>;
    isDirect(): boolean;
    joinRequests(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<JoinRequest>>;
    /**
     * What people call the tenant.
     */
    label(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * What others send to whoever uses this database right now. `App::documents` sends it.
     */
    liveMessages(db: string, key: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<MessagesLike>;
    /**
     * People, groups and rights: `{ "do": "members" }` and others, see `App::manage` in the core.
     */
    manage(request: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    openFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileReaderLike>;
    /**
     * Those that were added like that.
     */
    ownDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<OwnDevice>>;
    /**
     * When the app goes to the background.
     */
    pause(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Puts the tenant on a server. `user` is the identity file of somebody who may create tenants
     * there, with its password.
     */
    publish(url: string, user: string | undefined, password: string | undefined, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * A query and its result as JSON, as `queryDocuments` in TypeScript has them.
     */
    query(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of what a query shows, also from other databases.
     */
    queryChanges(db: string, query: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * What another device returned from `requestToJoin`.
     */
    readRequest(text: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<JoinRequest>;
    removeFile(db: string, id: string, file: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    removeOwnDevice(id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    restoreDoc(db: string, id: string, change: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Writes a file of a document to `path`.
     */
    saveFile(db: string, id: string, file: string, path: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * The best documents first.
     */
    search(db: string, words: string, limit: number, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    server(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    /**
     * Something is new on the server, or the connection is back: time for a sync.
     */
    serverChanges(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * Fields inside of others that queries can ask for on this device, and indexes:
     * `{ "include": ["address.city"], "indexes": [["lat", "lng"]] }`. To be said at each start.
     */
    setFields(db: string, config: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Which fields can be searched on this device, `{}` for all. To be said at each start.
     */
    setSearch(db: string, config: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * From now on other devices of the tenant can sync with this one. They learn about it by the
     * next sync. `label` is what people call this device.
     */
    startDirect(reach: Reach, label: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    stopDirect(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * Starts one with the server, or with a device: these databases and those that are here.
     */
    sync(device: string | undefined, dbs: Array<string>): SyncRunLike;
    tenantId(): string;
    /**
     * `{ "text": .., "spans": [..], "version": .. }` of a field, whose name or path is JSON.
     */
    text(db: string, id: string, field: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string | undefined>;
    undeleteDoc(db: string, id: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * For many documents: a JSON list of their ids. Returns the same as `change_docs`.
     */
    undeleteDocs(db: string, ids: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Sets these fields and leaves the others alone. `null` takes one away.
     */
    updateDoc(db: string, id: string, fields: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<void>;
    /**
     * A page of documents below categories, with totals. The rows stay on this device, so the
     * next page is quick. `{ "rows": [..], "next": place or null }`
     */
    view(db: string, design: string, page: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<string>;
    /**
     * Of what a view shows.
     */
    viewChanges(db: string, design: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ChangesLike>;
    /**
     * Devices of the same person that are not approved yet, after a sync.
     */
    waitingDevices(asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<Array<OwnDevice>>;
    /**
     * `options` is `{}` or has `category`, `only`, `ids` or `merge`.
     */
    walk(db: string, design: string, options: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<ViewWalkLike>;
    /**
     * For a file that comes piece by piece.
     */
    writeFile(db: string, id: string, name: string, mimeType: string, asyncOpts_?: {
        signal: AbortSignal;
    }): Promise<FileWriterLike>;
    uniffiDestroy(): void;
    static instanceOf(obj_: any): obj_ is Mindoo;
}
/**
 * This should be called before anything else.
 *
 * It is likely that this is being done for you by the library's `index.ts`.
 *
 * It checks versions of uniffi between when the Rust scaffolding was generated
 * and when the bindings were generated.
 *
 * It also initializes the machinery to enable Rust to talk back to Javascript.
 */
declare function uniffiEnsureInitialized(): void;
declare const _default: Readonly<{
    initialize: typeof uniffiEnsureInitialized;
    converters: {
        FfiConverterTypeChanges: FfiConverterObject<ChangesLike>;
        FfiConverterTypeDevice: {
            readFromCursor(c: UniffiCursor): Device;
            writeIntoCursor(value: Device, c: UniffiCursor): void;
            allocationSize(value: Device): number;
            lift(value: UniffiByteArray): Device;
            lower(value: Device, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeFileReader: FfiConverterObject<FileReaderLike>;
        FfiConverterTypeFileWriter: FfiConverterObject<FileWriterLike>;
        FfiConverterTypeJoinRequest: {
            readFromCursor(c: UniffiCursor): JoinRequest;
            writeIntoCursor(value: JoinRequest, c: UniffiCursor): void;
            allocationSize(value: JoinRequest): number;
            lift(value: UniffiByteArray): JoinRequest;
            lower(value: JoinRequest, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeLocalDatabase: {
            readFromCursor(c: UniffiCursor): LocalDatabase;
            writeIntoCursor(value: LocalDatabase, c: UniffiCursor): void;
            allocationSize(value: LocalDatabase): number;
            lift(value: UniffiByteArray): LocalDatabase;
            lower(value: LocalDatabase, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeMessages: FfiConverterObject<MessagesLike>;
        FfiConverterTypeMindoo: FfiConverterObject<MindooLike>;
        FfiConverterTypeMindooError: {
            readFromCursor(c: UniffiCursor): {
                readonly tag: MindooError_Tags.Failed;
                readonly inner: Readonly<{
                    reason: string;
                    kindName: string;
                    wait?: number;
                    attemptsLeft?: number;
                    isLocked: boolean;
                }>;
                /**
                 * @private
                 * This field is private and should not be used, use `tag` instead.
                 */
                readonly [uniffiTypeNameSymbol]: "MindooError";
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            };
            writeIntoCursor(value: {
                readonly tag: MindooError_Tags.Failed;
                readonly inner: Readonly<{
                    reason: string;
                    kindName: string;
                    wait?: number;
                    attemptsLeft?: number;
                    isLocked: boolean;
                }>;
                /**
                 * @private
                 * This field is private and should not be used, use `tag` instead.
                 */
                readonly [uniffiTypeNameSymbol]: "MindooError";
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            }, c: UniffiCursor): void;
            allocationSize(value: {
                readonly tag: MindooError_Tags.Failed;
                readonly inner: Readonly<{
                    reason: string;
                    kindName: string;
                    wait?: number;
                    attemptsLeft?: number;
                    isLocked: boolean;
                }>;
                /**
                 * @private
                 * This field is private and should not be used, use `tag` instead.
                 */
                readonly [uniffiTypeNameSymbol]: "MindooError";
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            }): number;
            lift(value: UniffiByteArray): {
                readonly tag: MindooError_Tags.Failed;
                readonly inner: Readonly<{
                    reason: string;
                    kindName: string;
                    wait?: number;
                    attemptsLeft?: number;
                    isLocked: boolean;
                }>;
                /**
                 * @private
                 * This field is private and should not be used, use `tag` instead.
                 */
                readonly [uniffiTypeNameSymbol]: "MindooError";
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            };
            lower(value: {
                readonly tag: MindooError_Tags.Failed;
                readonly inner: Readonly<{
                    reason: string;
                    kindName: string;
                    wait?: number;
                    attemptsLeft?: number;
                    isLocked: boolean;
                }>;
                /**
                 * @private
                 * This field is private and should not be used, use `tag` instead.
                 */
                readonly [uniffiTypeNameSymbol]: "MindooError";
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            }, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeOwnDevice: {
            readFromCursor(c: UniffiCursor): OwnDevice;
            writeIntoCursor(value: OwnDevice, c: UniffiCursor): void;
            allocationSize(value: OwnDevice): number;
            lift(value: UniffiByteArray): OwnDevice;
            lower(value: OwnDevice, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeReach: {
            readFromCursor(c: UniffiCursor): Reach;
            writeIntoCursor(value: Reach, c: UniffiCursor): void;
            allocationSize(value: Reach): number;
            lift(value: UniffiByteArray): Reach;
            lower(value: Reach, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeStorage: {
            readFromCursor(c: UniffiCursor): Storage;
            writeIntoCursor(value: Storage, c: UniffiCursor): void;
            allocationSize(value: Storage): number;
            lift(value: UniffiByteArray): Storage;
            lower(value: Storage, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeSyncProgress: {
            readFromCursor(c: UniffiCursor): SyncProgress;
            writeIntoCursor(value: SyncProgress, c: UniffiCursor): void;
            allocationSize(value: SyncProgress): number;
            lift(value: UniffiByteArray): SyncProgress;
            lower(value: SyncProgress, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeSyncResult: {
            readFromCursor(c: UniffiCursor): SyncResult;
            writeIntoCursor(value: SyncResult, c: UniffiCursor): void;
            allocationSize(value: SyncResult): number;
            lift(value: UniffiByteArray): SyncResult;
            lower(value: SyncResult, alloc: import("@ubjs/core").RustBufferAllocator): UniffiByteArray;
        };
        FfiConverterTypeSyncRun: FfiConverterObject<SyncRunLike>;
        FfiConverterTypeViewWalk: FfiConverterObject<ViewWalkLike>;
    };
}>;
export default _default;
