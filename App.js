import { StyleSheet, View ,Text, Image, ScrollView, TextInput} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView style={{width:'100%'}} contentContainerStyle={{alignItems:'center'}}>
      <View style={styles.cabecalho}>
      <Text style ={styles.textoCabecalho}> Ada Lovelace </Text>
      </View>
      <View style ={styles.hugc}>
      <Text style ={styles.hug}> Quem foi Ada Lovelace e quais foram suas contribuições para a ciência e tecnologia? </Text>
      
      </View>
   

    <Image 
    style={styles.imagem}
    source = {require('./assets/ada.jpg')}
    />

    <View style ={styles.textotudo}>
    <Text style ={styles.paragrafo1}> Augusta Ada Byron, atualmente conhecida como Ada Lovelace, foi uma matemática e escritora inglesa. Ao se envolver no projeto de Charles Babbage, desenvolveu um algoritmo para computar os valores de funções matemáticas, desse modo, sendo reconhecida como a primeira programadora da história.  </Text>
    <Text style ={styles.paragrafo2}> Ada nasceu em 10 de dezembro de 1815, sendo filha única e legítima do escritor e poeta Lorde Byron, o qual escreveu uma das versões de Don Juan e foi uma das figuras mais importantes do Romantismo. Quando Ada tinha apenas oito anos de idade, Byron, que havia se separado da esposa um mês após o nascimento de Ada, morreu doente durante a Guerra da Independência Grega. Sua mãe sempre procurou que a filha desenvolvesse interesse em matemática e lógica, como uma tentativa de evitar que Ada desenvolvesse a insanidade de Byron.</Text>
    <Text style ={styles.paragrafo3}> Durante sua juventude, por conta de seus talentos matemáticos, desenvolveu boas relações de trabalho e amizade com o matemático britânico Charles Babbage, tendo como foco principal o trabalho de Babbage sobre a Máquina Analítica. Entre 1842 e 1843, ela traduziu um artigo do engenheiro militar italiano Luigi Federico Menabrea sobre a máquina analítica e adicionou o que ela chamou de Anotações, em que, dentre essas notas, havia o algoritmo que foi considerado o primeiro programa de computador.

Lovelace abriu novos horizontes sobre a visão da capacidade dos computadores, enquanto outros, incluindo Babbage, focava apenas nas capacidades de realizar cálculos e processamentos de números. Com sua visão de “ciência poética”, ela buscou explorar como os indivíduos e a sociedade se conectam com a tecnologia, enxergando-a como uma ferramenta de colaboração que transcende a mera funcionalidade e abre espaço para novas formas de interação humana.

Ada Lovelace morreu em 27 de novembro de 1852, com apenas 36 anos de idade, em decorrência de um câncer de útero. </Text>
    </View>


   
    </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
  },
  textoCabecalho:{
    fontSize:40,
    color:'#060707',
    flex: 1,
    padding:30,
  },
  cabecalho:{
    backgroundColor:'#8a99ad',
    width:'50',
    height:70,
    borderRadius:10,
    justifyContent:"center",
    alignItems:'center',
    marginTop:10,
    
  },

  hugc: {
    width:'60%',
    justifyContent:"center",
    alignItems:'center',
  }, 
  hug: {
    backgroundColor:'#6b7d97',
    borderRadius:10,
    justifyContent:"center",
    alignItems:'center',
    marginTop:30,
    padding:15,
    fontSize: 30,
    
  },
  imagem: {
    width: 500,
    height: 300,
    marginTop: 20,
  },

  entrada:{
  width:"90%",
  height:50,
  backgroundColor:"#fff",
  borderRadius:12,
  paddingHorizontal:15,
  marginTop:15,
  borderWidth:1,
  borderColor:'#ccc',
  fontSize:16,
},

textotudo:{

padding: 30,
},

paragrafo1:{
  margin: 20,
  fontFamily: 'Roboto-Black',
  fontSize:20,
  backgroundColor:'#6b7d97',
  borderRadius: 17,
  padding: 20
},

paragrafo2:{
  margin: 20,
  fontFamily: 'Roboto-Black',
  fontSize:20,
  backgroundColor:'#6b7d97',
  borderRadius: 17,
  padding: 20
},

paragrafo3:{
  margin: 20,
  fontFamily: 'Roboto-Black',
  fontSize:20,
  backgroundColor:'#6b7d97',
  borderRadius: 17,
  padding: 20
},
})