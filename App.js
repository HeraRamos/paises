import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';

export default function App() {
  const [paisDigitado, setPaisDigitado] = useState('');
  const [pais, setPais] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function buscarPais() {
    if (paisDigitado.trim() === '') {
      setErro('Digite o nome de um país. Exemplo: brazil');
      setPais(null);
      return;
    }

    try {
      setCarregando(true);
      setErro('');
      setPais(null);

      const nomePais = paisDigitado.trim();
      const resposta = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(nomePais)}`
      );

      if (!resposta.ok) {
        throw new Error('País não encontrado');
      }

      const dados = await resposta.json();
      setPais(dados[0]);
    } catch (error) {
      setErro('Não foi possível encontrar esse país. Tente em inglês (ex: brazil, japan, france)');
    } finally {
      setCarregando(false);
    }
  }

  function formatarNumero(numero) {
    return Number(numero).toLocaleString('pt-BR');
  }

  function obterIdiomas() {
    if (!pais?.languages) return 'Não informado';
    return Object.values(pais.languages).join(', ');
  }

  function obterMoedas() {
    if (!pais?.currencies) return 'Não informado';

    return Object.values(pais.currencies)
      .map((moeda) => `${moeda.name} (${moeda.symbol || 'sem símbolo'})`)
      .join(', ');
  }

  function limparTudo() {
    setPaisDigitado('');
    setPais(null);
    setErro('');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Guia de Países</Text>
      <Text style={styles.subtitulo}>Busque um país e veja seus dados reais</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite em inglês. Ex: brazil"
        value={paisDigitado}
        onChangeText={setPaisDigitado}
        onSubmitEditing={buscarPais}
        returnKeyType="search"
      />

      <TouchableOpacity style={styles.botao} onPress={buscarPais}>
        <Text style={styles.textoBotao}>Buscar País</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoLimpar} onPress={limparTudo}>
        <Text style={styles.textoBotaoLimpar}>Limpar</Text>
      </TouchableOpacity>

      {carregando && <ActivityIndicator size="large" color="#2563EB" style={styles.loading} />}

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      {pais && (
        <View style={styles.card}>
          <Image source={{ uri: pais.flags.png }} style={styles.bandeira} />

          <Text style={styles.nomePais}>{pais.name.common}</Text>
          <Text style={styles.nomeOficial}>{pais.name.official}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.info}>Capital: {pais.capital ? pais.capital[0] : 'Não informado'}</Text>
            <Text style={styles.info}>Região: {pais.region}</Text>
            <Text style={styles.info}>Sub-região: {pais.subregion || 'Não informado'}</Text>
            <Text style={styles.info}>População: {formatarNumero(pais.population)}</Text>
            <Text style={styles.info}>Área: {formatarNumero(pais.area)} km²</Text>
            <Text style={styles.info}>Idiomas: {obterIdiomas()}</Text>
            <Text style={styles.info}>Moedas: {obterMoedas()}</Text>
            <Text style={styles.info}>
              Independente: {pais.independent ? 'Sim' : 'Não'}
            </Text>
            <Text style={styles.info}>
              Fuso horário: {pais.timezones?.[0] || 'Não informado'}
            </Text>
          </View>

          {pais.maps?.googleMaps && (
            <TouchableOpacity
              style={styles.botaoMapa}
              onPress={() => Linking.openURL(pais.maps.googleMaps)}
            >
              <Text style={styles.textoBotaoMapa}>📍 Abrir no Google Maps</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 8,
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 15,
    color: '#94A3B8',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 15,
  },

  botao: {
    width: '100%',
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 10,
  },

  botaoLimpar: {
    width: '100%',
    backgroundColor: '#64748B',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  textoBotaoLimpar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  loading: {
    marginTop: 30,
  },

  erro: {
    color: '#F87171',
    marginTop: 25,
    fontSize: 15,
    textAlign: 'center',
    backgroundColor: '#7F1D1D',
    padding: 14,
    borderRadius: 12,
    width: '100%',
  },

  card: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 22,
    marginTop: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 12,
  },

  bandeira: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
    borderRadius: 18,
    marginBottom: 20,
  },

  nomePais: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  nomeOficial: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 6,
    marginBottom: 25,
    textAlign: 'center',
    lineHeight: 20,
  },

  infoBox: {
    width: '100%',
    gap: 12,
  },

  info: {
    fontSize: 16,
    color: '#E2E8F0',
    backgroundColor: '#0F172A',
    padding: 14,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    textAlign: 'left',
  },

  botaoMapa: {
    marginTop: 25,
    backgroundColor: '#22C55E',
    paddingVertical: 15,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
  },

  textoBotaoMapa: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});