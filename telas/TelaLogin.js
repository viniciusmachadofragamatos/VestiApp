import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  ActivityIndicator, 
  Alert, 
  TouchableOpacity 
} from 'react-native';

// Importa o serviço de autenticação (Model)
import { fazerLogin, salvarTokenNoCelular } from '../servicos/authService';

export default function TelaLogin({ aoLogarComSucesso }) {
  // --- ViewModel: Estado e Lógica ---
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  const botaoEntrarPressionado = async () => {
    if (email === '' || senha === '') {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    setCarregando(true);
    try {
      // 1. Chama o Model para ir na API
      const tokenRecebido = await fazerLogin(email, senha);

      // 2. Salva o token localmente
      await salvarTokenNoCelular(tokenRecebido);

      // 3. Avisa o App que o login foi bem sucedido
      aoLogarComSucesso();
    } catch (erro) {
      Alert.alert("Erro ao entrar", erro.message);
    } finally {
      setCarregando(false);
    }
  };

  // --- View: Parte Visual ---
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Acesso ao Sistema</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true}
      />

      {carregando ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <TouchableOpacity style={styles.botao} onPress={botaoEntrarPressionado}>
          <Text style={styles.textoBotao}>Entrar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Estilos básicos para a View não ficar sobreposta à barra de status
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  botao: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});