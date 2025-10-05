import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {ScrollView, View} from 'react-native';
import CustomText from '../components/common/CustomText';
import {useCustomNavigation} from '../hooks/useCustomNavigation';

const TermsOfUse: React.FC = () => {
  const navigation = useCustomNavigation();
  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Pravila korišćenja" />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-6 px-6 pt-6 pb-4">
          {/* FIXME: dodati prave podatke */}
          {/* 1. NASLOV */}
          <CustomText className="text-xl font-bold text-suplementary-500">
            Uslovi korišćenja aplikacije za poručivanje hrane i namirnica "Svi
            Za Sto"
          </CustomText>

          {/* 2. UVOD I PRIHVATANJE USLOVA */}
          <CustomText className="text-lg font-bold  text-suplementary-500">
            1. Uvod i Prihvatanje Uslova
          </CustomText>

          <CustomText className="text-base text-suplementary-700 ">
            <CustomText className="font-bold">
              Korišćenjem mobilne aplikacije "[IME APLIKACIJE]"
            </CustomText>
            , pristajete na ove Uslove korišćenja, koji predstavljaju pravno
            obavezujući sporazum između Vas, kao Korisnika, i kompanije{' '}
            <CustomText className="font-bold">
              {' '}
              [IME KOMPANIJE] [Pravna forma, npr. DOO]
            </CustomText>
            , sa sedištem u{' '}
            <CustomText className="font-bold">[ADRESA, GRAD]</CustomText>, koja
            je vlasnik i pružalac ove usluge (dalje u tekstu: "Pružalac
            Usluge").
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Prihvatanjem ovih Uslova, bezuslovno se obavezujete da ćete se
            pridržavati svih pravila i uslova korišćenja, uključujući i:
          </CustomText>

          <View className="ml-4">
            <CustomText
              className="text-base text-suplementary-500"
              onPress={() => {
                navigation.navigate('PrivacyPolicy');
              }}>
              - Politiku privatnosti
            </CustomText>
          </View>

          {/* 3. DEFINICIJE */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            2. Definicije Pojedinih Izraza
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            •{' '}
            <CustomText className="font-bold text-suplementary-500">
              „Usluga“
            </CustomText>
            : Činjenje dostupnim Korisnicima aplikacije za poručivanje hrane i
            drugih proizvoda od partnerskih dobavljača.
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            •{' '}
            <CustomText className="font-bold text-suplementary-500">
              „Korisnik“
            </CustomText>
            : Bilo koja fizička osoba koja je registrovana i aktivni član
            partnerske organizacije, a koja koristi Uslugu.
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            •{' '}
            <CustomText className="font-bold text-suplementary-500">
              „Partnerska Organizacija“
            </CustomText>
            : Pravno lice sa kojim Pružalac Usluge ima važeći ugovor o saradnji,
            čiji članovi imaju pravo na korišćenje Usluge.
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            •{' '}
            <CustomText className="font-bold text-suplementary-500">
              „Dobavljač“
            </CustomText>
            : Partnersko pravno lice od kojeg Korisnik poručuje proizvode putem
            Usluge.
          </CustomText>

          {/* 4. USLOVI KORIŠĆENJA I STATUS ČLANSTVA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            3. Uslovi Korišćenja i Status Članstva
          </CustomText>

          <CustomText className="text-base font-bold text-suplementary-700">
            3.1. Obavezna Registracija i Članstvo
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Korišćenje Usluge je rezervisano isključivo za Korisnike koji su{' '}
            <CustomText className="font-bold text-suplementary-500">
              registrovani i aktivni članovi
            </CustomText>{' '}
            Partnerskih Organizacija. Pružalac Usluge zadržava pravo provere
            statusa članstva.
          </CustomText>

          <CustomText className="text-base font-bold text-suplementary-700">
            3.2. Poreklo Proizvoda i Model Cene
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Svi proizvodi koji se poručuju putem aplikacije su isključivo od
            partnerskih Dobavljača. Pružalac Usluge obezbeđuje proizvode{' '}
            <CustomText className="font-bold text-suplementary-500">
              bez dodate trgovinske marže
            </CustomText>{' '}
            (za lične i nekomercijalne svrhe Korisnika). Cene proizvoda određuje
            isključivo Dobavljač.
          </CustomText>

          {/* 5. USLOVI ČLANARINE I PLAĆANJA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            4. Uslovi Članarine i Plaćanja
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Pristup Usluzi uslovljen je plaćanjem mesečne ili godišnje
            članarine.
          </CustomText>

          <CustomText className="text-base font-bold text-suplementary-700">
            4.1. Modeli Plaćanja Članarine
          </CustomText>
          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Plaćanje organizacije:
              </CustomText>{' '}
              Za Korisnike čija Partnerska Organizacija ima poseban ugovor,
              troškove članarine snosi Organizacija.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Individualno Plaćanje:
              </CustomText>{' '}
              Za ostale korisnike, članarina se plaća samostalno{' '}
              <CustomText className="font-bold">karticom (online)</CustomText>{' '}
              ili{' '}
              <CustomText className="font-bold">
                pouzećem prilikom prve porudžbine
              </CustomText>{' '}
              u datom mesecu.
            </CustomText>
          </View>

          {/* 6. PORUČIVANJE, DOSTAVA I OTKAZIVANJE */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            5. Poručivanje, Dostava i Otkazivanje
          </CustomText>

          <CustomText className="text-base font-bold text-suplementary-700">
            5.1. Mesto Dostave
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Dostava se vrši na kućnu adresu Korisnika ili, zavisno od dogovora
            sa predstavnicima Partnerske Organizacije, na adresu Organizacije.
          </CustomText>

          <CustomText className="text-base font-bold text-suplementary-700">
            5.2. Otkazivanje Porudžbine
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Korisnik može otkazati porudžbinu do{' '}
            <CustomText className="font-bold text-suplementary-500">
              isteka 1h od momenta potvrđivanja porudžbine
            </CustomText>
            . Nakon tog roka, otkazivanje nije moguće.
          </CustomText>

          {/* 7. INTELEKTUALNA SVOJINA I AUTORSKA PRAVA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            6. Intelektualna Svojina
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Svi zaštićeni znakovi, logotipi, tekstovi i grafike dostupni u
            aplikaciji su vlasništvo kompanije{' '}
            <CustomText className="font-bold">[IME KOMPANIJE]</CustomText> ili
            trećih lica. Njihova neovlašćena upotreba, umnožavanje,
            reprodukovanje ili distribuiranje bez prethodne pisane saglasnosti
            Pružaoca Usluge je{' '}
            <CustomText className="font-bold text-suplementary-500">
              zabranjena
            </CustomText>
            .
          </CustomText>

          {/* 8. ODGOVORNOST */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            7. Odgovornost i Ograničenje Garancije
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Pružalac Usluge nije direktno odgovoran za{' '}
            <CustomText className="font-bold text-suplementary-500">
              kvalitet, ispravnost ili rok trajanja samih proizvoda
            </CustomText>
            . Za to je primarno odgovoran Dobavljač. Pružalac Usluge ne
            garantuje neprekidno pružanje Usluge i ne odgovara za štetu nastalu
            usled tehničkih smetnji, virusa ili uzroka van njene kontrole.
          </CustomText>

          {/* 9. ZAVRŠNE ODREDBE */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            8. Pravo na Promenu Uslova korišćenja i Zakon
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            <CustomText className="font-bold">[IME KOMPANIJE]</CustomText>{' '}
            zadržava pravo da u bilo kom trenutku promeni ove Uslove korišćenja,
            bez prethodne najave. Promene stupaju na snagu u trenutku
            objavljivanja.
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Na sve sporove primenjivaće se zakon{' '}
            <CustomText className="font-bold">Republike Srbije</CustomText>, a
            nadležnost ima sud u{' '}
            <CustomText className="font-bold text-suplementary-500">
              [GRAD]
            </CustomText>
            .
          </CustomText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TermsOfUse;
