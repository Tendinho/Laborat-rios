import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Alert 
} from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [displayText, setDisplayText] = useState('');
  const [showDisplay, setShowDisplay] = useState(false);

  const handleSend = () => {
    if (inputText.trim() === '') {
      Alert.alert('Atenção', 'Por favor, digite algo antes de enviar!');
      return;
    }
    
    setDisplayText(inputText);
    setShowDisplay(true);
    setInputText('');
  };

  const handleBack = () => {
    setShowDisplay(false);
  };

  // TELA DE EXIBIÇÃO DA MENSAGEM
  if (showDisplay) {
    const wordCount = displayText.trim() ? displayText.trim().split(/\s+/).length : 0;
    
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Mensagem Recebida</Text>
        
        <ScrollView style={styles.messageContainer}>
          <Text style={styles.messageText}>{displayText}</Text>
        </ScrollView>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>📊 Caracteres: {displayText.length}</Text>
          <Text style={styles.infoText}>📝 Palavras: {wordCount}</Text>
        </View>
        
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        
        <StatusBar style="auto" />
      </View>
    );
  }

  // TELA PRINCIPAL COM INPUT
  return (
    <View style={styles.container}>
      
      <TextInput
        style={styles.input}
        placeholder="Digite sua mensagem aqui..."
        placeholderTextColor="#999"
        value={inputText}
        onChangeText={setInputText}
        multiline
        numberOfLines={4}
        maxLength={500}
      />
      
      <Text style={styles.charCount}>
        {inputText.length}/500 caracteres
      </Text>
      
      <TouchableOpacity
        style={[
          styles.button,
          inputText.trim() === '' && styles.buttonDisabled
        ]}
        onPress={handleSend}
        disabled={inputText.trim() === ''}
      >
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181818ff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333',
  },
  input: {
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: 10,
    color: '#333',
  },
  charCount: {
    textAlign: 'right',
    color: '#666',
    marginBottom: 30,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#00ff51ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  messageContainer: {
    flex: 1,
    backgroundColor: '#272626ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#ffffffff',
  },
  infoContainer: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoText: {
    fontSize: 15,
    color: '#1565C0',
    marginBottom: 6,
    fontWeight: '500',
  },
  backButton: {
    backgroundColor: '#04f919ff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});