import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [journalText, setJournalText] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.promptText}>What is something you've been thinking about today?</Text>
        <TextInput
          style={styles.textInput}
          multiline={true}
          placeholder="Start writing your journal entry..."
          placeholderTextColor="#666666"
          value={journalText}
          onChangeText={setJournalText}
          textAlignVertical="top"
        />
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 60,
  },
  promptText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'left',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#2d2d44',
    color: '#ffffff',
    fontSize: 18,
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3d3d5c',
  },
});
