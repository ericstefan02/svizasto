import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {Linking, ScrollView, View} from 'react-native';
import CustomText from '../components/common/CustomText';
import Toast from 'react-native-toast-message';

const PrivacyPolicy: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Politika privatnosti" />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-6 px-6 pt-6 pb-4">
          {/* NASLOV */}
          <CustomText className="text-xl font-bold text-suplementary-500">
            Politika Privatnosti aplikacije "Svi Za Sto"
          </CustomText>

          <CustomText className="text-base text-suplementary-700">
            Ova Politika Privatnosti objašnjava kako{' '}
            <CustomText className="font-bold">
              Udruženje Srem Naša Kuća
            </CustomText>{' '}
            ("mi", "naš" ili "nas") prikuplja, koristi, deli i štiti vaše lične
            podatke prilikom korišćenja naše aplikacije. Vaša privatnost nam je
            važna i obavezujemo se da zaštitimo vaše lične podatke u skladu sa
            važećim zakonima o zaštiti podataka, uključujući{' '}
            <CustomText className="font-bold text-suplementary-500">
              Opštu uredbu o zaštiti podataka (GDPR)
            </CustomText>
            .
          </CustomText>

          {/* 1. KOJE PODATKE PRIKUPLJAMO? */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            1. Koje podatke prikupljamo?
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Možemo prikupljati sledeće vrste ličnih podataka:
          </CustomText>

          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Kontakt informacije:
              </CustomText>{' '}
              vaše ime, email adresa, broj telefona.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o nalogu:
              </CustomText>{' '}
              korisničko ime, lozinka, i podaci potrebni za kreiranje
              korisničkog naloga.
            </CustomText>

            {/* NOVI DEO - REGISTARSKI BROJ */}
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o članstvu i verifikaciji:
              </CustomText>{' '}
              naziv Partnerske organizacije, status članstva i, ukoliko
              pripadate organizaciji "Udruženje penzionerski servis", vaš{' '}
              <CustomText className="font-bold">
                registarski broj (jedinstveni broj korisnika)
              </CustomText>{' '}
              neophodan za verifikaciju i plaćanje članarine.
            </CustomText>

            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o porudžbini i dostavi:
              </CustomText>{' '}
              adresa dostave (kućna adresa ili adresa Partnerske Organizacije),
              detalji poručenih proizvoda i vreme dostave.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o plaćanju:
              </CustomText>{' '}
              kada izvršavate transakcije (npr. plaćanje članarine karticom ili
              evidencija plaćanja pouzećem), prikupljamo podatke o transakciji.
              Podaci o platnoj kartici se{' '}
              <CustomText className="font-bold text-suplementary-500">
                ne čuvaju kod nas
              </CustomText>
              , već ih obrađuje bezbedan sistem treće strane.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o korišćenju:
              </CustomText>{' '}
              IP adresa, uređaj, pregledane stranice, trajanje sesije i drugi
              tehnički podaci.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Podaci o komunikaciji:
              </CustomText>{' '}
              sve informacije koje nam pošaljete putem emaila ili drugih
              komunikacionih kanala.
            </CustomText>
          </View>

          {/* 2. KAKO KORISTIMO PODATKE? */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            2. Kako koristimo vaše podatke?
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Podatke koje prikupljamo koristimo u sledeće svrhe:
          </CustomText>

          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              • Da bismo omogućili korišćenje aplikacije i proverili status
              članstva.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Da bismo{' '}
              <CustomText className="font-bold text-suplementary-500">
                obradili porudžbine i izvršili dostavu
              </CustomText>{' '}
              na odabranu adresu.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Da bismo obradili transakcije i naplatili članarinu u skladu sa
              dogovorenim modelom (organizacija ili individualno plaćanje).
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Da bismo vam pružili podršku i odgovorili na vaša pitanja.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Da bismo unapredili funkcionalnost aplikacije putem analize
              podataka.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Da bismo vas obavestili o novostima i promocijama, uz vašu
              saglasnost.
            </CustomText>
          </View>

          {/* 3. PRAVNI OSNOVI */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            3. Pravni osnovi za obradu podataka
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Obrađujemo vaše podatke samo kada postoji pravni osnov za to:
          </CustomText>

          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              • <CustomText className="font-bold">Izvršenje ugovora</CustomText>
              : Neophodno za pružanje usluga poručivanja i obrade članarine.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • <CustomText className="font-bold">Vaš pristanak</CustomText>,
              kada je potreban (npr. za marketing).
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                Poštovanje zakonskih obaveza
              </CustomText>
              .
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                Naš legitimni interes
              </CustomText>{' '}
              (poboljšanje usluga, bezbednost).
            </CustomText>
          </View>

          {/* 4. KAKO DELIMO PODATKE? */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            4. Kako delimo vaše podatke?
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Vaše lične podatke možemo deliti sa trećim stranama u sledećim
            situacijama:
          </CustomText>

          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Sa Dobavljačima:
              </CustomText>{' '}
              Delimo isključivo{' '}
              <CustomText className="font-bold">neophodne podatke</CustomText>{' '}
              (adresu dostave, kontakt telefon, detalje porudžbine) kako bi
              Dobavljač mogao da izvrši ugovor (isporuku).
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Sa našim pružaocima usluga:
              </CustomText>{' '}
              Hosting servisi, pružaoci plaćanja i analitičke platforme, koji
              pomažu u obradi podataka.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold text-suplementary-500">
                Sa Partnerskim Organizacijama:
              </CustomText>{' '}
              Delimo minimalne podatke (npr. registarski broj){' '}
              <CustomText className="font-bold">
                samo u svrhu verifikacije članstva
              </CustomText>{' '}
              i dogovora oko plaćanja članarine.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                U skladu sa zakonom:
              </CustomText>{' '}
              Ako to zahteva zakon, ili radi zaštite naših prava.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                U slučaju spajanja ili akvizicije
              </CustomText>
              , vaši podaci mogu biti preneti novom vlasniku.
            </CustomText>
          </View>

          {/* 5. ZAŠTITA PODATAKA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            5. Zaštita vaših podataka
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Primenjujemo tehničke, organizacione i administrativne mere kako
            bismo zaštitili vaše lične podatke od neovlašćenog pristupa,
            gubitka, zloupotrebe ili otkrivanja. Redovno ažuriramo naše
            sigurnosne protokole kako bismo osigurali maksimalnu zaštitu.
          </CustomText>

          {/* 6. VAŠA PRAVA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            6. Vaša prava
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Prema zakonima o zaštiti podataka, imate sledeća prava:
          </CustomText>
          <View className="ml-4">
            <CustomText className="text-base text-suplementary-700">
              • <CustomText className="font-bold">Pravo na pristup:</CustomText>{' '}
              Možete zatražiti kopiju podataka.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">Pravo na ispravku:</CustomText>{' '}
              Ako su vaši podaci netačni, možete zatražiti njihovu ispravku.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">Pravo na brisanje:</CustomText>{' '}
              Možete zatražiti brisanje vaših podataka pod određenim uslovima.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                Pravo na ograničenje obrade:
              </CustomText>{' '}
              Možete zatražiti ograničenje obrade vaših podataka.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">
                Pravo na prenosivost:
              </CustomText>{' '}
              Možete zatražiti da vam se vaši podaci dostave u prenosivom
              formatu.
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              •{' '}
              <CustomText className="font-bold">Pravo na prigovor:</CustomText>{' '}
              Možete prigovoriti na obradu vaših podataka.
            </CustomText>
          </View>

          {/* 7. ZADRŽAVANJE PODATAKA */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            7. Zadržavanje podataka
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Vaše podatke zadržavamo onoliko dugo koliko je potrebno za
            ispunjavanje svrhe za koje su prikupljeni (npr. za održavanje
            aktivnog članstva i obradu transakcija), osim ako zakon ne zahteva
            drugačije.
          </CustomText>

          {/* 8. PROMENE OVE POLITIKE */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            8. Promene ove Politike Privatnosti
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Možemo povremeno ažurirati ovu Politiku Privatnosti. Sve promene će
            biti objavljene u aplikaciji. Savetujemo vam da redovno pregledate
            ovu politiku.
          </CustomText>

          {/* 9. KONTAKT */}
          <CustomText className="text-lg font-bold text-suplementary-500">
            9. Kontakt
          </CustomText>
          <CustomText className="text-base text-suplementary-700">
            Ako imate pitanja u vezi sa ovom Politikom Privatnosti, možete nas
            kontaktirati putem:
          </CustomText>
          <View className="ml-4">
            <CustomText
              className="text-base text-suplementary-700"
              onPress={async () => {
                try {
                  await Linking.openURL('mailto:svizastodev@gmail.com');
                } catch {
                  Toast.show({
                    type: 'error',
                    text1: 'Greška',
                    text2:
                      'Nije moguće otvoriti mail aplikaciju. Proverite da li je ispravno podešena.',
                  });
                }
              }}>
              • Email:{' '}
              <CustomText className="font-bold">
                svizastodev@gmail.com
              </CustomText>
            </CustomText>
            {/* <CustomText className="text-base text-suplementary-700">
              • Telefon:{' '}
              <CustomText className="font-bold">[BROJ TELEFONA]</CustomText>
            </CustomText>
            <CustomText className="text-base text-suplementary-700">
              • Adresa: <CustomText className="font-bold">[ADRESA]</CustomText>
            </CustomText> */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacyPolicy;
