// ============================================================
// ARQUIVO: LoginScreen.js
// DESCRIÇÃO: Tela de login do app VESTI — Loja de Moda
// TECNOLOGIA: React Native com Expo
// COMO USAR: Importe este arquivo no seu Stack Navigator
// ============================================================
 
// Importa ferramentas do React necessárias para criar o componente
// "useState" permite guardar e atualizar valores na tela (ex: o que o usuário digitou)
import React, { useState } from 'react';
 
// Importa os componentes visuais do React Native
// Cada nome aqui é um "tijolo" de tela: View = caixa, Text = texto, etc.
import {
  View,           // Caixa invisível que organiza outros elementos (como uma <div> no HTML)
  Text,           // Exibe texto na tela
  TextInput,      // Campo de texto onde o usuário digita
  TouchableOpacity, // Botão que reage ao toque (fica levemente opaco ao clicar)
  StyleSheet,     // Ferramenta para criar estilos (parecido com CSS)
  SafeAreaView,   // Evita que o conteúdo fique atrás da câmera ou notch do celular
  KeyboardAvoidingView, // Faz a tela subir quando o teclado aparece
  Platform,       // Detecta se o app está rodando no iOS ou Android
  StatusBar,      // Controla a barra de status do celular (hora, bateria, etc.)
  Alert,          // Exibe uma caixa de alerta nativa do sistema
} from 'react-native';
 
