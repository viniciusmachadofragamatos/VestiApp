import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import TelaLogin from './telas/TelaLogin';
import { pegarTokenDoCelular, salvarTokenNoCelular } from './servicos/authService';

export default function App() {
  const [usuarioEstaLogado, setUsuarioEstaLogado] = useState(false);
  const [verificandoToken, setVerificandoToken] = useState(true);

  // Efeito executado ao abrir o App
  useEffect(() => {
    const verificarAcesso = async () => {
      try {
        const token = await pegarTokenDoCelular();
        if (token) {
          setUsuarioEstaLogado(true);
        }
      } catch (erro) {
        console.error("Erro ao verificar token inicial", erro);
      } finally {
        // Para de mostrar o carregamento inicial após a checagem
        setVerificandoToken(false);
      }
    };

    verificarAcesso();
  }, []);

  // Função para fazer Logout (apagar o token)
  const sairDoSistema = async () => {
    await salvarTokenNoCelular(''); // Limpa o token na memória
    setUsuarioEstaLogado(false);    // Atualiza o estado para voltar à tela de login
  };

  // 1. Se o app ainda estiver lendo a memória do celular, mostra um Spinner
  if (verificandoToken) {
    return (
      <View style={styles.containerCentralizado}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Verificando acesso...</Text>
      </View>
    );
  }

  // 2. Se o usuário NÃO estiver logado, mostra a tela de Login
  if (!usuarioEstaLogado) {
    return (
      <TelaLogin aoLogarComSucesso={() => setUsuarioEstaLogado(true)} />
    );
  }

  // 3. Se passou pelos IFs acima, o usuário está logado! Mostramos a tela principal.
  return (
    <View style={styles.containerLogado}>
      <Text style={styles.textoBemVindo}>Bem-vindo ao Sistema Interno!</Text>
      <Text style={styles.textoInfo}>Seu acesso foi validado com sucesso.</Text>

      <View style={styles.espacador}>
        <Button title="Sair do App" color="red" onPress={sairDoSistema} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerCentralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerLogado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoBemVindo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textoInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
  },
  espacador: {
    marginTop: 20,
    width: '100%',
  },
});