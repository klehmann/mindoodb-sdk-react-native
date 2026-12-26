import { useMemo, useState } from 'react';
import {
  ActivityIndicator, Button, FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, useColorScheme, View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { contains, field, type Query } from 'mindoodb-react-native';
import { useQuery } from 'mindoodb-react-native/react';
import { useTenant, type Note } from './notes';

export default function App() {
  const colors = useColors();
  const tenant = useTenant();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, { backgroundColor: colors.back }]}>
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Text style={[styles.title, { color: colors.text }]}>Notes</Text>
          {tenant.problem !== '' && (
            <View style={styles.row}>
              <Text style={[styles.grow, { color: colors.bad }]}>{tenant.problem}</Text>
              <Button title="OK" onPress={tenant.forget} />
            </View>
          )}
          {tenant.stage === 'loading' && <ActivityIndicator style={styles.grow} />}
          {tenant.stage === 'setup' && <Setup {...tenant} />}
          {tenant.stage === 'waiting' && (
            <Text style={[styles.note, { color: colors.text }]}>Waiting for the administrator. Compare this code: {tenant.code}</Text>
          )}
          {tenant.stage === 'notes' && <Notes {...tenant} />}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Setup({ create, join }: ReturnType<typeof useTenant>) {
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  return (
    <View>
      <Field value={name} onChangeText={setName} placeholder="Your name and organization, Anna Smith/Acme" />
      <Button title="Start on this device" disabled={!name} onPress={() => create(name)} />
      <Field value={link} onChangeText={setLink} placeholder="Invitation link" />
      <Button title="Ask to join" disabled={!name || !link} onPress={() => join(link.trim(), name)} />
    </View>
  );
}

const byTitle = [{ field: 'done' }, { field: 'title' }];

function Notes({ notes, status, author, approved, deviceCode, devices, decide, run }: ReturnType<typeof useTenant>) {
  const colors = useColors();
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const query = useMemo<Query>(() => ({ sortBy: byTitle, filter: search ? contains(field('title'), search) : undefined }), [search]);
  const { rows, loading, error } = useQuery<Note>(notes, query);
  const add = () => {
    if (!title.trim()) return;
    run(() => notes!.create({ title: title.trim(), done: false, author }));
    setTitle('');
  };
  return (
    <View style={styles.grow}>
      <Field value={search} onChangeText={setSearch} placeholder="Search" />
      {!approved && <Text style={[styles.note, { color: colors.text }]}>Approve this device on your other one: {deviceCode}</Text>}
      {devices.map((d) => (
        <View key={d.id} style={styles.row}>
          <Text style={[styles.grow, { color: colors.text }]}>
            Is {d.label} yours? {d.code}
          </Text>
          <Button title="Approve" onPress={() => decide(d, true)} />
          <Button title="No" onPress={() => decide(d, false)} />
        </View>
      ))}
      {error !== undefined && <Text style={[styles.note, { color: colors.bad }]}>{String(error)}</Text>}
      <FlatList
        style={styles.grow}
        keyboardShouldPersistTaps="handled"
        data={rows}
        keyExtractor={(n) => n.id}
        ListEmptyComponent={loading ? undefined : <Text style={[styles.note, { color: colors.dim }]}>No notes</Text>}
        renderItem={({ item: { id, fields } }) => (
          <View style={styles.row}>
            <Pressable
              style={[styles.grow, styles.item]}
              accessibilityRole="checkbox"
              accessibilityLabel={fields.title}
              accessibilityState={{ checked: fields.done }}
              onPress={() => run(() => notes!.update(id, { done: !fields.done }))}
            >
              <Text style={{ color: colors.text }}>{fields.done ? '☑' : '☐'}</Text>
              <View>
                <Text style={[styles.name, { color: colors.text }]}>{fields.title}</Text>
                <Text style={{ color: colors.dim }}>{fields.author}</Text>
              </View>
            </Pressable>
            <Button title="Delete" onPress={() => run(() => notes!.delete(id))} />
          </View>
        )}
      />
      {status !== '' && <Text style={[styles.note, { color: colors.dim }]}>{status}</Text>}
      <Field value={title} onChangeText={setTitle} placeholder="New note" onSubmitEditing={add} submitBehavior="submit" editable={approved} />
    </View>
  );
}

function Field(props: React.ComponentProps<typeof TextInput>) {
  const colors = useColors();
  return (
    <TextInput
      style={[styles.field, { color: colors.text, borderColor: colors.dim }]}
      placeholderTextColor={colors.dim}
      accessibilityLabel={props.placeholder}
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
    />
  );
}

const light = { back: '#fff', text: '#1c1b1f', dim: '#6b6a72', bad: '#b3261e' };
const dark = { back: '#141318', text: '#e6e1e9', dim: '#9a979f', bad: '#f2b8b5' };
const useColors = () => (useColorScheme() === 'dark' ? dark : light);

const styles = StyleSheet.create({
  screen: { flex: 1 },
  grow: { flex: 1 },
  title: { fontSize: 28, fontWeight: '600', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  name: { fontSize: 17 },
  note: { padding: 16 },
  field: { borderWidth: 1, borderRadius: 8, padding: 12, margin: 16, marginBottom: 8, fontSize: 16 },
});