// ============================================================
// COMPONENTE PRINCIPAL
// Uma função que retorna o visual da tela de Login
// "navigation" é recebido automaticamente pelo React Navigation
// e permite navegar para outras telas
// ============================================================
export default function LoginScreen({ navigation }) {
 
  // --- ESTADOS (memória temporária da tela) ---
 
  // Guarda o e-mail que o usuário está digitando
  // email = valor atual | setEmail = função para atualizar o valor
  const [email, setEmail] = useState('');
 
  // Guarda a senha digitada pelo usuário
  const [senha, setSenha] = useState('');
 
  // Controla se a senha está visível ou oculta (olhinho)
  // false = senha oculta (padrão)
  const [senhaVisivel, setSenhaVisivel] = useState(false);
 
 
  // --- FUNÇÕES ---
 
  // Chamada quando o usuário aperta "Entrar"
  // Por enquanto só valida os campos — aqui você conectaria com sua API depois
  const handleLogin = () => {
 
    // Verifica se os dois campos foram preenchidos
    // .trim() remove espaços em branco no início e no fim
    if (!email.trim() || !senha.trim()) {
      // Exibe um alerta nativo se algum campo estiver vazio
      Alert.alert('Atenção', 'Preencha e-mail e senha para continuar.');
      return; // Para aqui, não executa o resto da função
    }
 
    // Se tudo estiver ok, navega para a tela principal do app
    // 'Home' deve ser o nome da rota cadastrada no seu Navigator
    navigation.navigate('Home');
  };
 
  // Chamada quando o usuário aperta "Continuar com Google"
  // Aqui você integraria o Expo Google Auth depois
  const handleGoogle = () => {
    Alert.alert('Em breve', 'Login com Google será ativado em breve!');
  };
 
 
  // --- ESTRUTURA VISUAL DA TELA ---
  // O "return" define tudo que aparece na tela
  return (
 
    // SafeAreaView garante que o conteúdo não fica atrás do notch/câmera
    // "flex: 1" faz a tela ocupar toda a altura disponível
    <SafeAreaView style={estilos.telaSegura}>
 
      {/* Deixa a barra de status com ícones escuros (visível em fundo claro) */}
      <StatusBar barStyle="dark-content" backgroundColor="#FAF9F7" />
 
      {/* KeyboardAvoidingView empurra a tela para cima quando o teclado aparece */}
      {/* behavior muda de acordo com o sistema: iOS usa "padding", Android usa "height" */}
      <KeyboardAvoidingView
        style={estilos.teclado}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
 
        {/* View principal que contém todo o conteúdo da tela */}
        <View style={estilos.container}>
 
 
          {/* ===== ÁREA DA MARCA ===== */}
          <View style={estilos.areaMarca}>
 
            {/* Ícone/logo da loja */}
            <View style={estilos.logoContainer}>
              {/* Texto "V" como símbolo da marca — você pode trocar por uma imagem real */}
              <Text style={estilos.logoLetra}>V</Text>
            </View>
 
            {/* Nome da loja */}
            <Text style={estilos.nomeMarca}>VESTI</Text>
 
            {/* Slogan abaixo do nome */}
            <Text style={estilos.slogan}>moda & estilo</Text>
 
          </View>
 
 
          {/* ===== SUBTÍTULO ===== */}
          {/* Instrução para o usuário */}
          <Text style={estilos.subtitulo}>Entre com sua conta para continuar</Text>
 
 
          {/* ===== CAMPO DE E-MAIL ===== */}
          <View style={estilos.grupoInput}>
 
            {/* Rótulo acima do campo */}
            <Text style={estilos.rotulo}>E-mail</Text>
 
            {/* Caixa do campo com borda */}
            <View style={estilos.campoContainer}>
 
              {/* TextInput é o campo de digitação */}
              <TextInput
                style={estilos.campo}
                placeholder="seu@email.com"       // Texto de sugestão quando vazio
                placeholderTextColor="#BBBBBB"    // Cor do texto de sugestão
                value={email}                     // Valor atual (controlado pelo estado)
                onChangeText={setEmail}           // Atualiza o estado a cada tecla digitada
                keyboardType="email-address"      // Abre teclado com @ e .com no celular
                autoCapitalize="none"             // Desativa maiúscula automática
                autoCorrect={false}               // Desativa autocorreção
              />
            </View>
          </View>
 
 
          {/* ===== CAMPO DE SENHA ===== */}
          <View style={estilos.grupoInput}>
 
            <Text style={estilos.rotulo}>Senha</Text>
 
            {/* "row" alinha campo e ícone na mesma linha */}
            <View style={[estilos.campoContainer, estilos.campoRow]}>
 
              <TextInput
                style={[estilos.campo, { flex: 1 }]} // flex:1 faz o campo ocupar o espaço restante
                placeholder="••••••••"
                placeholderTextColor="#BBBBBB"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!senhaVisivel} // true = oculta a senha | false = mostra
              />
 
              {/* Botão do "olhinho" para mostrar/ocultar senha */}
              <TouchableOpacity
                onPress={() => setSenhaVisivel(!senhaVisivel)} // Inverte o estado ao clicar
                style={estilos.botaoOlho}
              >
                {/* Mostra ícone diferente dependendo se a senha está visível */}
                <Text style={estilos.iconeOlho}>
                  {senhaVisivel ? '🙈' : '👁'}
                </Text>
              </TouchableOpacity>
 
            </View>
          </View>
 
 
          {/* ===== ESQUECI MINHA SENHA ===== */}
          {/* Alinhado à direita com "alignSelf: flex-end" */}
          <TouchableOpacity
            onPress={() => navigation.navigate('EsqueciSenha')} // Navega para outra tela
            style={estilos.linkEsqueci}
          >
            <Text style={estilos.textoEsqueci}>Esqueci minha senha</Text>
          </TouchableOpacity>
 
 
          {/* ===== BOTÃO ENTRAR ===== */}
          <TouchableOpacity
            style={estilos.botaoPrimario}
            onPress={handleLogin} // Chama a função de login definida lá em cima
            activeOpacity={0.85}  // Opacidade ao pressionar (0 = transparente, 1 = sem efeito)
          >
            <Text style={estilos.textoBotaoPrimario}>ENTRAR</Text>
          </TouchableOpacity>
 
 
          {/* ===== DIVISOR "ou" ===== */}
          <View style={estilos.divisor}>
            <View style={estilos.linhaDivisor} /> {/* Linha da esquerda */}
            <Text style={estilos.textoDivisor}>ou</Text>
            <View style={estilos.linhaDivisor} /> {/* Linha da direita */}
          </View>
 
 
          {/* ===== BOTÃO GOOGLE ===== */}
          <TouchableOpacity
            style={estilos.botaoGoogle}
            onPress={handleGoogle}
            activeOpacity={0.85}
          >
            {/* Letra "G" estilizada como referência ao Google */}
            <Text style={estilos.iconeGoogle}>G</Text>
            <Text style={estilos.textoBotaoGoogle}>Continuar com Google</Text>
          </TouchableOpacity>
 
 
          {/* ===== LINK DE CADASTRO ===== */}
          {/* Fica na parte inferior da tela */}
          <View style={estilos.rodape}>
            <Text style={estilos.textoRodape}>Não tem uma conta? </Text>
 
            {/* Ao pressionar, navega para a tela de cadastro */}
            <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
              <Text style={estilos.linkCadastro}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
 
 
        </View>
        {/* Fim do container principal */}
 
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
 
 
// ============================================================
// ESTILOS
// StyleSheet.create organiza todos os estilos do componente
// Similar ao CSS, mas escrito em JavaScript (camelCase)
// Exemplo: font-size → fontSize | background-color → backgroundColor
// ============================================================
const estilos = StyleSheet.create({
 
  // Ocupa toda a tela e define a cor de fundo geral
  telaSegura: {
    flex: 1,
    backgroundColor: '#FAF9F7', // Branco levemente acinzentado (mais elegante que branco puro)
  },
 
  // Ocupa o espaço disponível (necessário para o KeyboardAvoidingView funcionar)
  teclado: {
    flex: 1,
  },
 
  // Caixa principal: centraliza o conteúdo e adiciona espaçamento lateral
  container: {
    flex: 1,
    paddingHorizontal: 32, // Margem interna esquerda e direita
    paddingTop: 20,
    paddingBottom: 32,
    justifyContent: 'center', // Centraliza verticalmente quando o conteúdo é pequeno
  },
 
  // Área da marca no topo: centraliza logo, nome e slogan
  areaMarca: {
    alignItems: 'center', // Centraliza horizontalmente
    marginBottom: 28,
  },
 
  // Quadrado escuro que contém a letra do logo
  logoContainer: {
    width: 56,
    height: 56,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
 
  // Letra dentro do logo
  logoLetra: {
    color: '#FAF9F7',
    fontSize: 28,
    fontWeight: '700',
  },
 
  // Nome da loja em letras grandes e espaçadas
  nomeMarca: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: 8, // Espaçamento entre letras (deixa mais elegante)
    marginBottom: 4,
  },
 
  // Slogan em letras pequenas e acinzentadas
  slogan: {
    fontSize: 11,
    color: '#999999',
    letterSpacing: 2,
    textTransform: 'uppercase', // Converte para maiúsculas automaticamente
  },
 
  // Texto de instrução centralizado
  subtitulo: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 24,
  },
 
  // Espaçamento entre cada grupo de campo (rótulo + input)
  grupoInput: {
    marginBottom: 14,
  },
 
  // Texto pequeno acima do campo (ex: "E-mail", "Senha")
  rotulo: {
    fontSize: 10,
    color: '#999999',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontWeight: '500',
    marginBottom: 6,
  },
 
  // Borda que envolve o campo de digitação
  campoContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    justifyContent: 'center',
  },
 
  // Quando tem ícone ao lado: alinha na mesma linha
  campoRow: {
    flexDirection: 'row', // "row" = lado a lado | "column" = empilhado (padrão)
    alignItems: 'center',
  },
 
  // Estilo do TextInput em si (sem bordas, o container já tem)
  campo: {
    fontSize: 14,
    color: '#1A1A1A',
    height: 50, // Mesma altura do container para garantir alinhamento
  },
 
  // Área clicável do ícone de visibilidade da senha
  botaoOlho: {
    padding: 8,
  },
 
  // Ícone do olhinho
  iconeOlho: {
    fontSize: 16,
  },
 
  // Botão de "Esqueci minha senha" alinhado à direita
  linkEsqueci: {
    alignSelf: 'flex-end', // Empurra o elemento para a direita
    marginBottom: 22,
    marginTop: 2,
  },
 
  // Texto do link de esqueci minha senha
  textoEsqueci: {
    fontSize: 12,
    color: '#888888',
  },
 
  // Botão principal preto "Entrar"
  botaoPrimario: {
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
 
  // Texto branco dentro do botão Entrar
  textoBotaoPrimario: {
    color: '#FAF9F7',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 2,
  },
 
  // Linha com "ou" no meio
  divisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 10, // Espaço entre os elementos (funciona no Expo/RN mais recente)
  },
 
  // Cada uma das duas linhas do divisor
  linhaDivisor: {
    flex: 1,          // Ocupa todo o espaço disponível
    height: 0.5,
    backgroundColor: '#E0E0E0',
  },
 
  // Texto "ou" entre as linhas
  textoDivisor: {
    fontSize: 12,
    color: '#AAAAAA',
  },
 
  // Botão branco do Google com borda fina
  botaoGoogle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    marginBottom: 28,
    gap: 10,
  },
 
  // "G" estilizado para representar o Google
  iconeGoogle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4', // Azul oficial do Google
  },
 
  // Texto dentro do botão Google
  textoBotaoGoogle: {
    fontSize: 13,
    color: '#333333',
    fontWeight: '400',
  },
 
  // Linha de rodapé com o link de cadastro
  rodape: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
 
  // Texto cinza "Não tem uma conta?"
  textoRodape: {
    fontSize: 12,
    color: '#AAAAAA',
  },
 
  // "Cadastre-se" sublinhado e escuro
  linkCadastro: {
    fontSize: 12,
    color: '#1A1A1A',
    fontWeight: '600',
    textDecorationLine: 'underline', // Sublinhado
  },
 
});