// Finnish service content. Author-time translation; no runtime translator.
const SERVICES = [
  {
    "slug": "autosahkotyot",
    "allSlugs": {
      "ru": "elektrika",
      "ee": "elektritood",
      "en": "electrical-repair",
      "fi": "autosahkotyot"
    },
    "category": "Diagnostiikka ja autosähkö",
    "navTitle": "Autosähkötyöt",
    "icon": "mdi:lightning-bolt",
    "templateVariant": "service-deep-dive-v2",
    "heroTitle": "Autosähkökorjaamo Tallinnassa",
    "heroLead": "Autosähköjärjestelmien vianetsintä ja korjaus: vuotovirrat, johdotukset, laturit, käynnistimet, CAN/LIN-väylät ja elektroniikka. Selvitämme syyn emmekä vaihda osia arvaamalla.",
    "heroImage": "/pics/electrical-repair-hero.webp",
    "heroStats": [
      {
        "value": "CAN / LIN",
        "label": "Tietoväylien ja ohjainlaitteiden diagnostiikka"
      },
      {
        "value": "Fluke + oskilloskooppi",
        "label": "Ammattitason mittauslaitteet"
      },
      {
        "value": "Valmistajan kytkentäkaaviot",
        "label": "Työskentelemme valmistajan sähköteknisten ohjeiden mukaan"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:alert-circle-outline",
        "label": "Oireet"
      },
      {
        "href": "#services",
        "icon": "mdi:lightning-bolt",
        "label": "Palvelut"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:stethoscope",
        "label": "Diagnostiikka"
      },
      {
        "href": "#process",
        "icon": "mdi:format-list-numbered",
        "label": "Työn kulku"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymyksiä"
      },
      {
        "href": "#article",
        "icon": "mdi:book-open-variant",
        "label": "Hyvä tietää"
      }
    ],
    "introTitle": "Autosähkötyöt Mr.Carilla",
    "introText": [
      "Sähköviat voivat olla hankalia paikantaa. Vuotovirta, oikosulku tai ajoittainen häiriö voi johtaa järjestelmien täydelliseen toimintahäiriöön. Selvitämme ongelman perussyyn emmekä vaihda osia arvaamalla.",
      "Käytössämme on oskilloskooppeja, Fluke-yleismittareita ja valmistajien kytkentäkaavioita. Tutkimme CAN/LIN-väylien liikennettä ja paikannamme virtapiirien katkokset valmistajan dokumentaation avulla."
    ],
    "urgencyBlock": {
      "icon": "mdi:alert-decagram",
      "title": "Älä lykkää korjausta – sähköviat voivat pahentua",
      "text": "Huono kosketus voi aiheuttaa ylikuumenemista, heikko maadoitus useita vikailmoituksia ja pieni vuotovirta jatkuvia käynnistysongelmia. Mitä aikaisemmin syy löytyy, sitä pienempi on seurannaisvikojen riski."
    },
    "symptomsTitle": "Milloin autosähkökorjaamolle kannattaa tulla?",
    "symptoms": [
      {
        "icon": "mdi:battery-alert",
        "text": "Akku tyhjenee nopeasti"
      },
      {
        "icon": "mdi:flash-off",
        "text": "Ajovalot tai suuntavilkut eivät toimi"
      },
      {
        "icon": "mdi:car-key",
        "text": "Käynnistin toimii huonosti"
      },
      {
        "icon": "mdi:shield-lock-outline",
        "text": "Hälytin tai ajonestolaite oireilee"
      },
      {
        "icon": "mdi:window-open",
        "text": "Sähköikkunat eivät toimi"
      },
      {
        "icon": "mdi:fan-alert",
        "text": "Puhallin tai tuuletus ei toimi"
      }
    ],
    "afterSymptomsText": "Auton sähköjärjestelmissä ei kannata kokeilla umpimähkään. Virheellinen korjaus voi aiheuttaa tulipalon. Jätä työ ammattilaiselle.",
    "detailedSymptomsTitle": "Yleiset oireet ja niiden mahdolliset syyt",
    "detailedSymptoms": [
      {
        "tone": "critical",
        "icon": "mdi:battery-alert",
        "title": "Akku tyhjenee yön aikana",
        "desc": "Tavallinen syy on vuotovirta: päälle jäävä ohjainlaite, väärin kytketty lisävaruste tai viallinen laturi. Ilman vianetsintää akku voi tyhjentyä yhä uudelleen."
      },
      {
        "tone": "critical",
        "icon": "mdi:car-key",
        "title": "Auto ei käynnisty tai käynnistyy vain ajoittain",
        "desc": "Syynä voi olla käynnistin, virransyöttö, maadoitus, rele, ajonestolaite tai ohjainlaitteen vika. Ajoittaiset käynnistysongelmat kuuluvat tyypillisiin autosähkövikoihin."
      },
      {
        "tone": "warning",
        "icon": "mdi:engine-outline",
        "title": "Mittaristossa palaa varoitusvaloja",
        "desc": "Check Engine-, ABS-, turvatyyny-, akku- tai ESP-varoituksen vikakoodi antaa usein vain suunnan vianetsinnälle. Syy voi olla johdotuksessa, maadoituksessa, virransyötössä tai liittimessä eikä itse anturissa."
      },
      {
        "icon": "mdi:flash-off",
        "title": "Valot, sähköikkunat tai lämmityslaitteen puhallin eivät toimi",
        "desc": "Syynä voi olla sulake, rele, virtapiirin katkos, hapettunut kosketin tai ohjainlaite. Tutkimme vian vaiheittain sen sijaan, että vaihtaisimme kaikki osat."
      },
      {
        "icon": "mdi:lightning-bolt",
        "title": "Häiriöt alkoivat lisävarusteen asennuksen jälkeen",
        "desc": "Hälyttimen, soittimen, vahvistimen, paikantimen tai vetokoukun virheellinen kytkentä, ylikuormittunut virtapiiri tai väyläkonflikti voi aiheuttaa ajoittaisia häiriöitä useissa järjestelmissä."
      },
      {
        "icon": "mdi:wifi-off",
        "title": "CAN/LIN-väylien, anturien ja ohjainlaitteiden viat",
        "desc": "Nykyaikaisessa autossa pelkkä vikakoodien lukeminen ei riitä. On ymmärrettävä ohjainlaitteiden, virransyötön, maadoituksen ja tiedonsiirtoyhteyksien toiminta. Käytämme valmistajan dokumentaatiota."
      }
    ],
    "riskStagesTitle": "Mitä tapahtuu, jos sähkövian korjausta lykkää?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Ajoittainen ongelma muuttuu jatkuvaksi",
        "text": "Harvoin oireillut huono kosketus alkaa ylikuumentua ja vaurioittaa ympäröiviä johtoja."
      },
      {
        "marker": "2",
        "title": "Vauriot leviävät muihin järjestelmiin",
        "text": "Huono maadoitus aiheuttaa ohjainlaitteisiin useita vikailmoituksia. Vuotovirta kuluttaa akun loppuun. Viallinen laturi voi vaurioittaa elektroniikkaa."
      },
      {
        "marker": "3",
        "title": "Vianetsintä ja korjaus vaikeutuvat",
        "text": "Kun yhden ongelman sijasta on kolme, alkuperäisen syyn erottaminen seurannaisvaurioista on huomattavasti vaikeampaa ja kalliimpaa."
      }
    ],
    "servicesListTitle": "Autosähköpalvelumme:",
    "servicesList": [
      "Vuotovirtojen paikannus",
      "Johtojen ja johtosarjojen korjaus",
      "Käynnistimen ja laturin diagnostiikka ja korjaus",
      "Hälyttimien asennus ja korjaus",
      "Ohjainlaitteiden korjaus (ECU / BCM)",
      "CAN/LIN-väylien liikenteen tutkiminen",
      "Valaistusjärjestelmien diagnostiikka"
    ],
    "afterListText": "Käytämme valmistajan kytkentäkaavioita ja dokumentaatiota. Korjauksen jälkeen testaamme auton kaikki sähköjärjestelmät.",
    "diagnosticsTitle": "Autosähködiagnostiikka on välttämätön ensimmäinen vaihe",
    "diagnosticsText": "Sähkökorjauksen tarkkaa hintaa ei voi antaa luotettavasti ennen vian syyn varmistamista. Ensin tehdään mittaukset ja vianetsintä, sitten selitetään syy ja sovitaan korjauksesta.",
    "diagnosticsChecklist": [
      "Oireiden kartoitus: milloin ongelma alkoi, missä tilanteissa se ilmenee ja mitä autolle on jo tehty",
      "Alkutarkastus: akku, lataus, maadoitus, sulakkeet ja liittimet",
      "Testerin käyttö: vikakoodit, reaaliaikaiset arvot, jännite ja virta",
      "Mittaukset: oskilloskooppi, yleismittari ja virtapiirien jatkuvuus",
      "Syyn paikannus: erotamme oireen varsinaisesta viasta",
      "Korjauksesta sopiminen: selitämme tehtävät työt ennen niiden aloittamista"
    ],
    "serviceCardsTitle": "Mitä töitä teemme?",
    "serviceCards": [
      {
        "featured": true,
        "icon": "mdi:stethoscope",
        "title": "Tietokonediagnostiikka",
        "desc": "Vikakoodien luku ja tulkinta, reaaliaikaisten arvojen analysointi sekä ohjainlaitteiden ja signaalien tarkastus.",
        "time": "1–2 tuntia"
      },
      {
        "featured": true,
        "icon": "mdi:battery-search",
        "title": "Vuotovirran paikannus",
        "desc": "Lepovirran mittaus, virtapiirien vaiheittainen poiskytkentä sekä ohjainlaitteiden, sulakkeiden ja lisävarusteiden tarkastus.",
        "time": "vaativuuden mukaan"
      },
      {
        "icon": "mdi:car-battery",
        "title": "Käynnistys- ja latausjärjestelmä",
        "desc": "Akku, akkukengät, maadoitukset, käynnistin, laturi, releet ja sulakkeet – koko käynnistysketjun tarkastus.",
        "time": "1–3 tuntia"
      },
      {
        "icon": "mdi:cable",
        "title": "Johtojen ja liittimien korjaus",
        "desc": "Vaurioituneiden kohtien korjaus sekä hapettumien, huonojen kosketusten ja katkosten poistaminen valmistajan kytkentäkaavioiden mukaan.",
        "time": "työn laajuuden mukaan"
      },
      {
        "icon": "mdi:lightbulb-on",
        "title": "Valaistus ja mukavuusjärjestelmät",
        "desc": "Ajovalojen, takavalojen, suuntavilkkujen, sähköikkunoiden, pyyhkimien, lämmityslaitteen, lukkojen ja peilien vianetsintä ja korjaus.",
        "time": "vianetsinnän tuloksen mukaan"
      },
      {
        "icon": "mdi:wifi",
        "title": "CAN-väylä, anturit ja ohjainlaitteet",
        "desc": "ABS, turvatyynyt, pysäköintianturit, kamera, multimedia sekä lämpötila-, paine- ja asentoanturit. Työskentelemme valmistajan dokumentaation mukaan.",
        "time": "tapauskohtaisesti"
      }
    ],
    "processTitle": "Näin työ etenee",
    "processSteps": [
      {
        "num": "01",
        "title": "Oireiden kartoitus",
        "text": "Selvitämme, milloin ongelma alkoi, missä oloissa se toistuu, mitä on jo tehty ja onko autoon hiljattain vaihdettu osia tai asennettu lisävarusteita."
      },
      {
        "num": "02",
        "title": "Alkutarkastus",
        "text": "Tarkastamme akun, latauksen, maadoitukset, sulakkeet ja liittimet sekä mahdolliset aiempien korjausten tai vaurioiden jäljet."
      },
      {
        "num": "03",
        "title": "Diagnostiikka ja mittaukset",
        "text": "Luemme vikakoodit, tutkimme mittausarvot ja tarkastamme jännitteen, virran, vastuksen ja virtapiirien jatkuvuuden oskilloskoopilla ja yleismittarilla."
      },
      {
        "num": "04",
        "title": "Syyn paikannus ja korjauksesta sopiminen",
        "text": "Selitämme, mikä on rikkoutunut. Ennen työn aloittamista sovimme tarkasti, korjataanko virtapiiri tai johdotus, vaihdetaanko osa vai jatketaanko syvempää vianetsintää."
      }
    ],
    "promoBanner": {
      "enabled": false
    },
    "trustItems": [
      {
        "icon": "mdi:shield-check",
        "title": "Syy oireen takana",
        "desc": "Emme ehdota osien vaihtoa ilman vianetsinnällä vahvistettua syytä."
      },
      {
        "icon": "mdi:file-document-outline",
        "title": "Valmistajan kytkentäkaaviot",
        "desc": "Käytämme valmistajan sähköteknistä dokumentaatiota emmekä työskentele silmämääräisten arvauksien varassa."
      },
      {
        "icon": "mdi:clipboard-text-clock",
        "title": "Sovimme korjauksesta etukäteen",
        "desc": "Työn laajuudesta ja hinnasta keskustellaan ennen työn aloittamista, ei vasta purkamisen jälkeen."
      }
    ],
    "faqTitle": "Usein kysytyt kysymykset",
    "faqItems": [
      {
        "q": "Milloin tarvitaan autosähköasentajaa tavallisen mekaanisen korjauksen sijaan?",
        "a": "Kun ongelma liittyy käynnistymiseen, akun lataukseen, mittariston varoituksiin, valoihin, johdotukseen, antureihin, ohjainlaitteisiin, vuotovirtaan tai laitteiden epävakaaseen toimintaan. Mekaanikko korjaa mekaaniset osat, autosähköasentaja selvittää virransyötön, signaalien, virtapiirien ja ohjainlaitteiden viat."
      },
      {
        "q": "Voinko tuoda auton, jos se ei toisinaan käynnisty?",
        "a": "Kyllä. Ajoittaiset viat ovat tyypillisiä autosähkövikoja. Kuvaile olosuhteet tarkasti: ilmeneekö ongelma sateen jälkeen, kylmänä, seisomisen tai akun lataamisen jälkeen vai hiljattain tehdyn korjauksen jälkeen?"
      },
      {
        "q": "Paikannatteko vuotovirtoja?",
        "a": "Kyllä. Vuotovirran paikannus sisältää lepovirran mittauksen, virtapiirien vaiheittaisen poiskytkennän sekä ohjainlaitteiden, sulakkeiden ja lisävarusteiden tarkastamisen. Yhtä taikapainiketta ei ole, mutta järjestelmällinen tutkimusmenetelmä on."
      },
      {
        "q": "Voiko anturin vain vaihtaa vikakoodin perusteella?",
        "a": "Joskus voi, mutta ei läheskään aina. Vikakoodi kertoo usein vain tutkimussuunnan. Syy voi olla kosketuksessa, virransyötössä, maadoituksessa, vaurioituneessa johdotuksessa, hapettuneessa liittimessä tai toisessa osassa. Osien vaihtaminen ilman syyn varmistamista on kallista kokeilua, ei vian korjaamista."
      },
      {
        "q": "Kuinka kauan autosähködiagnostiikka kestää?",
        "a": "Yksinkertainen ja selkeä vika voidaan varmistaa nopeasti. Ajoittaiset viat, vuotovirta, ohjainlaitteiden tiedonsiirtovirheet tai vanhan johdotuksen muutokset voivat kuitenkin vaatia useita tutkimusvaiheita. Tämä on normaalia: mitä monimutkaisempi sähköjärjestelmä, sitä tärkeämpää on edetä huolellisesti."
      },
      {
        "q": "Tutkitteko CAN-väyliä, antureita ja mukavuusjärjestelmien ohjainlaitteita?",
        "a": "Kyllä, jos vian luonne ja pääsy järjestelmään mahdollistavat syyn paikantamisen diagnostiikalla ja mittauksilla. Nykyaikaisessa autossa on ymmärrettävä ohjainlaitteiden, virransyötön, maadoituksen ja tiedonsiirtoyhteyksien toiminta pelkkien vikakoodien lisäksi."
      }
    ],
    "article": {
      "title": "Hyvä tietää: miksi autosähkötyöt vaativat järjestelmällistä tutkimusta",
      "sections": [
        {
          "heading": "Miksi mittariston varoituksia ei pidä sivuuttaa?",
          "paragraphs": [
            "Mittariston vikailmoitus ei aina tarkoita vakavaa vauriota, mutta lähes aina järjestelmän havaitsemaa poikkeamaa. Joskus ongelma on pieni, joskus kyseessä on todellinen virransyötön, anturin, ohjainlaitteen tai johdotuksen vika.",
            "Mitä pidempään autolla ajetaan aktiivisen vikailmoituksen kanssa, sitä vaikeampi vanhat jäljet on erottaa uusista. Ajoissa tehty vianetsintä säästää aikaa ja rahaa."
          ]
        },
        {
          "heading": "Miksi akun ikä ei ole ainoa tyhjenemisen syy?",
          "paragraphs": [
            "Jos uusi tai melko uusi akku tyhjenee jatkuvasti, syynä voi olla vuotovirta, heikko lataus, viallinen laturi, päälle jäävä ohjainlaite, lisävaruste tai huono maadoitus. Pelkkä akun vaihtaminen ei tällöin ratkaise ongelmaa."
          ]
        },
        {
          "heading": "Milloin johdotusvika on erityisen todennäköinen?",
          "paragraphs": [
            "Epäonnistuneen korjauksen, jälkiasennetun laitteen, kosteuden, korroosion, kolarin tai johtosarjojen ikääntymisen jälkeen. Johtovika näkyy harvoin näyttävänä rikkoutumisena. Tavallisempia ovat toistuvat pienet häiriöt, jotka löytyvät vasta järjestelmällisellä tutkimuksella."
          ]
        },
        {
          "columns": [
            {
              "title": "Oireet, joiden selvittämistä ei pidä lykätä",
              "items": [
                "Ylikuumenevan johdon tai palavan muovin haju",
                "Akku tyhjenee useana yönä peräkkäin",
                "Auto ei käynnisty ilman ilmeistä syytä"
              ]
            },
            {
              "title": "Hyvät toimintatavat auton omistajalle",
              "items": [
                "Kirjaa, milloin ja missä olosuhteissa oire ilmenee",
                "Asennuta lisävarusteet ammattilaisella",
                "Tarkastuta maadoitukset ja akkukengät määräaikaishuollon yhteydessä"
              ]
            }
          ]
        }
      ]
    },
    "articleSchema": {
      "headline": "Autosähkötyöt Tallinnassa: diagnostiikka ja korjaus Mr.Carilla",
      "description": "Milloin autosähköasentajaa tarvitaan, miten vianetsintä etenee ja miksi osia ei pidä vaihtaa pelkän vikakoodin perusteella."
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/autodiagnostiikka",
        "icon": "mdi:car-search",
        "label": "Liittyvä palvelu",
        "title": "Tietokonediagnostiikka: vian syyn selvittäminen"
      },
      {
        "href": "/fi/palvelut/autohuolto",
        "icon": "mdi:car-cog",
        "label": "Liittyvä palvelu",
        "title": "Autohuolto ja diagnostiikka"
      },
      {
        "href": "/fi/palvelut/autokorjaus",
        "icon": "mdi:wrench",
        "label": "Liittyvä palvelu",
        "title": "Yleinen autokorjaus"
      },
      {
        "href": "/fi/palvelut/webasto-korjaus",
        "icon": "mdi:radiator",
        "label": "Liittyvä palvelu",
        "title": "Webasto – asennus ja korjaus"
      }
    ],
    "ctaSection": {
      "title": "Onko autossasi sähkövika?",
      "text": "Pyydä diagnostiikka-aikaa. Selvitämme syyn, kerromme tarvittavat toimenpiteet ja sovimme korjauksesta ennen työn aloittamista.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä aikaa autosähkötöihin",
      "subtitle": ""
    },
    "jsonLdServiceDescription": "Autosähköjärjestelmien vianetsintä ja korjaus Tallinnassa: vuotovirrat, johdotukset, laturit, käynnistimet, CAN/LIN-väylät ja elektroniikka.",
    "seo": {
      "title": "Autosähkötyöt Tallinnassa | Diagnostiikka ja korjaus | Mr.Car",
      "description": "Autosähkötyöt Tallinnassa: vuotovirrat, johdotukset, laturit, käynnistimet ja CAN/LIN-diagnostiikka. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "slug": "moottorin-korjaus",
    "allSlugs": {
      "ru": "remont-dvigatelya",
      "ee": "mootori-remont",
      "en": "engine-repair",
      "fi": "moottorin-korjaus"
    },
    "category": "Moottori ja voimansiirto",
    "navTitle": "Moottori",
    "icon": "mdi:engine",
    "templateVariant": "service-deep-dive-v2",
    "heroTitle": "Moottorin korjaus",
    "heroLead": "Bensiini-, diesel- ja hybridiautojen polttomoottorien diagnostiikka ja korjaus Tallinnassa: Check Engine -valo, ylikuumeneminen, jakopää, sylinterikansi ja vaativat moottorityöt.",
    "heroImage": "/pics/engine-repair-hero.webp",
    "heroStats": [
      {
        "value": "OBD + tarkastus",
        "label": "Tietokonediagnostiikka ja mekaaniset perustarkastukset"
      },
      {
        "value": "Bensiini / diesel / hybridi",
        "label": "Huollamme erilaisia moottoreita"
      },
      {
        "value": "Työsuunnitelma",
        "label": "Sovimme korjauksen laajuudesta ennen työn aloittamista"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:alert-circle-outline",
        "label": "Oireet"
      },
      {
        "href": "#types",
        "icon": "mdi:engine",
        "label": "Moottorityypit"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:stethoscope",
        "label": "Diagnostiikka"
      },
      {
        "href": "#services",
        "icon": "mdi:wrench",
        "label": "Työt"
      },
      {
        "href": "#process",
        "icon": "mdi:format-list-numbered",
        "label": "Työn kulku"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymyksiä"
      },
      {
        "href": "#article",
        "icon": "mdi:book-open-variant",
        "label": "Hyvä tietää"
      }
    ],
    "introTitle": "Moottorin diagnostiikka ja korjaus Mr.Carilla",
    "introText": [
      "Moottorivika jää harvoin yksittäiseksi ongelmaksi: öljynkulutus johtaa kulumiseen, ylikuumeneminen vaurioittaa tiivisteitä ja sylinterikantta, ja sytytyskatkokset kuormittavat pakokaasujärjestelmää ja katalysaattoria.",
      "Mr.Carilla aloitamme vianetsinnästä ja sovimme korjauksesta vasta sen jälkeen. Selitämme oireen syyn, työn laajuuden, mahdolliset riskit ja vaihtoehdot kohdennetusta toimenpiteestä laajempaan korjaukseen."
    ],
    "brands": [
      "VW / Audi",
      "BMW",
      "Mercedes-Benz",
      "Toyota",
      "Honda",
      "Ford",
      "Volvo",
      "Renault / Nissan",
      "Hyundai / Kia",
      "Skoda / Seat"
    ],
    "urgencyBlock": {
      "icon": "mdi:alert-decagram",
      "title": "Älä lykkää moottoridiagnostiikkaa",
      "text": "Vilkkuva Check Engine -valo, ylikuumeneminen, öljynpaineen lasku ja selvä metallinen nakutus ovat oireita, joiden kanssa ajamista ei kannata jatkaa. Mitä aikaisemmin syy löytyy, sitä parempi mahdollisuus on välttää suuri korjaus."
    },
    "symptomsTitle": "Mistä tietää, että moottori tarvitsee korjausta?",
    "symptoms": [
      {
        "icon": "mdi:oil",
        "text": "Kasvanut öljynkulutus"
      },
      {
        "icon": "mdi:volume-high",
        "text": "Nakutus ja muut poikkeavat äänet"
      },
      {
        "icon": "mdi:speedometer-slow",
        "text": "Tehon heikkeneminen"
      },
      {
        "icon": "mdi:smoke-detector-variant",
        "text": "Savua pakoputkesta"
      },
      {
        "icon": "mdi:thermometer-alert",
        "text": "Moottorin ylikuumeneminen"
      },
      {
        "icon": "mdi:engine-off-outline",
        "text": "Epätasainen tyhjäkäynti"
      },
      {
        "icon": "mdi:water-alert",
        "text": "Öljy- tai jäähdytysnestevuoto"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Moottorin tärinä"
      }
    ],
    "afterSymptomsText": "Jos huomaat yhdenkin näistä merkeistä, vianetsintää ei kannata lykätä. Mitä aikaisemmin ongelma paikannetaan, sitä yksinkertaisempi ja selkeämpi korjaus yleensä on.",
    "detailedSymptomsTitle": "Milloin moottoridiagnostiikkaa tarvitaan?",
    "detailedSymptoms": [
      {
        "tone": "critical",
        "icon": "mdi:engine-outline",
        "title": "Check Engine -valo palaa",
        "desc": "Jos merkkivalo vilkkuu tai moottori käy epätasaisesti, älä lykkää tutkimusta. Syy voi olla sytytyksessä, polttoainejärjestelmässä, antureissa tai moottorin mekaanisissa osissa."
      },
      {
        "tone": "critical",
        "icon": "mdi:thermometer-alert",
        "title": "Moottorin ylikuumeneminen",
        "desc": "Lämpötilan nousu, jäähdytysnesteen väheneminen tai jäähdytyspuhaltimen jatkuva käynnistyminen vaatii jäähdytysjärjestelmän ja sylinterikannen kunnon tarkastuksen."
      },
      {
        "tone": "warning",
        "icon": "mdi:oil",
        "title": "Öljynkulutus tai öljynpainevalo",
        "desc": "Kasvanut öljynkulutus, vuodot ja öljynpainevaroitukset viittaavat usein tiivisteiden kulumiseen tai moottorin sisäiseen vikaan."
      },
      {
        "icon": "mdi:vibrate",
        "title": "Tärinä ja epätasainen käynti",
        "desc": "Sytytyskatkokset, nykiminen kiihdyttäessä ja epätasainen tyhjäkäynti voivat liittyä sytytykseen, puristuspaineisiin tai polttoaineensyöttöön."
      },
      {
        "icon": "mdi:volume-vibrate",
        "title": "Melu, nakutus tai jakopään äänet",
        "desc": "Käynnistyksen tai tyhjäkäynnin poikkeavia ääniä ei pidä kuitata moottorin ominaisuutena. Niiden syy on tarkastettava ennen vakavia seurauksia."
      },
      {
        "icon": "mdi:weather-fog",
        "title": "Savua tai hajua pakokaasuissa",
        "desc": "Sininen, valkoinen tai musta savu auttaa rajaamaan syytä: öljy, jäähdytysneste, seos, suuttimet tai turboahdin."
      }
    ],
    "riskStagesTitle": "Mitä tapahtuu, jos korjausta lykkää?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Oireet muuttuvat jatkuviksi",
        "text": "Vain kylmäkäynnistyksessä tai kuormituksessa ilmennyt ongelma alkaa toistua päivittäin."
      },
      {
        "marker": "2",
        "title": "Vauriot ulottuvat muihin osiin",
        "text": "Pieni moottorivika voi vaurioittaa myös katalysaattoria, turboahdinta, jäähdytys- tai pakokaasujärjestelmää tai apulaitteita."
      },
      {
        "marker": "3",
        "title": "Korjaus vaikeutuu",
        "text": "Kun ongelma ulottuu sylinterikanteen, sylintereihin tai jakopäähän, korjausaika ja kustannukset kasvavat. Ajoissa tehty vianetsintä on lähes aina edullisempi vaihtoehto."
      }
    ],
    "engineTypesTitle": "Millaisia moottoreita korjaamme?",
    "engineTypes": [
      {
        "icon": "mdi:fuel",
        "title": "Bensiinimoottorit",
        "desc": "Vapaasti hengittävät ja turboahdetut moottorit: sytytys, öljynkulutus, jakopää, jäähdytys, imujärjestelmä ja anturit.",
        "brands": [
          "TSI / TFSI",
          "BMW N20 / B48",
          "M270 / M274",
          "EcoBoost",
          "Toyota 2ZR"
        ]
      },
      {
        "icon": "mdi:gas-station",
        "title": "Dieselmoottorit",
        "desc": "Common Rail, EGR, DPF, turboahdin, jakoketju ja jakohihna, suuttimet ja puristuspaineet.",
        "brands": [
          "2.0 / 3.0 TDI",
          "BMW N47 / B47",
          "OM651 / OM654",
          "dCi",
          "TDCi"
        ]
      },
      {
        "icon": "mdi:battery-charging",
        "title": "Hybridien voimalinjat",
        "desc": "Hybridijärjestelmään kuuluvan polttomoottorin mekaaniset työt, jäähdytys, sytytys ja huolto. Emme puutu näissä töissä korkeajännitejärjestelmään.",
        "brands": [
          "Toyota Hybrid",
          "Lexus Hybrid",
          "BMW iPerformance",
          "Kia / Hyundai HEV"
        ]
      }
    ],
    "diagnosticsTitle": "Moottoridiagnostiikka on välttämätön ensimmäinen vaihe",
    "diagnosticsText": "Ennen osien vaihtoa on selvitettävä perussyy. Yhdistämme tietokonediagnostiikan, perusmittaukset ja silmämääräisen tarkastuksen, jotta korjaus ei kohdistu vain seurauksiin.",
    "diagnosticsChecklist": [
      "Vikakoodien luku ja reaaliaikaisten arvojen analysointi",
      "Sytytyksen, polttoaineensyötön ja anturien tarkastus",
      "Puristuspaineiden mittaus ja moottorin mekaanisen kunnon alustava arvio",
      "Öljy-, jäähdytysneste- ja alipainevuotojen sekä jäähdytysjärjestelmän tarkastus",
      "Jakopään, apulaitteiden ja poikkeavien moottoriäänien tarkastus",
      "Tulosten selkeä selitys ja seuraavasta vaiheesta sopiminen"
    ],
    "servicesListTitle": "Moottorikorjauspalvelumme:",
    "servicesList": [
      "Moottorin tietokonediagnostiikka",
      "Öljyn ja suodattimien vaihto",
      "Jakohihnan tai jakoketjun vaihto",
      "Sylinterikannen tiivisteen vaihto",
      "Mäntien ja niihin liittyvien osien korjaus",
      "Venttiilikoneiston korjaus",
      "Turboahtimeen ja imujärjestelmään liittyvät työt",
      "Moottorin tukien ja apulaitteiden vaihto"
    ],
    "afterListText": "Hinta ja tarvittavat työt riippuvat vian syystä. Jos kuntotutkimuksen jälkeen on useita korjausvaihtoehtoja, esittelemme ne erikseen ja selitämme erot.",
    "serviceCardsTitle": "Mitä töitä teemme?",
    "serviceCards": [
      {
        "featured": true,
        "icon": "mdi:stethoscope",
        "title": "Moottorin tietokonediagnostiikka",
        "desc": "Vikakoodien, mittausarvojen ja oireiden alustava tutkimus sekä suositus seuraavasta toimenpiteestä.",
        "time": "1–2 tuntia"
      },
      {
        "icon": "mdi:oil",
        "title": "Öljyn ja suodattimien vaihto",
        "desc": "Moottorin perushuolto, sopivien huoltotarvikkeiden valinta ja nestetasojen lopputarkastus.",
        "time": "yleensä käyntipäivänä"
      },
      {
        "featured": true,
        "icon": "mdi:sync",
        "title": "Jakohihna ja jakoketju",
        "desc": "Jakopään kunnon tarkastus ja osasarjojen vaihto. Sovimme käytettävistä osista ja liittyvistä töistä etukäteen.",
        "time": "korjauksen vaativuuden mukaan"
      },
      {
        "icon": "mdi:layers-outline",
        "title": "Kannentiiviste ja sylinterikansityöt",
        "desc": "Ylikuumenemisen vianetsintä, tiivistepinnan suoruuden tarkastus, sylinterikannen irrotus ja asennus sekä niihin liittyvät työt.",
        "time": "kuntotutkimuksen jälkeen"
      },
      {
        "icon": "mdi:piston",
        "title": "Mäntäryhmän ja moottorimekaniikan korjaus",
        "desc": "Öljynkulutukseen, alhaisiin puristuspaineisiin, nakutukseen ja sylinterien sekä mäntien kulumiseen liittyvät työt.",
        "time": "tapauskohtaisesti"
      },
      {
        "icon": "mdi:turbocharger",
        "title": "Ahtamiseen ja imujärjestelmään liittyvät työt",
        "desc": "Savuttamisen, tehon puutteen sekä turboahdetun moottorin ilman- tai öljynsyötön ongelmien selvittäminen.",
        "time": "vianetsinnän tulosten mukaan"
      }
    ],
    "processTitle": "Näin työ etenee",
    "processSteps": [
      {
        "num": "01",
        "title": "Vastaanotto ja oireiden kirjaaminen",
        "text": "Kirjaamme havaitun ongelman ja selvitämme, missä tilanteissa se ilmenee sekä auton huoltohistorian."
      },
      {
        "num": "02",
        "title": "Vianetsintä ja oletetun syyn varmistaminen",
        "text": "Varmistamme ongelman mittauksilla ja tarkastuksella emmekä pelkkien oletusten perusteella."
      },
      {
        "num": "03",
        "title": "Työsuunnitelmasta ja kustannuksista sopiminen",
        "text": "Selitämme, mitä on tehtävä nyt, mitä voi lykätä ja mitä korjausvaihtoehtoja on."
      },
      {
        "num": "04",
        "title": "Korjaus ja lopputarkastus",
        "text": "Työn jälkeen tarkastamme käynnistymisen, vikakoodit, tiiviyden ja moottorin toiminnan eri käyttötilanteissa."
      }
    ],
    "promoBanner": {
      "enabled": false
    },
    "trustItems": [
      {
        "icon": "mdi:shield-check",
        "title": "Ensin vianetsintä",
        "desc": "Emme ehdota laajaa korjausta ilman vahvistettua vian syytä."
      },
      {
        "icon": "mdi:clipboard-text-clock",
        "title": "Työsuunnitelma etukäteen",
        "desc": "Ennen korjausta käymme läpi työn laajuuden, riskit ja sen, mitä purkamisen yhteydessä voi selvitä."
      },
      {
        "icon": "mdi:car-wrench",
        "title": "Yhdessä korjaamossa",
        "desc": "Diagnostiikka, huolto ja useimmat moottorityöt hoituvat samassa paikassa."
      }
    ],
    "faqTitle": "Usein kysytyt kysymykset",
    "faqItems": [
      {
        "q": "Mitä teen, jos Check Engine -valo syttyy?",
        "a": "Jos merkkivalo vilkkuu, moottori tärisee tai autosta puuttuu teho, vianetsintää ei kannata lykätä. Syy voi olla anturissa, sytytyksessä, polttoainejärjestelmässä tai moottorin mekaanisissa osissa."
      },
      {
        "q": "Voinko jatkaa ajamista, jos moottori ylikuumenee?",
        "a": "Jos lämpötila nousee jatkuvasti ja etenkin jos punainen varoitusvalo syttyy, pysähdy äläkä jatka ennen syyn selvittämistä. Ylikuumeneminen vaurioittaa nopeasti tiivisteitä, sylinterikantta ja jäähdytysjärjestelmää."
      },
      {
        "q": "Miksi moottori kuluttaa öljyä?",
        "a": "Syynä voivat olla ulkoiset vuodot, kuluneet tiivisteet, kampikammion tuuletus, turboahdin tai moottorin sisäinen kuluminen. Ensin tarvitaan vianetsintä, jotta osia ei vaihdeta sokkona."
      },
      {
        "q": "Milloin jakohihna tai jakoketju vaihdetaan?",
        "a": "Vaihtoväli riippuu moottorista ja valmistajan huolto-ohjeesta. Jos huoltohistoria on epäselvä tai kuuluu poikkeavia ääniä, jakopää kannattaa tarkastuttaa erikseen."
      },
      {
        "q": "Kuinka kauan moottorin korjaus kestää?",
        "a": "Diagnostiikka kestää yleensä yhdestä kahteen tuntia. Korjausaika riippuu sen jälkeen työn laajuudesta, osien saatavuudesta ja siitä, pitääkö moottori purkaa tai sylinterikantta korjata."
      },
      {
        "q": "Kannattaako moottori korjata vai vaihtaa?",
        "a": "Se ratkaistaan kuntotutkimuksen jälkeen. Paikallinen vaurio kannattaa usein korjata. Laajassa sisäisessä kulumisessa on joskus järkevää verrata korjauksen ja vaihtomoottorin kustannuksia."
      }
    ],
    "article": {
      "title": "Hyvä tietää: moottorin käyttöiän pidentäminen kaupunkiajossa",
      "sections": [
        {
          "heading": "Miksi moottori kuluu kaupungissa nopeammin?",
          "paragraphs": [
            "Lyhyet matkat, toistuvat kylmäkäynnistykset, ruuhkat ja vähäinen maantieajo kuormittavat moottoria odotettua enemmän. Öljy lämpenee hitaammin käyttölämpötilaan, ja imu- ja pakokaasujärjestelmät toimivat useammin epäedullisissa oloissa.",
            "Jos autolla ajetaan enimmäkseen kaupungissa, huoltoväliä kannattaa arvioida todellisen käytön eikä vain pisimmän sallitun vaihtovälin mukaan."
          ]
        },
        {
          "heading": "Mitä pitää seurata huoltojen välillä?",
          "paragraphs": [
            "Seuraa öljyn ja jäähdytysnesteen määrää äläkä sivuuta uusia hajuja, savua, tärinää tai poikkeavia ääniä. Pienikin vuoto tai epävarma käynnistyminen voi olla ensimmäinen merkki vakavammasta viasta."
          ]
        },
        {
          "heading": "Milloin tarvitaan ylimääräinen tarkastus?",
          "paragraphs": [
            "Ylimääräinen tarkastus on tarpeen, jos Check Engine -valo syttyy, moottori käy vajailla sylintereillä, ylikuumenee, kuluttaa enemmän öljyä tai sen teho muuttuu. Mitä aikaisemmin syy löytyy, sitä paremmin korjaus voidaan rajata."
          ]
        },
        {
          "columns": [
            {
              "title": "Hyvä tapa",
              "items": [
                "Tarkasta nestetasot muutaman viikon välein",
                "Vaihda huoltotarvikkeet ajoissa",
                "Kirjaa, milloin ja missä olosuhteissa oire ilmenee"
              ]
            },
            {
              "title": "Syy ottaa heti yhteyttä",
              "items": [
                "Poikkeava metallinen ääni",
                "Valkoinen tai sininen pakokaasu",
                "Toistuva ylikuumeneminen tai tehon heikkeneminen"
              ]
            }
          ]
        }
      ]
    },
    "articleSchema": {
      "headline": "Moottorin korjaus Tallinnassa: diagnostiikka, vikojen oireet ja huolto",
      "description": "Milloin moottoridiagnostiikkaa tarvitaan, mitä töitä Mr.Car tekee ja miksi korjausta ei pidä lykätä."
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/autodiagnostiikka#endoscopy",
        "icon": "mdi:car-search",
        "label": "Liittyvä palvelu",
        "title": "Autodiagnostiikka ja moottorin endoskooppitutkimus"
      },
      {
        "href": "/fi/palvelut/jakohihnan-ja-jakoketjun-vaihto",
        "icon": "mdi:sync",
        "label": "Liittyvä palvelu",
        "title": "Jakohihnan ja jakoketjun vaihto"
      },
      {
        "href": "/fi/palvelut/vaihteiston-korjaus",
        "icon": "mdi:car-shift-pattern",
        "label": "Liittyvä palvelu",
        "title": "Vaihteiston ja siihen liittyvien osien korjaus"
      },
      {
        "href": "/fi/palvelut/autohuolto",
        "icon": "mdi:car-cog",
        "label": "Liittyvä palvelu",
        "title": "Autohuolto ja diagnostiikka"
      },
      {
        "href": "/fi/palvelut/oljynvaihto",
        "icon": "mdi:oil",
        "label": "Liittyvä palvelu",
        "title": "Öljyn ja suodattimien vaihto"
      }
    ],
    "ctaSection": {
      "title": "Tarvitseeko moottorisi huomiota?",
      "text": "Pyydä diagnostiikka-aikaa. Tutkimme moottorin, selitämme oireiden syyn ja ehdotamme selkeää työsuunnitelmaa.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä moottorikorjausaikaa",
      "subtitle": ""
    },
    "jsonLdServiceDescription": "Moottorien diagnostiikka ja korjaus Tallinnassa: Check Engine, ylikuumeneminen, öljynkulutus, jakopää, sylinterikansi ja muut moottorityöt.",
    "seo": {
      "title": "Moottorin korjaus Tallinnassa – Mr.Car Autokorjaamo",
      "description": "Moottoridiagnostiikka ja korjaus Tallinnassa: Check Engine, ylikuumeneminen, öljynkulutus, jakopää ja sylinterikansi. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "key": "timing_belt_chain",
    "slug": "jakohihnan-ja-jakoketjun-vaihto",
    "menuParentSlug": "moottorin-korjaus",
    "allSlugs": {
      "ru": "zamena-remnya-cepi-grm",
      "ee": "hammasrihma-ja-keti-vahetus",
      "en": "timing-belt-chain-replacement",
      "fi": "jakohihnan-ja-jakoketjun-vaihto"
    },
    "category": "Moottori ja voimansiirto",
    "navTitle": "Jakohihna ja jakoketju",
    "icon": "mdi:sync",
    "templateVariant": "service-deep-dive-v2",
    "heroTitle": "Jakohihnan ja jakoketjun vaihto Tallinnassa",
    "heroLead": "Tutkimme ja huollamme hihna- ja ketjukäyttöisiä jakopäitä. Valitsemme osasarjan VIN- tai rekisteritunnuksen perusteella, sovimme työn laajuudesta etukäteen ja teemme vaihdon valmistajan vaatimusten mukaisesti.",
    "heroImage": "/pics/timing-belt-chain-crankshaft-hero.webp",
    "extraStyles": [
      "/services/timing-belt-chain.css?v=1"
    ],
    "heroStats": [
      {
        "value": "Jakopää",
        "label": "Selvitämme, onko moottorissa hihna vai ketju, ja valitsemme juuri siihen sopivan osasarjan"
      },
      {
        "value": "Ohjainrullat ja kiristimet",
        "label": "Tarkastamme käyttöikään, kireyteen ja jakopään tasaiseen toimintaan vaikuttavat osat"
      },
      {
        "value": "Osavalinta VIN- tai rekisteritunnuksella",
        "label": "Varmistamme moottorin, varustelun ja tarvittavat osat ennen työn aloittamista"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:alert-circle-outline",
        "label": "Oireet"
      },
      {
        "href": "#types",
        "icon": "mdi:engine",
        "label": "Hihna vai ketju?"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:stethoscope",
        "label": "Diagnostiikka"
      },
      {
        "href": "#services",
        "icon": "mdi:wrench",
        "label": "Työn sisältö"
      },
      {
        "href": "#process",
        "icon": "mdi:format-list-numbered",
        "label": "Näin työskentelemme"
      },
      {
        "href": "#pricing",
        "icon": "mdi:clipboard-text-clock",
        "label": "Hinta"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymyksiä"
      }
    ],
    "introTitle": "Jakohihnan ja jakoketjun vaihto Mr.Carilla",
    "introText": [
      "Jakopää synkronoi kampiakselin ja nokka-akselien toiminnan täsmällisesti. Moottorin tasainen käynti riippuu suoraan jakohihnan tai -ketjun, kiristimien, rullien ja ohjaimien kunnosta.",
      "Kulunut hihna, venynyt ketju tai viallinen kiristin voi muuttaa venttiilien ajoitusta. Tällöin moottori voi käynnistyä huonosti, käydä epätasaisesti, menettää tehoa tai vaurioitua vakavasti.",
      "Mr.Carilla työ alkaa auton tarkastuksesta ja moottoritietojen varmistamisesta. Valitsemme jakopääsarjan rekisteritunnuksen perusteella, huomioimme huoltohistorian ja sovimme työn sisällöstä etukäteen. Tarvittaessa vaihdamme samalla rullat, kiristimet, ohjaimet, akselitiivisteet ja vesipumpun.",
      "Jakopään suunniteltu vaihto on hallittua huoltoa. Se on lähes aina järkevämpi vaihtoehto kuin moottoriremontti hihnan katkeamisen, ketjun hyppäämisen tai venttiilikoneiston vaurioitumisen jälkeen."
    ],
    "brands": [
      "Volkswagen / Audi / Škoda / SEAT",
      "BMW / MINI",
      "Mercedes-Benz",
      "Toyota / Lexus",
      "Ford",
      "Volvo",
      "Renault / Dacia / Nissan",
      "Hyundai / Kia"
    ],
    "urgencyBlock": {
      "icon": "mdi:alert-decagram",
      "title": "Älä lykkää jakopään tarkastusta",
      "text": "Jos kylmäkäynnistyksessä kuuluu metallinen ääni, Check Engine -valo palaa, ajoituksesta tulee vikakoodeja, huoltohistoria on tuntematon tai vaihtoväli lähestyy, tarkastuta jakopää ajoissa. Hihnan rikkoutuminen tai ketjun hyppääminen voi vaurioittaa venttiilejä, mäntiä ja sylinterikantta."
    },
    "symptomsTitle": "Milloin jakopää on tarkastettava?",
    "symptoms": [
      {
        "icon": "mdi:counter",
        "text": "Huolto-ohjelman kilometriraja lähestyy"
      },
      {
        "icon": "mdi:calendar-clock",
        "text": "Hihna on useita vuosia vanha"
      },
      {
        "icon": "mdi:volume-vibrate",
        "text": "Käynnistyksessä kuuluu melua tai rätinää"
      },
      {
        "icon": "mdi:engine-outline",
        "text": "Check Engine ja ajoituksen vikakoodit"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Moottori käy epätasaisesti"
      },
      {
        "icon": "mdi:oil",
        "text": "Hihnan alueella näkyy öljyä"
      },
      {
        "icon": "mdi:file-search-outline",
        "text": "Huoltohistoria on tuntematon"
      }
    ],
    "afterSymptomsText": "Osa oireista voi liittyä jakopään lisäksi apulaitteisiin, sytytykseen, polttoainejärjestelmään tai antureihin. Siksi varmistamme syyn ennen osien vaihtoa.",
    "detailedSymptomsTitle": "Jakohihnan tai jakoketjun kulumisen merkit",
    "detailedSymptoms": [
      {
        "tone": "critical",
        "icon": "mdi:volume-vibrate",
        "title": "Metallinen ääni kylmäkäynnistyksessä",
        "desc": "Lyhyt rallatus käynnistyksen jälkeen voi kertoa venyneestä ketjusta tai kuluneesta kiristimestä tai ohjaimista. Oire kannattaa tutkia ennen kuin ääni muuttuu jatkuvaksi."
      },
      {
        "tone": "critical",
        "icon": "mdi:engine-outline",
        "title": "Check Engine ja jakopään ajoitusvirheet",
        "desc": "Akselien synkronoinnin vikakoodit voivat johtua venyneestä ketjusta, jakopään hyppäämisestä tai kiristimen tai akselien asentotunnistimien toimintahäiriöstä."
      },
      {
        "tone": "warning",
        "icon": "mdi:counter",
        "title": "Kilometri- tai aikaraja lähestyy",
        "desc": "Jakohihna vaihdetaan sekä ajomäärän että iän perusteella. Materiaali menettää ajan myötä joustavuuttaan myös vähän ajetussa autossa."
      },
      {
        "tone": "warning",
        "icon": "mdi:file-search-outline",
        "title": "Huoltohistoria on epäselvä",
        "desc": "Jos auton oston jälkeen ei ole todisteita jakopään vaihdosta, se kannattaa tarkastuttaa erikseen, etenkin ennen pitkää matkaa tai runsasta käyttöä."
      },
      {
        "icon": "mdi:vibrate",
        "title": "Epätasainen käynti ja huono käynnistyminen",
        "desc": "Venttiilien ajoitusongelmat voivat aiheuttaa tärinää, pitkiä käynnistysyrityksiä, epätasaista käyntiä ja nykimistä kiihdyttäessä."
      },
      {
        "icon": "mdi:speedometer-slow",
        "title": "Tehon heikkeneminen ja kasvanut kulutus",
        "desc": "Jakopään virheellinen synkronointi voi heikentää moottorin hyötysuhdetta. Auto kiihtyy huonommin, menettää tehoa ja kuluttaa enemmän polttoainetta."
      },
      {
        "icon": "mdi:sync-alert",
        "title": "Jakohihnan näkyvä kuluminen",
        "desc": "Halkeamat, kerrosten irtoaminen, kulumisjäljet tai hampaiden vauriot ovat syy vaihtaa hihna viipymättä. Tällaiset jäljet kertovat usein käyttöiän olevan lopussa."
      },
      {
        "icon": "mdi:oil-level",
        "title": "Öljyn tai jäähdytysnesteen jälkiä",
        "desc": "Jakopään alueelle vuotava öljy tai jäähdytysneste lyhentää hihnan, rullien ja kiristimien käyttöikää. Vuodon syy on poistettava ennen uuden sarjan asennusta."
      },
      {
        "icon": "mdi:volume-high",
        "title": "Poikkeava ääni jakopään alueella",
        "desc": "Vihellys, humina tai rahina voi kertoa rullan, kiristimen tai laakerin kulumisesta tai hihnan väärästä kireydestä. Tällöin tarvitaan jakopään tutkimus."
      }
    ],
    "riskStagesTitle": "Mitä tapahtuu, jos jakopään vaihtoa lykkää?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Liittyvät osat kuluvat nopeammin",
        "text": "Rullat, kiristimet, ohjaimet ja vesipumppu voivat olla käyttöikänsä lopussa, vaikka hihna tai ketju vielä toimisi. Huollon lykkääminen kuormittaa koko jakopäätä yhä enemmän."
      },
      {
        "marker": "2",
        "title": "Venttiilien ajoituksen synkronointi häiriintyy",
        "text": "Venynyt ketju, kulunut hihna tai väärä kireys voi aiheuttaa ajoitusvirheitä, epätasaista käyntiä, huonoa käynnistymistä, tärinää ja tehon puutetta."
      },
      {
        "marker": "3",
        "title": "Kalliin moottorivaurion riski kasvaa",
        "text": "Hihnan katkeaminen tai ketjun hyppääminen voi vaurioittaa venttiilejä, mäntiä ja sylinterikantta. Suunniteltu jakopääsarjan vaihto maksaa yleensä huomattavasti vähemmän kuin moottorikorjaus rikkoutumisen jälkeen."
      }
    ],
    "engineTypesTitle": "Jakohihna, jakoketju ja apulaitehihna – mitä eroa niillä on?",
    "engineTypes": [
      {
        "icon": "mdi:sync",
        "title": "Jakohihna",
        "desc": "Jakohihna synkronoi kampiakselin ja nokka-akselien toiminnan. Se vaihdetaan valmistajan huolto-ohjeen mukaan sekä ajomäärä että ikä huomioiden. Samalla tarkastetaan rullat, kiristin, akselitiivisteet ja jakopään käyttämä vesipumppu.",
        "brands": [
          "Valmistajan huolto-ohjeen mukaan",
          "Jakopääsarja",
          "Rullat ja kiristin",
          "Vesipumppu tarvittaessa"
        ]
      },
      {
        "icon": "mdi:link-variant",
        "title": "Jakoketju",
        "desc": "Jakoketju on suunniteltu pitkäikäiseksi, mutta sekin kuluu. Ketjun venyminen tai kiristimen tai ohjaimien kuluminen voi aiheuttaa käynnistysääniä, ajoitusvirheitä ja epätasaista käyntiä. Näissä tilanteissa ketjukäyttöinen jakopää on tutkittava erikseen.",
        "brands": [
          "Kiristin",
          "Ketjun ohjaimet",
          "Ääni käynnistyksessä",
          "Ajoitusvirheet"
        ]
      },
      {
        "icon": "mdi:cog-outline",
        "title": "Apulaitehihna",
        "desc": "Apulaitehihna käyttää laturia, ilmastointikompressoria ja muita apulaitteita. Se ei synkronoi moottorin toimintaa, ja sitä huolletaan erillään jakohihnasta tai -ketjusta. Tarkastuksessa arvioidaan kuluminen, halkeamat, äänet, kireys ja siihen kytkettyjen laitteiden toiminta.",
        "brands": [
          "Laturi",
          "Ilmastointi",
          "Apulaitteet",
          "Erillinen tarkastus"
        ]
      }
    ],
    "diagnosticsTitle": "Jakopään tutkimus ennen vaihtoa",
    "diagnosticsText": [
      "Ennen vaihtoa on selvitettävä, mitkä osat todella vaativat huoltoa. Sama oire voi liittyä hihnaan, ketjuun, rullaan, kiristimeen, anturiin, öljyvuotoon tai apulaitteeseen.",
      "Selvitämme auton tiedot, moottorin, ajomäärän, oireet ja huoltohistorian. Tarkastuksen jälkeen sovimme osasarjasta, työn laajuudesta ja aikataulusta ennen korjausta."
    ],
    "diagnosticsChecklist": [
      "VIN- tai rekisteritunnus, moottori ja ajomäärä",
      "Huoltohistoria ja edellinen jakopään vaihto",
      "Hihnan, rullien ja kiristimen kunto sekä mahdolliset vuotokohdat",
      "Ketjun ja ohjaimien äänet sekä ajoitusvirheet",
      "Vesipumpun, akselitiivisteiden ja muiden osien vaihtotarve",
      "Osista, aikataulusta ja työn laajuudesta sopiminen"
    ],
    "servicesListTitle": "Työhön kuuluu:",
    "servicesList": [
      "Autolle ja moottorille sopivan jakopääsarjan valinta",
      "Jakohihnan vaihto",
      "Jakoketjun vaihto",
      "Rullien, kiristimen, ohjaimien ja laahaimien vaihto kunnon mukaan",
      "Vesipumpun tarkastus tai vaihto, jos se kuuluu jakopään käyttöön",
      "Ajoitusmerkkien ja kireyden tarkastus, moottorin pyöritys käsin ja koekäynnistys"
    ],
    "afterListText": "Työn sisältö riippuu moottorista. Emme lupaa samaa hintaa kaikille autoille: ensin varmistamme rekisteritunnuksen, moottorin ja tarvittavan osasarjan.",
    "serviceCardsTitle": "Mitä töitä teemme?",
    "serviceCards": [
      {
        "icon": "mdi:sync",
        "title": "Jakohihnasarjan vaihto",
        "desc": "Valitsemme moottoriin sopivan sarjan ja vaihdamme hihnan, rullat ja kiristimen. Tarkastamme ajoitusmerkit, akselitiivisteet ja jakopään käyttämän vesipumpun.",
        "time": "valmistajan huolto-ohjeen mukaan"
      },
      {
        "icon": "mdi:link-variant",
        "title": "Ketjukäyttöisen jakopään huolto",
        "desc": "Tutkimme käynnistysäänet ja ajoitusvirheet sekä tarkastamme ketjun, kiristimen, ohjaimet ja liittyvät osat. Sovimme työn laajuudesta tarkastuksen ja osavalinnan jälkeen.",
        "time": "vianetsinnän tulosten mukaan"
      },
      {
        "icon": "mdi:stethoscope",
        "title": "Jakopään diagnostiikka",
        "desc": "Tutkimme ennen vaihtoa käynnistysäänet, epätasaisen käynnin ja Check Engine -vikakoodit sekä selvitämme ajomäärän, VIN- tai rekisteritunnuksen ja huoltohistorian.",
        "time": "ennen työn aloittamista"
      },
      {
        "icon": "mdi:water",
        "title": "Vesipumppu ja liittyvät osat",
        "desc": "Kun osiin pääsee käsiksi, arvioimme vesipumpun, akselitiivisteiden, rullien ja kiristimien kunnon sekä vuotojäljet. Tarvittaessa sovimme liittyvien osien vaihdosta etukäteen.",
        "time": "osien kunnon mukaan"
      }
    ],
    "processTitle": "Näin työ etenee",
    "processSteps": [
      {
        "num": "01",
        "title": "Auton tiedot",
        "text": "Selvitämme VIN- tai rekisteritunnuksen, moottorin, ajomäärän, oireet ja edellisen jakopäähuollon ajankohdan."
      },
      {
        "num": "02",
        "title": "Diagnostiikka ja osien valinta",
        "text": "Tarkastamme jakopään tyypin, käsillä olevien osien kunnon, mahdolliset äänet, vuodot ja ajoitusvirheet. Valitsemme moottoriin sopivan osasarjan."
      },
      {
        "num": "03",
        "title": "Työn laajuudesta sopiminen",
        "text": "Selitämme, mitkä osat on vaihdettava heti, mitkä ratkaisut riippuvat purkamisen jälkeen todettavasta kunnosta, kuinka kauan työ kestää ja mitä osia tarvitaan."
      },
      {
        "num": "04",
        "title": "Vaihto ja tarkastus",
        "text": "Teemme vaihdon, tarkastamme ajoitusmerkit ja kireyden sekä pyöritämme moottoria käsin ajoituksen varmistamiseksi. Kokoamisen jälkeen käynnistämme moottorin ja tarkastamme toiminnan."
      }
    ],
    "pricingTitle": "Mistä hinta muodostuu?",
    "pricingRows": [
      {
        "service": "Diagnostiikka ja osasarjan määrittely",
        "price": "Hinta lasketaan autokohtaisesti"
      },
      {
        "service": "Jakohihnan vaihto",
        "price": "Moottorin ja osasarjan varmistamisen jälkeen"
      },
      {
        "service": "Jakoketjun vaihto",
        "price": "Vianetsinnän ja työn laajuuden arvioinnin jälkeen"
      },
      {
        "service": "Vesipumppu, rullat, kiristimet ja akselitiivisteet",
        "price": "Osien kunnon ja moottorin rakenteen mukaan"
      }
    ],
    "pricingNote": "Lähetä tarkempaa hinta-arviota varten VIN- tai rekisteritunnus, ajomäärä ja tiedot edellisestä jakopäähuollosta. Varmistamme moottorin, valitsemme sopivan osasarjan ja sovimme työn laajuudesta ennen korjausta.",
    "trustItems": [
      {
        "icon": "mdi:car-search",
        "title": "Ensin tarkastus",
        "desc": "Emme vaihda osia sokkona, jos oire voi johtua toisesta osasta. Selvitämme ensin syyn ja ehdotamme sitten ratkaisua."
      },
      {
        "icon": "mdi:clipboard-text-clock",
        "title": "Sopimus ennen työn aloittamista",
        "desc": "Osasarjasta, liittyvistä osista, aikataulusta ja työn laajuudesta keskustellaan etukäteen."
      },
      {
        "icon": "mdi:shield-check",
        "title": "Tarkastamme koko jakopään",
        "desc": "Tutkimme hihnan tai ketjun lisäksi rullat, kiristimet, ohjaimet, akselitiivisteet ja mahdolliset vuotojäljet."
      },
      {
        "icon": "mdi:target",
        "title": "Ajoitusmerkkien ja ajoituksen täsmällisyys",
        "desc": "Jakopäätyössä olennaisia ovat oikea lukitus, tarkka ajoitus ja tarkastus kokoamisen jälkeen. Summittainen asennus ei riitä."
      },
      {
        "icon": "mdi:card-account-details-outline",
        "title": "Osavalinta VIN- tai rekisteritunnuksella",
        "desc": "Varmistamme moottorin, varustelun ja sopivan osasarjan ennen työn aloittamista välttääksemme virheet osavalinnassa."
      },
      {
        "icon": "mdi:check-decagram",
        "title": "Tarkastus kokoamisen jälkeen",
        "desc": "Vaihdon jälkeen tarkastamme käynnistymisen, moottorin toiminnan, poikkeavat äänet ja työn asianmukaisuuden."
      }
    ],
    "faqTitle": "Usein kysytyt kysymykset",
    "faqItems": [
      {
        "q": "Milloin jakohihna vaihdetaan?",
        "a": "Jakohihnan tarkastusta ja suunniteltua vaihtoa kannattaa harkita jo noin 60 000 km:n ajomäärästä alkaen. Joissakin moottoreissa vaihtoväli on pidempi, mutta tarkka väli riippuu aina valmistajasta, moottorityypistä, hihnan iästä, käyttöolosuhteista ja huoltohistoriasta. Tarkastus kannattaa tehdä ajoissa, jos edellisestä vaihdosta ei ole todisteita, hihna on noin 5-vuotias, näkyy öljyä tai halkeamia, kuuluu ääniä tai auto on juuri ostettu."
      },
      {
        "q": "Pitääkö jakoketju vaihtaa?",
        "a": "Jakoketju kestää yleensä hihnaa pidempään, eikä sille aina ole kiinteää vaihtoväliä. Sekin kuluu: ketjun venyminen tai kiristimen tai ohjaimien kuluminen voi aiheuttaa metallisia käynnistysääniä, ajoitusvirheitä ja epätasaista käyntiä. Ketjukäytön tarkastus on erityisen ajankohtainen 150 000 km:stä alkaen ja jo aiemmin, jos ilmenee ääniä, Check Engine -vikakoodeja tai epätasaista käyntiä."
      },
      {
        "q": "Voiko ajaa, jos ketju pitää ääntä käynnistettäessä?",
        "a": "Vianetsintää ei kannata lykätä. Lyhyt metallinen ääni voi liittyä ketjun venymiseen, kuluneeseen kiristimeen tai ohjaimiin tai liian alhaiseen öljynpaineeseen käynnistyksessä. Ajamisen jatkaminen kasvattaa ketjun hyppäämisen, ajoituksen muuttumisen ja vakavan moottorivaurion riskiä."
      },
      {
        "q": "Pitääkö vesipumppu vaihtaa jakohihnan kanssa?",
        "a": "Jos vesipumppu on jakohihnakäyttöinen tai siihen pääsee käsiksi purkamisen yhteydessä, sen vaihto jakopääsarjan kanssa on usein järkevää. Näin voidaan välttää uusi purkutyö ja pienentää vuotoriskiä uuden hihnan asennuksen jälkeen. Ratkaisu riippuu moottorin rakenteesta, ajomäärästä, pumpun ja akselitiivisteiden kunnosta sekä vuotojäljistä."
      },
      {
        "q": "Voiko vaihtaa vain hihnan ilman rullia ja kiristintä?",
        "a": "Teknisesti se on joskus mahdollista, mutta useimmiten koko jakopääsarjan vaihto on oikea ratkaisu. Rullat, kiristin ja muut osat toimivat yhdessä hihnan kanssa ja kuluvat myös. Vanhojen rullien tai kiristimen jättäminen voi lyhentää uuden hihnan käyttöikää ja lisätä uuden korjauksen riskiä."
      },
      {
        "q": "Saanko hinnan etukäteen?",
        "a": "Alustava hinta voidaan laskea VIN- tai rekisteritunnuksen, moottorin, ajomäärän ja huoltohistorian perusteella. Lopullinen hinta riippuu osasarjasta, moottorin rakenteesta, pääsystä jakopäähän ja liittyvien osien vaihtotarpeesta. Ennen työtä sovimme osista, työn laajuudesta, aikataulusta ja korjauksen etenemisestä."
      },
      {
        "q": "Mitä eroa on jakohihnalla ja apulaitehihnalla?",
        "a": "Jakohihna synkronoi kampiakselin ja nokka-akselien toiminnan moottorin sisällä. Apulaitehihna käyttää laturia, ilmastointikompressoria ja muita ulkoisia laitteita. Kyseessä ovat eri järjestelmät, eri hihnat ja eri huoltotyöt."
      },
      {
        "q": "Mitä teen, jos en tiedä, milloin jakopää on vaihdettu?",
        "a": "Aloita auton ja huoltohistorian tarkastuksesta. Jos vaihdosta ei ole todisteita, auto on juuri ostettu, ajomäärä epäilyttää tai hihna voi olla useita vuosia vanha, jakopää on turvallisinta tarkastuttaa etukäteen ja suunnitella vaihto tarvittaessa."
      },
      {
        "q": "Kuinka kauan jakohihnan tai jakoketjun vaihto kestää?",
        "a": "Aika riippuu moottorista, auton rakenteesta ja pääsystä jakopäähän. Hihnan vaihto kestää yleensä muutamasta tunnista yhteen työpäivään. Ketjukäytön työ on usein vaativampi ja voi kestää pidempään. Tarkka aika selviää auton tunnistamisen ja osavalinnan jälkeen."
      },
      {
        "q": "Miksi jakopää kannattaa vaihdattaa korjaamossa?",
        "a": "Jakopäätyössä tarvitaan akselien täsmällinen lukitus, oikea ajoitusmerkkien kohdistus, kireys ja tarkastus kokoamisen jälkeen. Asennusvirhe voi aiheuttaa epätasaista käyntiä, ajoitusvirheitä, venttiilivaurioita tai uuden korjaustarpeen."
      }
    ],
    "article": {
      "title": "Tärkeää tietoa ennen jakopään vaihtoa",
      "sections": [
        {
          "heading": "Jos huoltohistoria on tuntematon",
          "paragraphs": [
            "Käytetyn auton oston jälkeen ei pidä luottaa vain edellisen omistajan suulliseen ilmoitukseen. Jos hihnan tai ketjun vaihdosta ei ole asiakirjoja, jakopää kannattaa tarkastuttaa erikseen.",
            "Tämä on erityisen tärkeää moottoreissa, joissa hihnan katkeaminen tai ketjun hyppääminen voi vaurioittaa venttiilejä, mäntiä ja sylinterikantta."
          ]
        },
        {
          "heading": "Miksi vaihdetaan sarja yhden osan sijasta?",
          "paragraphs": [
            "Jakopään käyttöikä ei riipu vain hihnasta tai ketjusta. Siihen vaikuttavat myös rullat, kiristin, ohjaimet, akselitiivisteet ja jakopään käyttämä vesipumppu.",
            "Kulunut liittyvä osa voi lyhentää uuden sarjan käyttöikää tai aiheuttaa uuden purkutyön tarpeen."
          ],
          "columns": [
            {
              "title": "Tarkasta etukäteen",
              "items": [
                "Auton VIN- tai rekisteritunnus",
                "Ajomäärä ja huoltohistoria",
                "Edellisen jakopään vaihdon päivämäärä",
                "Käynnistysäänet ja ajoitusvirheet"
              ]
            },
            {
              "title": "Älä sivuuta",
              "items": [
                "Metallista ääntä tai rätinää käynnistyksessä",
                "Öljyn tai jäähdytysnesteen jälkiä jakopään alueella",
                "Epäselvää edellisen vaihdon ajankohtaa",
                "Check Engine -vikakoodeja venttiilien ajoituksesta"
              ]
            }
          ]
        },
        {
          "heading": "Miksi ajoitusmerkit ja pyöritys käsin ovat tärkeitä?",
          "paragraphs": [
            "Uuden hihnan tai ketjun asentaminen ei yksin riitä. Akselit on lukittava oikein, ajoitusmerkit kohdistettava, kireys tarkastettava ja moottoria pyöritettävä käsin ennen ensimmäistä käynnistystä.",
            "Tarkastuksella varmistetaan oikea venttiilien ajoitus, jakopään pyöriminen ilman ylimääräistä vastusta ja osien oikea asennus. Se pienentää kokoamisen jälkeisten virheiden ja uuden korjauksen riskiä."
          ]
        }
      ]
    },
    "articleSchema": {
      "headline": "Jakohihnan ja jakoketjun vaihto Tallinnassa: milloin tutkimusta tarvitaan ja mitä työhön kuuluu?",
      "description": "Mistä tietää jakohihnan tai -ketjun tarkastustarpeen, miksi liittyvät osat ovat tärkeitä ja miten vaihto etenee Mr.Carilla."
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/moottorin-korjaus",
        "icon": "mdi:engine",
        "label": "Liittyvä palvelu",
        "title": "Moottorin korjaus"
      },
      {
        "href": "/fi/palvelut/autodiagnostiikka",
        "icon": "mdi:car-search",
        "label": "Liittyvä palvelu",
        "title": "Autodiagnostiikka"
      },
      {
        "href": "/fi/palvelut/ostotarkastus",
        "icon": "mdi:file-search-outline",
        "label": "Liittyvä palvelu",
        "title": "Auton ostotarkastus"
      }
    ],
    "form": {
      "title": "Pyydä jakopään vaihtoaikaa",
      "subtitle": "Lähetä pyyntö. Soitamme ja varmistamme auton, moottorin ja tarvittavan osasarjan tiedot."
    },
    "jsonLdServiceDescription": "Jakohihnan tai -ketjun diagnostiikka ja vaihto Tallinnassa: osasarjan valinta sekä rullien, kiristimien, ohjaimien ja tarvittaessa vesipumpun vaihto.",
    "seo": {
      "title": "Jakohihnan ja jakoketjun vaihto Tallinnassa – Mr.Car",
      "description": "Jakohihnan ja jakoketjun vaihto Tallinnassa: diagnostiikka, jakopääsarja, rullat, kiristimet ja vesipumppu. Mr.Car, Kopli 82a."
    },
    "standalone": false
  },
  {
    "slug": "vaihteiston-korjaus",
    "allSlugs": {
      "ru": "remont-kpp",
      "ee": "kaigukastiremont",
      "en": "transmission-repair",
      "fi": "vaihteiston-korjaus"
    },
    "category": "Moottori ja voimansiirto",
    "navTitle": "Vaihteisto",
    "icon": "mdi:car-shift-pattern",
    "menuChildren": [
      {
        "slug": "automaattivaihteiston-korjaus",
        "label": "Automaattivaihteistot"
      },
      {
        "slug": "manuaalivaihteiston-korjaus",
        "label": "Manuaalivaihteistot"
      }
    ],
    "heroTitle": "Vaihteistojen korjaus",
    "heroLead": "Vaihteistokorjaus Tallinnassa: automaatti- ja manuaalivaihteistojen (DSG, ZF) diagnostiikka, huolto ja korjaus. Takuu palveluehtojen mukaan. Kopli 82a.",
    "heroImage": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80",
    "symptoms": [
      {
        "icon": "mdi:swap-vertical",
        "text": "Nykäisy vaihdettaessa"
      },
      {
        "icon": "mdi:volume-high",
        "text": "Vaihteisto humisee tai ulisee"
      },
      {
        "icon": "mdi:slip",
        "text": "Vaihteet luistavat"
      },
      {
        "icon": "mdi:oil-level",
        "text": "Vaihteistoöljyä vuotaa"
      },
      {
        "icon": "mdi:alert-circle",
        "text": "Automaattivaihteiston vikailmoitus mittaristossa"
      },
      {
        "icon": "mdi:timer-sand",
        "text": "Vaihtaminen viivästyy"
      }
    ],
    "servicesList": [
      "Automaatti-, manuaali- ja DSG-vaihteistojen diagnostiikka",
      "Vaihteistoöljyn ja suodattimen vaihto",
      "Kytkimen ja vauhtipyörän vaihto",
      "DSG-mekatroniikan korjaus",
      "Automaattivaihteiston venttiilikoneiston kunnostus",
      "Laakerien ja synkronointiosien vaihto"
    ],
    "seo": {
      "title": "Vaihteiston korjaus Tallinnassa | Diagnostiikka ja huolto",
      "description": "Vaihteistokorjaus Tallinnassa: automaatti- ja manuaalivaihteistojen (DSG, ZF) diagnostiikka, huolto ja korjaus. Takuu palveluehtojen mukaan. Kopli 82a."
    },
    "standalone": true,
    "listingDescription": "Vaihteistokorjaus Tallinnassa: automaatti- ja manuaalivaihteistojen (DSG, ZF) diagnostiikka, huolto ja korjaus. Takuu palveluehtojen mukaan. Kopli 82a."
  },
  {
    "slug": "pakoputken-korjaus",
    "allSlugs": {
      "ru": "glushiteli-svarka",
      "ee": "summutid-keevitus",
      "en": "exhaust-welding",
      "fi": "pakoputken-korjaus"
    },
    "category": "Moottori ja voimansiirto",
    "navTitle": "Pakoputki",
    "icon": "mdi:fire",
    "heroTitle": "Pakoputken korjaus",
    "heroLead": "Äänenvaimentimen ja pakoputkiston korjaus ja vaihto.",
    "heroImage": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80",
    "introTitle": "Äänenvaimentimen ja pakoputkiston korjaus",
    "introText": [
      "Puhki palanut äänenvaimennin aiheuttaa melua ja voi päästää pakokaasuja matkustamoon. Korjaamme ja vaihdamme pakoputkiston kaikki osat.",
      "Korjaamme äänenvaimentimia, resonaattoreita, katalysaattoreita ja jousto-osia. Hitsaustyöt ovat oma erillinen palvelunsa."
    ],
    "symptomsTitle": "Milloin pakoputki tarvitsee korjausta?",
    "symptoms": [
      {
        "icon": "mdi:volume-high",
        "text": "Pakoputki pitää kovaa ääntä"
      },
      {
        "icon": "mdi:smoke-detector-variant",
        "text": "Pakokaasun haju matkustamossa"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Moottorin tärinä"
      },
      {
        "icon": "mdi:water-alert",
        "text": "Liitoksista vuotaa kondenssivettä"
      },
      {
        "icon": "mdi:car-brake-low-pressure",
        "text": "Tehon puute"
      },
      {
        "icon": "mdi:flash-alert",
        "text": "Katalysaattorin vikakoodi (P0420)"
      }
    ],
    "afterSymptomsText": "Älä sivuuta pakoputkiston ongelmia – ne vaikuttavat suoraan moottorin toimintaan ja turvallisuuteen.",
    "servicesListTitle": "Palvelumme:",
    "servicesList": [
      "Äänenvaimentimen tai resonaattorin vaihto",
      "Katalysaattorin korjaus ja vaihto",
      "Pakoputkiston jousto-osan vaihto",
      "Pakokaasuvuotojen korjaus",
      "Kiinnikkeiden ja kumiripustimien vaihto",
      "Pakoputkiston diagnostiikka"
    ],
    "afterListText": "Työt tehdään käyntipäivänä. Käytämme laadukkaita materiaaleja ja myönnämme hitsaustöille takuun.",
    "promoBanner": {
      "enabled": false
    },
    "ctaSection": {
      "title": "Tarvitseeko pakoputki korjausta?",
      "text": "Tule ilman ajanvarausta tai lähetä pyyntö. Tarkastamme pakoputkiston ja sovimme hinnasta ennen työn aloittamista.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+3725646121"
    },
    "form": {
      "title": "Pyydä pakoputken korjausaikaa",
      "subtitle": ""
    },
    "seo": {
      "title": "Pakoputken korjaus Tallinnassa – Mr.Car",
      "description": "Äänenvaimentimen, katalysaattorin ja pakoputkiston korjaus Tallinnassa. Kopli 82a, Tallinn. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "slug": "hitsaustyot",
    "allSlugs": {
      "ru": "svarochnye-raboty",
      "ee": "keevitustood",
      "en": "welding-works",
      "fi": "hitsaustyot"
    },
    "category": "Moottori ja voimansiirto",
    "navTitle": "Metalli- ja hitsaustyöt",
    "listingTitle": "Metalli- ja hitsaustyöt",
    "icon": "mdi:hammer-wrench",
    "templateVariant": "service-deep-dive-v2",
    "bodyClass": "service-metalwork-page",
    "heroTitle": "Metalli- ja hitsaustyöt Tallinnassa",
    "heroLead": "Auton metalliosien leikkaus, työstö, sovitus, korjaus, valmistus ja hitsaus. Tarkastamme kohteen, sovimme korjaustavasta ja laskemme hinnan ennen työn aloittamista.",
    "heroImage": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80",
    "heroStats": [
      {
        "value": "50 €/tunti",
        "label": "työn hinta"
      },
      {
        "value": "etukäteen",
        "label": "sovimme työn laajuudesta ja hinnasta"
      },
      {
        "value": "tehtävän mukaan",
        "label": "valitsemme materiaalin ja korjausmenetelmän"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:alert-circle-outline",
        "label": "Milloin tarvitaan?"
      },
      {
        "href": "#types",
        "icon": "mdi:hammer-wrench",
        "label": "Työlajit"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:clipboard-search-outline",
        "label": "Kohteen arviointi"
      },
      {
        "href": "#process",
        "icon": "mdi:format-list-numbered",
        "label": "Työvaiheet"
      },
      {
        "href": "#pricing",
        "icon": "mdi:currency-eur",
        "label": "Hinnat"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymykset"
      }
    ],
    "introTitle": "Metalli- ja hitsaustyöt auton korjauksessa",
    "introText": [
      "Mr.Carilla korjaamme, kunnostamme ja valmistamme auton metalliosia. Leikkaamme ja työstämme metallia, poistamme vaurioituneita kohtia, sovitamme osat paikoilleen, kunnostamme kiinnityksiä ja hitsaamme alkutarkastuksen jälkeen.",
      "Työn laajuus riippuu materiaalista, metallin paksuudesta, osan sijainnista, ruostevaurioista ja kohteeseen pääsystä. Ennen korjausta asentaja arvioi osan kunnon ja sen, voidaanko osa kunnostaa turvallisesti vai pitääkö se vaihtaa.",
      "Korin kantavien rakenteiden, jousituksen kiinnitysten ja muiden turvallisuuden kannalta tärkeiden osien työt tehdään vasta metallin kunnon ja luotettavan korjauksen mahdollisuuden arvioinnin jälkeen."
    ],
    "urgencyBlock": {
      "icon": "mdi:shield-search",
      "title": "Metallin kunto on näkyvän vaurion kokoa tärkeämpi",
      "text": "Korroosio ja halkeamat voivat ulottua näkyvän alueen ulkopuolelle. Ennen leikkausta tai hitsausta tarkastetaan ympäröivä metalli, kiinnityskohdat ja työskentelytila turvallisen ja kestävän menetelmän valitsemiseksi."
    },
    "detailedSymptomsTitle": "Milloin metalli- ja hitsaustöitä tarvitaan?",
    "detailedSymptoms": [
      {
        "icon": "mdi:link-variant-off",
        "title": "Kiinnike tai kannatin on vaurioitunut",
        "desc": "Halkeama, muodonmuutos tai kiinnikkeen ruostuminen voi aiheuttaa välystä, tärinää ja ääniä. Tarkastuksen jälkeen ratkaistaan, korjataanko osa vai valmistetaanko tai asennetaanko uusi."
      },
      {
        "icon": "mdi:content-cut",
        "title": "Vaurioitunut kohta pitää leikata pois",
        "desc": "Ruostunut, vääntynyt tai aiemmin huonosti korjattu metalli poistetaan terveeseen materiaaliin asti. Tämän jälkeen kohta valmistellaan korjausta tai uutta osaa varten."
      },
      {
        "icon": "mdi:tools",
        "title": "Osa vaatii paikalleen sovittamista",
        "desc": "Jos uusi tai valmistettu osa ei sovi ilman muutoksia, teemme merkinnät, leikkauksen, porauksen, puhdistuksen ja tarkan sovituksen viereiset osat huomioiden."
      },
      {
        "icon": "mdi:bolt",
        "title": "Liitos on ruostunut tai vaurioitunut",
        "desc": "Juuttuneet kiinnitykset, katkenneet pultit ja vaurioituneet kierteet voivat vaatia metallin työstöä, paikallista lämmitystä, poraamista tai uuden kiinnityksen valmistusta."
      },
      {
        "icon": "mdi:fire",
        "title": "Metalliosassa on halkeama",
        "desc": "Ennen hitsausta tarkastetaan vaurion syy ja halkeamaa ympäröivä metalli. Hitsaus tehdään vain, jos sillä saadaan osa korjattua luotettavasti."
      },
      {
        "icon": "mdi:ruler-square",
        "title": "Tarvitaan yksilöllinen metalliosa",
        "desc": "Voimme valmistaa tai muokata mallin tai mittojen mukaan yksinkertaisia kiinnikkeitä, levyjä, kannattimia ja muita metalliosia, kun rakenteesta ja materiaalista on sovittu."
      }
    ],
    "riskStagesTitle": "Miksi hitsaus alkaa metallin valmistelusta?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Selvitämme vaurion rajat",
        "text": "Puhdistamme ja tarkastamme kohdan, jotta ruosteen, halkeaman tai muodonmuutoksen todellinen laajuus näkyy."
      },
      {
        "marker": "2",
        "title": "Valmistelemme terveen pohjan",
        "text": "Poistamme heikentyneen metallin, tasoitamme reunat ja sovitamme korjausosan. Liitoksen laatu riippuu suoraan valmistelusta."
      },
      {
        "marker": "3",
        "title": "Tarkastamme korjauksen tuloksen",
        "text": "Tarkastamme liitoksen, osan asennon ja kiinnityksen lujuuden. Tarvittaessa teemme sovitun lisäkäsittelyn ja suojauksen."
      }
    ],
    "engineTypesTitle": "Millaisia metallitöitä teemme?",
    "engineTypes": [
      {
        "icon": "mdi:content-cut",
        "title": "Metallityöt",
        "desc": "Leikkaus, poraus, puhdistus, vaurioituneiden osien irrotus, reunojen työstö ja metalliosien sovitus.",
        "brands": [
          "Leikkaus",
          "Poraus",
          "Sovitus"
        ]
      },
      {
        "icon": "mdi:fire",
        "title": "Hitsaustyöt",
        "desc": "Metalliosien, saumojen, kiinnikkeiden ja kannattimien kunnostus, kun metallin kunto ja korjattavuus on tarkastettu.",
        "brands": [
          "Kiinnikkeet",
          "Kannattimet",
          "Metalliosat"
        ]
      },
      {
        "icon": "mdi:ruler-square-compass",
        "title": "Valmistus ja muokkaus",
        "desc": "Yksinkertaisten levyjen ja kiinnikkeiden valmistus sekä olemassa olevien osien vahvistus tai muuttaminen mallin, mittojen tai asennuspaikan mukaan.",
        "brands": [
          "Levyt",
          "Kiinnikkeet",
          "Muokkaus"
        ]
      }
    ],
    "diagnosticsTitle": "Kohteen tarkastus ja arvio ennen työn aloittamista",
    "diagnosticsText": [
      "Valokuvasta voidaan arvioida työn luonnetta alustavasti. Lopullinen korjaustapa ja hinta määräytyvät auton tai osan tarkastuksessa.",
      "Ennen työn aloittamista sovimme, mitä irrotetaan, leikataan, korjataan tai valmistetaan, mitä materiaaleja tarvitaan ja mikä on arvioitu työaika."
    ],
    "diagnosticsChecklistTitle": "Arvioinnissa huomioidaan:",
    "diagnosticsChecklist": [
      "Metallin materiaali, paksuus ja todellinen kunto",
      "Korroosion, muodonmuutoksen tai vaurion laajuus",
      "Osan sijainti ja työskentelytila",
      "Osan kuormitus ja liitoksen lujuusvaatimukset",
      "Viereisten osien irrotustarve ja auton suojaus",
      "Metallin, kiinnitystarvikkeiden ja muiden materiaalien kulutus"
    ],
    "processTitle": "Näin metalli- ja hitsaustyöt etenevät",
    "processSteps": [
      {
        "num": "01",
        "title": "Auton tai osan tarkastus",
        "text": "Selvitämme tehtävän ja tarkastamme vaurion, metallin kunnon, kiinnityskohdat ja pääsyn korjauskohtaan."
      },
      {
        "num": "02",
        "title": "Korjausmenetelmän valinta",
        "text": "Arvioimme, voidaanko osa korjata vai tarvitaanko metallin osittainen vaihto, uuden osan valmistus tai koko kokonaisuuden vaihto."
      },
      {
        "num": "03",
        "title": "Hinnasta sopiminen",
        "text": "Sovimme etukäteen arvioidusta työajasta, työn hinnasta ja materiaaleista. Lisätyöt tehdään vain sopimisen jälkeen."
      },
      {
        "num": "04",
        "title": "Metallin valmistelu",
        "text": "Tarvittaessa irrotamme viereisiä osia, poistamme vaurioituneen metallin, puhdistamme työalueen ja sovitamme korjausosan."
      },
      {
        "num": "05",
        "title": "Korjaus tai valmistus",
        "text": "Teemme sovitut metalli- ja hitsaustyöt sekä seuraamme osan asentoa ja liitoksen laatua."
      },
      {
        "num": "06",
        "title": "Lopputarkastus",
        "text": "Tarkastamme kiinnityksen lujuuden, geometrian ja työn tuloksen. Tarvittaessa teemme sovitun viimeistelyn."
      }
    ],
    "pricingTitle": "Metalli- ja hitsaustöiden hinta",
    "pricingLead": {
      "text": "Tarkka hinta riippuu metallin kunnosta, osan saavutettavuudesta, valmistelutyöstä ja materiaaleista. Alustavan arvion voi saada valokuvasta ja lopullisen tarkastuksen jälkeen.",
      "strong": true
    },
    "pricingLabels": {
      "service": "Palvelu",
      "price": "Hinta"
    },
    "pricingRows": [
      {
        "service": "Metalli- ja hitsaustyöt",
        "price": "50 €/tunti"
      },
      {
        "service": "Metalli, kiinnitystarvikkeet ja muut materiaalit",
        "price": "veloitetaan erikseen"
      }
    ],
    "pricingNote": [
      "Vähimmäistyömäärä ja lopullinen työaika tarkentuvat kohteen tarkastuksessa.",
      "Pahasti vaurioituneiden tai tärkeiden kantavien rakenteiden työt otetaan vastaan vasta turvallisen korjauksen mahdollisuuden arvioinnin jälkeen."
    ],
    "trustItems": [
      {
        "icon": "mdi:clipboard-check-outline",
        "title": "Tarkastus ennen työtä",
        "desc": "Arvioimme ensin metallin kunnon ja luotettavan korjauksen mahdollisuuden."
      },
      {
        "icon": "mdi:calculator-variant-outline",
        "title": "Hinnasta sopiminen",
        "desc": "Selitämme työn sisällön, arvioidun ajan ja materiaalikustannukset."
      },
      {
        "icon": "mdi:shield-check-outline",
        "title": "Tuloksen tarkastus",
        "desc": "Korjauksen jälkeen tarkastamme liitoksen, kiinnityksen ja osan asennon."
      },
      {
        "icon": "mdi:car-wrench",
        "title": "Auton rakenteet huomioon",
        "desc": "Huomioimme viereiset laitteet, johdot, putket ja muut osat."
      },
      {
        "icon": "mdi:account-check-outline",
        "title": "Ei tarpeettomia työvaiheita",
        "desc": "Lisäpurku ja lisätyöt tehdään vain sopimisen jälkeen."
      },
      {
        "icon": "mdi:recycle",
        "title": "Metallijätteen keräys",
        "desc": "Irrotetut metalliosat ja työjätteet kerätään erikseen."
      }
    ],
    "faqTitle": "Usein kysyttyä metalli- ja hitsaustöistä",
    "faqItems": [
      {
        "q": "Mitä metallitöihin kuuluu?",
        "a": "Metallin leikkaus ja työstö, poraus, puhdistus, vaurioituneiden osien irrotus, osien sovitus, kiinnitysten kunnostus ja muut liittyvät työt. Tarkka sisältö riippuu tehtävästä."
      },
      {
        "q": "Mitä metalli- ja hitsaustyöt maksavat?",
        "a": "Työn hinta on 50 € tunnilta. Metalli, kiinnitystarvikkeet ja muut materiaalit veloitetaan erikseen. Lopullinen hinta määräytyy tarkastuksen ja työn laajuudesta sopimisen jälkeen."
      },
      {
        "q": "Voiko hinnan arvioida valokuvasta?",
        "a": "Valokuvasta voidaan antaa alustava arvio. Tarkka hinta ja korjausmenetelmä selviävät tarkastuksessa, sillä piilevä korroosio ja ahdas työskentelytila voivat lisätä valmistelutyötä."
      },
      {
        "q": "Voiko pahasti ruostuneen osan hitsata?",
        "a": "Se riippuu jäljellä olevan metallin paksuudesta ja lujuudesta. Jos pohjamateriaali on liian heikko, vaurioitunut kohta pitää leikata pois ja korvata tai koko osa vaihtaa."
      },
      {
        "q": "Valmistatteko metalliosia?",
        "a": "Voimme valmistaa tai muokata yksinkertaisia levyjä, kannattimia ja kiinnikkeitä mallin, mittojen tai asennuspaikan perusteella. Valmistuksen mahdollisuus arvioidaan ennen työn aloittamista."
      },
      {
        "q": "Korjaatteko auton pohjaa ja korin osia?",
        "a": "Paikalliset korjaukset tehdään metallin kunnon tarkastuksen jälkeen. Kantavissa ja pahasti vaurioituneissa rakenteissa arvioimme ensin turvallisen korjauksen mahdollisuuden ja suosittelemme tarvittaessa vaihtoa."
      },
      {
        "q": "Korjaatteko äänenvaimentimia ja pakoputkistoja?",
        "a": "Kyllä. Äänenvaimentimen ja pakoputkiston korjaus on erillinen palvelu. Siinä arvioidaan erikseen jousto-osan, resonaattorin, katalysaattorin, kiinnikkeiden ja muiden pakoputkiston osien kunto."
      },
      {
        "q": "Kuinka kauan työ kestää?",
        "a": "Aika riippuu työskentelytilasta, metallin kunnosta sekä osien irrotus- ja valmistustarpeesta. Annamme aika-arvion tarkastuksen ja tehtävän täsmentämisen jälkeen."
      }
    ],
    "promoBanner": {
      "enabled": false
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/pakoputken-korjaus",
        "icon": "mdi:car-turbocharger",
        "label": "Erillinen palvelu",
        "title": "Äänenvaimentimen ja pakoputkiston korjaus"
      },
      {
        "href": "/fi/palvelut/autokorjaus",
        "icon": "mdi:car-wrench",
        "label": "Yleiset korjaukset",
        "title": "Autokorjaus Tallinnassa"
      },
      {
        "href": "/fi/palvelut/alustan-korjaus",
        "icon": "mdi:car-lifted-pickup",
        "label": "Jos kiinnikkeet ovat vaurioituneet",
        "title": "Alustan diagnostiikka ja korjaus"
      }
    ],
    "ctaSection": {
      "title": "Tarvitsetko metalli- tai hitsaustöitä?",
      "text": "Lähetä valokuva ja lyhyt kuvaus tehtävästä. Arvioimme työn alustavasti ja ehdotamme tarkastusaikaa.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä aikaa metalli- ja hitsaustöihin",
      "subtitle": "Kuvaile tehtävä ja kerro auton tiedot. Varmistamme yksityiskohdat ennen ajan sopimista."
    },
    "jsonLdServiceDescription": "Metalli- ja hitsaustyöt Tallinnassa: metallin leikkaus, työstö ja sovitus sekä auton kiinnikkeiden ja metalliosien korjaus ja valmistus.",
    "seo": {
      "title": "Metalli- ja hitsaustyöt Tallinnassa – Mr.Car",
      "description": "Metalli- ja hitsaustyöt Tallinnassa: auton metalliosien leikkaus, työstö, sovitus ja korjaus. Työn hinta 50 €/tunti."
    },
    "standalone": false
  },
  {
    "slug": "alustan-korjaus",
    "allSlugs": {
      "ru": "remont-podveski",
      "ee": "veermiku-remont",
      "en": "suspension-repair",
      "fi": "alustan-korjaus"
    },
    "category": "Alusta",
    "navTitle": "Jousitus",
    "icon": "mdi:car-lifted-pickup",
    "templateVariant": "service-deep-dive-v2",
    "bodyClass": "service-brakes-page service-suspension-page",
    "extraStyles": [
      "/services/transmission.css?v=6",
      "/services/brakes.css?v=11"
    ],
    "heroTitle": "Alustan diagnostiikka ja korjaus Tallinnassa",
    "heroLead": "Kolina töyssyissä, ohjauspyörän tärinä, auton puoltaminen tai renkaiden epätasainen kuluminen? Teemme myös vaativat alustan tutkimukset ja korjaukset: iskunvaimentimet, tukivarret, pallonivelet, kumimetallihelat, pyöränlaakerit ja muut jousituksen osat. 3D-pyöränsuuntaus sekä välysten ja alustageometrian tarkastus.",
    "heroImage": "/pics/suspension-hero.webp",
    "heroStats": [
      {
        "value": "3 000+",
        "label": "vaihdettua alustan osaa"
      },
      {
        "value": "15+",
        "label": "vuotta erikoisosaamista"
      },
      {
        "value": "joka toinen",
        "label": "auto tarvitsee alustan korjauksen jälkeen 3D-pyöränsuuntauksen"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:alert-circle-outline",
        "label": "Oireet"
      },
      {
        "href": "#types",
        "icon": "mdi:car-lifted-pickup",
        "label": "Jousitustyypit"
      },
      {
        "href": "#services",
        "icon": "mdi:wrench",
        "label": "Palvelut"
      },
      {
        "href": "#pricing",
        "icon": "mdi:currency-eur",
        "label": "Hinnat"
      },
      {
        "href": "#reviews",
        "icon": "mdi:star",
        "label": "Arviot"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymyksiä"
      }
    ],
    "introTitle": "Alustan diagnostiikan ja korjauksen osaamista Tallinnassa",
    "introText": [
      "Mr.Carin alustakorjaus sisältää tarkan vianetsinnän ja vaativatkin korjaukset: kaikkien osien tarkastuksen, kuluneiden osien vaihdon ja lopuksi 3D-pyöränsuuntauksen. Korjaamme BMW-, Audi-, Mercedes-Benz-, Volkswagen-, Škoda-, Toyota-, Volvo-, Porsche-, Ford-, Hyundai- ja Kia-autoja sekä muita merkkejä. Käytämme OEM-osia ja laadukkaita tarvikeosia tunnetuilta valmistajilta, kuten Lemförder, Sachs, Bilstein, Febi, Meyle ja TRW. Diagnostiikka alkaen 25 €.",
      "Jousitus huolehtii auton vakaudesta, hallittavuudesta ja renkaiden jatkuvasta kosketuksesta tiehen. Siihen kuuluvat iskunvaimentimet, jouset, tukivarret, kumimetallihelat, pallonivelet, pyöränlaakerit, kallistuksenvakaajat ja jousituksen tuet.",
      "Viron oloissa alusta joutuu kovalle kuormitukselle. Lämpötilavaihtelut, tiesuola, raitiotiekiskot, tien saumat ja talven jälkeiset kuopat nopeuttavat huomattavasti iskunvaimentimien, helojen, pallonivelten ja pyöränlaakerien kulumista.",
      "Koeajo, välysten tutkiminen ja tarkastus nosturilla auttavat paikantamaan vian tarkasti ja vaihtamaan vain kuluneet osat ilman ehjien osien tarpeetonta vaihtoa."
    ],
    "urgencyBlock": {
      "icon": "mdi:alert-decagram",
      "title": "Jousitus varoittaa usein viasta etukäteen",
      "text": "Kolina epätasaisella tiellä, ohjauspyörän tärinä ja poikkeavat äänet ilmenevät yleensä jo ennen osien kriittistä kulumista. Ajoissa tehty diagnostiikka paikantaa syyn ja ehkäisee muiden alustan osien lisäkulumista."
    },
    "detailedSymptomsTitle": "Alustavikojen tavallisimmat oireet",
    "detailedSymptoms": [
      {
        "tone": "critical",
        "icon": "mdi:volume-high",
        "title": "Kolina tien epätasaisuuksissa",
        "desc": "Kolina kuopissa, hidasteissa tai raitiotiekiskoilla viittaa jousituksen kulumiseen. Vaimea yksittäinen kolahdus liittyy usein tukivarren heloihin tai joustintuen yläpäähän. Metallinen, ohjauspyörään tuntuva kolina voi kertoa pallonivelten, raidetangonpäiden tai muiden ohjausosien kulumisesta."
      },
      {
        "icon": "mdi:vibrate",
        "title": "Ohjauspyörän tärinä tai vatkaaminen",
        "desc": "Ohjauspyörä tärisee tietyssä nopeudessa, yleensä 80–120 km/h, tai jatkuvasti. Mahdollisia syitä ovat pyörien epätasapaino, vääntyneet jarrulevyt, kulunut pyöränlaakeri tai ohjauksen ja jousituksen välykset."
      },
      {
        "icon": "mdi:tire",
        "title": "Renkaiden epätasainen kuluminen",
        "desc": "Kulutuspinnan sisä- tai ulkoreunan nopeampi kuluminen viittaa virheellisiin pyöränkulmiin tai alustan kulumiseen. Syynä voivat olla kuluneet helat, tukivarret, pallonivelet tai alustan välykset. Korjauksen jälkeen suosittelemme 3D-pyöränsuuntausta oikean pyöräasennon ja tasaisen rengaskulumisen varmistamiseksi."
      },
      {
        "icon": "mdi:car-brake-alert",
        "title": "Korin kallistelu ja epävakaus jarrutuksessa",
        "desc": "Selvä kallistelu kaarteissa tai voimakas eteen niiaaminen jarrutuksessa on tyypillinen merkki kuluneista iskunvaimentimista. Vakaus heikkenee, jarrutusmatka pitenee ja renkaiden kosketus tiehen vähenee."
      },
      {
        "icon": "mdi:car-traction-control",
        "title": "Auto puoltaa",
        "desc": "Jos auto vetää jatkuvasti vasemmalle tai oikealle, syynä voi olla virheellinen pyöränsuuntaus, kulunut alusta tai iskun vääntämä osa. Tarvitaan alustageometrian tarkastus ja 3D-pyöränsuuntaus."
      },
      {
        "tone": "critical",
        "icon": "mdi:oil",
        "title": "Öljyä iskunvaimentimen pinnalla",
        "desc": "Öljyinen joustintuki tai iskunvaimennin kertoo vuodosta. Kun neste vähenee, vaimennin ei enää hillitse jousituksen liikettä tehokkaasti. Tasaisen toiminnan säilyttämiseksi iskunvaimentimet suositellaan vaihtamaan pareittain samalle akselille."
      }
    ],
    "riskStagesTitle": "Mitä tapahtuu, jos alustan korjausta lykkää?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Ensimmäiset kulumisen merkit",
        "text": "Lievä kolina töyssyissä johtuu usein helojen, vakaajatankojen tai jousituksen tukien kulumisesta. Tässä vaiheessa yleensä riittää yksittäisten kuluneiden osien vaihto laajan korjauksen sijaan."
      },
      {
        "marker": "2",
        "title": "Välykset ja kuluminen lisääntyvät",
        "text": "Käytön jatkuessa välykset kasvavat, pyöränkulmat muuttuvat ja renkaat kuluvat nopeammin. Myös pallonivelet, tukivarret ja pyöränlaakerit kuormittuvat lisää. Korjauksen jälkeen suositellaan 3D-pyöränsuuntausta."
      },
      {
        "marker": "3",
        "title": "Epävakaus ja hallittavuuden heikkeneminen",
        "text": "Pahasti kulunut alusta heikentää vakautta, pidentää jarrutusmatkaa ja aiheuttaa tärinää ajonopeudessa. Joskus useita osia vaurioituu samalla, jolloin korjaus on huomattavasti vaikeampi ja kalliimpi."
      }
    ],
    "diagnosticsTitle": "MIKSI ALUSTA KULUU TALLINNASSA VALMISTAJAN ARVIOTA NOPEAMMIN?",
    "diagnosticsText": [
      "Tiesuola, lämpötilavaihtelut, raitiotiekiskot ja talven jälkeiset epätasaisuudet kuormittavat alustaa. Helat, vakaajatangot, pallonivelet, raidetangonpäät ja iskunvaimentimet kuluvat nopeammin.",
      "Kova isku kuoppaan tai reunakiveen voi muuttaa alustageometriaa ja pyöränkulmia sekä aiheuttaa puoltamista ja epätasaista rengaskulumista. Säännöllinen diagnostiikka ja 3D-pyöränsuuntaus auttavat havaitsemaan ongelman ennen vakavia vikoja.",
      "Suosittelemme alustan tarkastusta kausittaisen renkaanvaihdon yhteydessä tai 10 000 km:n välein."
    ],
    "engineTypesTitle": "Huoltamamme jousitustyypit",
    "engineTypes": [
      {
        "icon": "mdi:car-cog",
        "title": "MacPherson-jousitus",
        "desc": "Yleinen etujousitus muun muassa Volkswagen Golfissa, Skoda Octaviassa, Ford Focuksessa, Toyota Corollassa ja Hyundai Elantrassa. Siihen kuuluvat joustintuki, jousi, yläpään laakeri ja alatukivarsi. Tavallisimpia vikoja ovat yläpään laakerien, tukivarren helojen ja pallonivelten kuluminen sekä iskunvaimentimen vuodot.",
        "brands": [
          "Lemförder",
          "TRW",
          "Sachs",
          "Bilstein"
        ]
      },
      {
        "icon": "mdi:axis-arrow",
        "title": "Monivarsijousitus",
        "desc": "Käytössä BMW-, Audi- ja Mercedes-Benz-autoissa sekä monissa keski- ja ylemmän luokan autoissa. Useat erilliset tukivarret kullakin pyörällä tuovat tarkkaa ohjattavuutta ja ajomukavuutta. Tarkastamme välykset, helat ja alustageometrian. Korjauksen jälkeen tehdään 3D-pyöränsuuntaus.",
        "brands": [
          "Lemförder",
          "Meyle",
          "TRW"
        ]
      },
      {
        "icon": "mdi:car-back",
        "title": "Yhdystukiakselisto",
        "desc": "Volkswagen Polo, Skoda Rapid, Kia Rio, Hyundai Solaris, Renault Logan ja muut B- ja C-luokan autot. Yksinkertainen ja luotettava takajousitus, jossa on vähän liikkuvia osia. Tavallisimpia vikoja ovat akselipalkin helojen sekä vakaajan kumien ja tankojen kuluminen.",
        "brands": [
          "TRW",
          "Lemförder",
          "Febi"
        ]
      },
      {
        "icon": "mdi:air-filter",
        "title": "Ilmajousitus",
        "desc": "Audi A6/A8/Q7, BMW 5/7-sarja, Mercedes-Benz E/S-sarja, Porsche Cayenne, Volkswagen Touareg, Volvo XC90 ja muut ilmajousitetut mallit. Tutkimme ilmapalkeet, kompressorit, venttiililohkot, korkeustunnistimet ja vuodot. Arvioimme toimintaa korin korkeuden, nousunopeuden ja piirien jäännöspaineen perusteella.",
        "brands": [
          "Arnott",
          "Dunlop",
          "Continental OEM"
        ]
      }
    ],
    "symptomsTitle": "Alustavikojen tavallisimmat oireet",
    "symptoms": [
      {
        "icon": "mdi:volume-high",
        "text": "Kolina tien epätasaisuuksissa"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Ohjauspyörän tärinä tai vatkaaminen"
      },
      {
        "icon": "mdi:tire",
        "text": "Renkaiden epätasainen kuluminen"
      },
      {
        "icon": "mdi:car-traction-control",
        "text": "Auto puoltaa"
      },
      {
        "icon": "mdi:car-brake-alert",
        "text": "Korin kallistelu ja epävakaus jarrutuksessa"
      },
      {
        "icon": "mdi:oil",
        "text": "Öljyä iskunvaimentimen pinnalla"
      }
    ],
    "afterSymptomsText": "Jousitus vaikuttaa suoraan hallittavuuteen, jarrutusmatkaan ja renkaiden käyttöikään. Tule tutkimukseen jo ensimmäisten oireiden ilmetessä.",
    "servicesListTitle": "Alustan korjauspalvelut:",
    "servicesList": [
      "Alustan diagnostiikka",
      "Helojen ja tukivarsien vaihto",
      "Pallonivelten vaihto",
      "Iskunvaimentimien ja joustintukien vaihto",
      "Pyöränlaakerien vaihto",
      "Vakaajatankojen ja vakaajan kumien vaihto",
      "3D-pyöränsuuntaus"
    ],
    "afterListText": "Sovimme tarkan hinnan diagnostiikan jälkeen ennen korjausta.",
    "serviceCardsTitle": "Alustan diagnostiikka- ja korjauspalvelumme",
    "serviceCards": [
      {
        "featured": true,
        "icon": "mdi:stethoscope",
        "title": "Jousituksen diagnostiikka",
        "desc": "Koeajo, tarkastus nosturilla sekä välysten, poikkeavien äänien, pallonivelten, raidetangonpäiden, pyöränlaakerien, iskunvaimentimien, helojen ja suojakumien tarkastus.",
        "price": "alkaen 25 €",
        "time": "30–45 min"
      },
      {
        "icon": "mdi:axis-arrow",
        "title": "Tukivarren helojen vaihto",
        "desc": "Kuluneen helan poispuristus ja uuden asennus valmistajan kiristysmomentteja noudattaen jousituksen ollessa kuormitettuna. Korjauksen jälkeen suositellaan pyöränkulmien tarkastusta. Tavallinen työ Volkswagen Passatissa, Audi A6:ssa ja Škoda Superbissa.",
        "price": "alkaen 43 €",
        "time": "alkaen 1 tunti"
      },
      {
        "icon": "mdi:car-lifted-pickup",
        "title": "Tukivarren vaihto",
        "desc": "Suositellaan, jos tukivarsi on vääntynyt, kiinnityskohdat vaurioituneet tai useita heloja ja pallonivel ovat kuluneet samalla. Vaihdon jälkeen tehdään 3D-pyöränsuuntaus.",
        "price": "alkaen 43 €",
        "time": "1–1,5 tuntia"
      },
      {
        "icon": "mdi:circle-outline",
        "title": "Pallonivelen vaihto",
        "desc": "Pallonivelen tai kiinteällä pallonivelellä varustetun tukivarren vaihto. Korjauksen jälkeen tarkastetaan välykset ja pyöränkulmat. Tavallinen työ Ford Focuksessa, BMW X5:ssä ja Volkswagen Transporterissa.",
        "price": "alkaen 43 €",
        "time": "1–2 tuntia"
      },
      {
        "icon": "mdi:car-lifted-pickup",
        "title": "Iskunvaimentimien vaihto",
        "desc": "Iskunvaimentimien, yläpään laakerien, suojakumien ja pohjaanlyöntikumien vaihto. Vaimentimet vaihdetaan pareittain samalle akselille. Korjauksen jälkeen tehdään tarkastus ja 3D-pyöränsuuntaus. Huollamme usein Volkswagen Passatin, BMW 5-sarjan ja Mercedes-Benz E-sarjan alustoja.",
        "price": "alkaen 65 € / kpl",
        "time": "1,5–2 tuntia"
      },
      {
        "icon": "mdi:circle-double",
        "title": "Pyöränlaakerin vaihto",
        "desc": "Pyöränlaakerin vaihto sekä asennuspintojen, jarrulevyn ja ABS-anturin tarkastus. Asennuksen jälkeen varmistetaan, ettei ole välystä tai poikkeavaa ääntä.",
        "price": "alkaen 65 €",
        "time": "1,5–2 tuntia"
      },
      {
        "icon": "mdi:wrench",
        "title": "Vakaajatankojen ja vakaajan kumien vaihto",
        "desc": "Poistaa alustan kolinaa ja välyksiä epätasaisella tiellä. Tavallinen työ Volkswagen Golfissa, Škoda Octaviassa, Ford Focuksessa ja muissa kaupunkiautoissa.",
        "price": "alkaen 25 €",
        "time": "0,5–1 tuntia"
      },
      {
        "featured": true,
        "icon": "mdi:align-horizontal-distribute",
        "title": "Pyöränkulmien 3D-säätö",
        "desc": "Pyöränkulmien tarkastus ja säätö nykyaikaisella 3D-laitteistolla palauttaa alustageometrian, vähentää rengaskulumista ja parantaa vakautta. Suositellaan alustan korjauksen ja ohjausosien vaihdon jälkeen.",
        "price": "alkaen 60 €",
        "time": "1 tunti"
      }
    ],
    "processTitle": "Miten alustan diagnostiikka ja korjaus etenevät Mr.Carilla?",
    "processSteps": [
      {
        "num": "01",
        "title": "Koeajo ja alustava diagnostiikka",
        "text": "Asentaja paikantaa koeajolla kolinat, tärinän ja toiminnan poikkeamat. Sen jälkeen alusta tarkastetaan nosturilla."
      },
      {
        "num": "02",
        "title": "Kunnon tutkimus ja korjauksesta sopiminen",
        "text": "Tarkastamme kaikki alustan osat ja tunnistamme vaihtotarpeet. Sovimme osien ja työn hinnasta sekä 3D-säädön tarpeesta ennen aloittamista."
      },
      {
        "num": "03",
        "title": "Korjaus valmistajan menetelmällä",
        "text": "Käytämme OEM-osia ja laadukkaita tarvikeosia, kuten Lemförder, Sachs, Bilstein ja TRW. Alustan kierreliitokset kiristetään jousituksen käyttöasennossa valmistajan momenttien mukaan."
      },
      {
        "num": "04",
        "title": "Pyöränkulmien 3D-säätö",
        "text": "Tukivarsien, pallonivelten, ohjausosien tai iskunvaimentimien vaihdon jälkeen säädämme alustageometrian 3D-laitteistolla. Tarvittaessa säädetään auraus, camber ja caster sekä tarkastetaan arvot ennen säätöä ja sen jälkeen."
      },
      {
        "num": "05",
        "title": "Takuu tehdyille töille",
        "text": "Takuu kattaa tehdyt työt ja asennetut osat Mr.Carin palveluehtojen mukaisesti."
      }
    ],
    "pricingTitle": "Alustan diagnostiikan ja korjauksen hinta",
    "pricingRows": [
      {
        "service": "Alustan diagnostiikka",
        "price": "25 €",
        "price2": "—"
      },
      {
        "service": "Tukivarren helan vaihto",
        "price": "25 €",
        "price2": "50 €"
      },
      {
        "service": "Kokonaisen tukivarren vaihto",
        "price": "40 €",
        "price2": "120 €"
      },
      {
        "service": "Pallonivelen vaihto",
        "price": "35 €",
        "price2": "80 €"
      },
      {
        "service": "Vakaajatangon tai vakaajan kumin vaihto",
        "price": "20 €",
        "price2": "40 €"
      },
      {
        "service": "Iskunvaimentimen tai joustintuen vaihto (pari)",
        "price": "90 €",
        "price2": "180 €"
      },
      {
        "service": "Pyöränlaakerin vaihto",
        "price": "50 €",
        "price2": "120 €"
      },
      {
        "service": "3D-pyöränsuuntaus",
        "price": "60 €",
        "price2": "—"
      }
    ],
    "pricingNote": "Osineen ilmoitetut kokonaishinnat koskevat VW Golfia / Skoda Octaviaa ja keskihintaisia varaosia. BMW-, Audi- ja Mercedes-hinnat tarkennetaan aikaa sovittaessa. Ilmajousitus hinnoitellaan erikseen. Tarkka hinta sovitaan ennen korjausta.",
    "reviewsTitle": "Asiakkaiden arvioita",
    "ratingSummary": {
      "score": "4.9",
      "metaStrong": "Google-arviot",
      "metaText": "yli 120 arvion perusteella"
    },
    "reviews": [
      {
        "text": "”Talven jälkeen etupää kolisi jokaisessa kuopassa. Asun Kalamajassa, jossa on raitiotiekiskoja 200 metrin välein. Mr.Carilla syy löytyi puolessa tunnissa: etujoustintuen yläpään laakeri ja vakaajatanko. Ne vaihdettiin päivässä. Hinta vastasi arviota.”",
        "author": "Алексей В.",
        "car": "VW Golf VII, Kalamaja"
      },
      {
        "text": "”BMW F30:n ohjauspyörä alkoi täristä 100 km/h:n nopeudessa. Kävin kahdessa korjaamossa, jotka puhuivat tasapainotuksesta. Mr.Carilla löytyi kulunut etupyöränlaakeri. Se vaihdettiin päivässä ja tärinä katosi kokonaan. Samalla tehtiin 3D-pyöränsuuntaus.”",
        "author": "Дмитрий К.",
        "car": "BMW 320i F30, Tallinn"
      },
      {
        "text": "”Audi A4:n renkaiden sisäreuna kului muuta pintaa nopeammin. Takana oli kuoppaan Koplissa osumisen jälkeen vääntynyt tukivarsi. Tukivarsi vaihdettiin ja pyöränkulmat säädettiin 3D-laitteella. Nyt renkaat kuluvat tasaisesti.”",
        "author": "Наталья С.",
        "car": "Audi A4 B8, Põhja-Tallinn"
      }
    ],
    "trustItems": [
      {
        "icon": "mdi:shield-check",
        "title": "12 kuukauden takuu",
        "desc": "Kirjallinen takuu osille ja tehdyille töille."
      },
      {
        "icon": "mdi:car-cog",
        "title": "Lemförder, Sachs, Bilstein, TRW",
        "desc": "Vain tunnettuja ja luotettavia varaosavalmistajia."
      },
      {
        "icon": "mdi:car-lifted-pickup",
        "title": "Kiristys kuormitettuna",
        "desc": "Kiristämme pulttiliitokset vasta auton ollessa pyörillään. Näin helojen käyttöikä pitenee."
      }
    ],
    "faqTitle": "Usein kysyttyä alustan diagnostiikasta ja korjauksesta",
    "faqItems": [
      {
        "q": "Kuinka usein alusta kannattaa tarkastuttaa Virossa?",
        "a": "Suosittelemme tarkastusta kahdesti vuodessa renkaanvaihdon yhteydessä loka–marraskuussa ja maalis–huhtikuussa. Kevättarkastus on erityisen tärkeä, sillä tiesuola ja lämpötilavaihtelut kuluttavat heloja ja suojakumeja. Mr.Carin alustadiagnostiikka maksaa 25 €."
      },
      {
        "q": "Tarvitaanko pyöränsuuntaus iskunvaimentimien tai tukivarsien vaihdon jälkeen?",
        "a": "Kyllä. Jousituksen osiin kohdistuva työ muuttaa pyöränkulmien geometriaa. Jo 0,5°:n camber-poikkeama voi aiheuttaa epätasaista kulumista 10 000–15 000 km:n aikana. Mr.Carin 3D-pyöränsuuntaus alkaen 60 €."
      },
      {
        "q": "Mitä pallonivelen vaihto Tallinnassa maksaa?",
        "a": "VW Golfin tai Skoda Octavian pallonivelen vaihto osineen alkaen 80 €. BMW 3-sarjassa kokonaishinta alkaen 120–150 €. Hinta riippuu rakenteesta: joissakin autoissa nivelen voi vaihtaa erikseen, toisissa vain tukivarren kanssa."
      },
      {
        "q": "Kuinka kauan iskunvaimentimet kestävät Viron oloissa?",
        "a": "Valmistajien arvio on 80 000–100 000 km. Tallinnan kuopat, raitiotiekiskot ja lämpötilavaihtelut lyhentävät käytännön keston 60 000–80 000 km:iin. Vaihdamme vaimentimet pareittain samalle akselille."
      },
      {
        "q": "Voiko kuluneella pallonivelellä ajaa?",
        "a": "Ei. Kriittisesti kulunut nivel voi irrota pesästään ajossa, jolloin pyörä kääntyy auton alle ja hallinta menetetään. Jos tarkastuksessa löytyy pallonivelen välystä, korjausta ei pidä lykätä."
      },
      {
        "q": "Miksi renkaat kuluvat epätasaisesti?",
        "a": "Epätasainen kuluminen johtuu virheellisistä pyöränkulmista. Syynä voivat olla kuluneet tukivarret tai helat, kuoppaan osumisen vääntämä tukivarsi tai kuluneet raidetangonpäät. Ensin korjataan syy, sitten tehdään 3D-säätö."
      },
      {
        "q": "Mitä täydellinen alustan diagnostiikka maksaa?",
        "a": "Mr.Carin alustadiagnostiikka maksaa 25 €. Siihen kuuluu koeajo, tarkastus nosturilla, kaikkien nivelten välysten tutkiminen sekä iskunvaimentimien, helojen ja suojakumien kunnon arviointi. Jos auto korjataan meillä, diagnostiikan hinta hyvitetään työstä."
      },
      {
        "q": "Huollatteko ilmajousitusta?",
        "a": "Kyllä. Huollamme Audi A6/A8/Q7-, BMW 5/7-sarjan, Mercedes E/S-sarjan ja Volvo XC90:n ilmajousituksia. Paikannamme ilmalinjojen vuodot ja tarkastamme ilmapalkeet sekä kompressorin. Käytämme Arnott- ja Continental OEM -osia."
      }
    ],
    "crossLinks": [
      {
        "href": "/fi/palvelut/jarruhuolto",
        "icon": "mdi:car-brake-alert",
        "label": "Liittyvä palvelu",
        "title": "Jarrujen korjaus ja jarrupalojen vaihto"
      },
      {
        "href": "/fi/palvelut/rengaspalvelut",
        "icon": "mdi:tire",
        "label": "Liittyvä palvelu",
        "title": "Rengastyöt"
      },
      {
        "href": "/fi/palvelut/autohuolto",
        "icon": "mdi:car-cog",
        "label": "Liittyvä palvelu",
        "title": "Huolto ja diagnostiikka"
      }
    ],
    "promoBanner": {
      "enabled": false
    },
    "ctaSection": {
      "title": "Tarvitsetko alustan diagnostiikkaa?",
      "text": "Lähetä ajanvarauspyyntö verkossa. Tarkastamme alustan, näytämme kriittiset kohdat ja sovimme korjauksesta ennen työn aloittamista.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä alustadiagnostiikka-aikaa",
      "subtitle": ""
    },
    "seo": {
      "title": "Alustan diagnostiikka ja korjaus Tallinnassa – Mr.Car",
      "description": "Alustan diagnostiikka ja korjaus Tallinnassa: iskunvaimentimet, tukivarret, pallonivelet, helat, pyöränlaakerit ja 3D-pyöränsuuntaus. Takuu 12 kuukautta."
    },
    "standalone": false
  },
  {
    "slug": "jarruhuolto",
    "allSlugs": {
      "ru": "zamena-tormoznyh-kolodok",
      "ee": "piduriklotside-vahetus",
      "en": "brake-pads-replacement",
      "fi": "jarruhuolto"
    },
    "category": "Jarrut",
    "navTitle": "Jarrut",
    "icon": "mdi:car-brake-alert",
    "menuChildren": [
      {
        "slug": "levyjarrujen-korjaus",
        "label": "Levyjarrut"
      },
      {
        "slug": "rumpujarrujen-korjaus",
        "label": "Rumpujarrut"
      }
    ],
    "heroTitle": "Jarrujen korjaus ja jarrupalojen vaihto Tallinnassa",
    "heroLead": "Jarrujen korjaus ja jarrupalojen vaihto Tallinnassa: palat, levyt, satulat, jarruneste ja ABS. Takuu palveluehtojen mukaan. Kopli 82a.",
    "heroImage": "/pics/brake-system-hero.webp",
    "symptoms": [
      {
        "icon": "mdi:volume-high",
        "text": "Jarrujen vinkuminen tai kirskuminen"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Polkimen tärinä tai sykkiminen"
      },
      {
        "icon": "mdi:car-brake-low-pressure",
        "text": "Pehmeä tai painuva jarrupoljin"
      },
      {
        "icon": "mdi:car-traction-control",
        "text": "Auto puoltaa jarrutuksessa"
      },
      {
        "icon": "mdi:alert-circle",
        "text": "ABS- tai ESP-valo palaa"
      },
      {
        "icon": "mdi:thermometer-alert",
        "text": "Palaneen haju ajon jälkeen"
      }
    ],
    "servicesList": [
      "Jarrujen diagnostiikka",
      "Etu- ja takajarrupalojen vaihto",
      "Jarrulevyjen vaihto",
      "Jarrusatuloiden korjaus",
      "Jarrujen työsylinterien vaihto",
      "Jarrunesteen vaihto",
      "ABS-järjestelmän diagnostiikka ja korjaus"
    ],
    "seo": {
      "title": "Jarrujen korjaus ja jarrupalojen vaihto Tallinnassa – Mr.Car",
      "description": "Jarrujen korjaus ja jarrupalojen vaihto Tallinnassa: palat, levyt, satulat, jarruneste ja ABS. Takuu palveluehtojen mukaan. Kopli 82a."
    },
    "standalone": true,
    "listingDescription": "Jarrujen korjaus ja jarrupalojen vaihto Tallinnassa: palat, levyt, satulat, jarruneste ja ABS. Takuu palveluehtojen mukaan. Kopli 82a."
  },
  {
    "slug": "rengaspalvelut",
    "allSlugs": {
      "ru": "shinomontazh",
      "ee": "rehvitood",
      "en": "tire-service",
      "fi": "rengaspalvelut"
    },
    "category": "Renkaat ja pyörät",
    "navTitle": "Rengastyöt",
    "icon": "mdi:tire",
    "heroTitle": "Rengastyöt",
    "heroLead": "Kausivaihdot, tasapainotus ja rengasrikkojen korjaus. Nopeasti ja huolellisesti ilman jonotusta.",
    "heroImage": "/pics/tire-service-hero.webp",
    "introTitle": "Rengastyöt Mr.Carilla",
    "introText": [
      "Rengastyö vaikuttaa yksinkertaiselta mutta vaatii tarkkuutta. Virheellinen tasapainotus aiheuttaa tärinää, laakerien kulumista ja epämukavuutta ajossa.",
      "Mr.Carilla käytämme nykyaikaisia asennus- ja tasapainotuskoneita. Käsittelemme R13–R22-kokoisia pyöriä, myös matalaprofiili- ja RunFlat-renkaita."
    ],
    "symptomsTitle": "Milloin rengastöitä tarvitaan?",
    "symptoms": [
      {
        "icon": "mdi:calendar-clock",
        "text": "Kausittainen renkaanvaihto"
      },
      {
        "icon": "mdi:vibrate",
        "text": "Tärinä ajonopeudessa"
      },
      {
        "icon": "mdi:tire",
        "text": "Renkaan puhkeaminen tai viilto"
      },
      {
        "icon": "mdi:car-traction-control",
        "text": "Auto vetää sivulle"
      },
      {
        "icon": "mdi:ruler",
        "text": "Epätasainen kuluminen"
      },
      {
        "icon": "mdi:thermometer-low",
        "text": "Talvirenkaisiin vaihtaminen"
      }
    ],
    "afterSymptomsText": "Ajoissa vaihdetut renkaat lisäävät liikenneturvallisuutta ja säästävät polttoainetta. Älä lykkää kausivaihtoa.",
    "servicesListTitle": "Rengaspalvelumme:",
    "servicesList": [
      "Kesä- ja talvirenkaiden kausivaihto",
      "Pyörien tasapainotus",
      "Rengasrikkojen korjaus (paikkausnaru, sienipaikka tai paikka)",
      "Uusien renkaiden asennus",
      "Venttiilien vaihto",
      "Rengaspaineiden tarkastus"
    ],
    "afterListText": "Ajanvarauksella ilman jonotusta. Hinta alkaen 20 € / pyörä. Kausisäilytys pyydettäessä.",
    "promoBanner": {
      "enabled": false
    },
    "ctaSection": {
      "title": "Ovatko renkaasi valmiina kauteen?",
      "text": "Pyydä sopivaa aikaa. Rengassarjan vaihto kestää 30–40 minuuttia.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+3725646121"
    },
    "form": {
      "title": "Pyydä aikaa rengastöihin",
      "subtitle": ""
    },
    "seo": {
      "title": "Rengastyöt Tallinnassa – Mr.Car | alkaen 20 €",
      "description": "Rengastyöt Tallinnassa: kausivaihdot, tasapainotus ja rengasrikkojen korjaus. R13–R22. Alkaen 20 €. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "slug": "autohuolto",
    "allSlugs": {
      "ru": "tehobsluzhivanie-diagnostika",
      "ee": "hooldus-diagnostika",
      "en": "maintenance-diagnostics",
      "fi": "autohuolto"
    },
    "category": "Huolto",
    "navTitle": "Autohuolto",
    "icon": "mdi:car-cog",
    "templateVariant": "service-deep-dive-v2",
    "heroTitle": "Autohuolto Tallinnassa",
    "heroLead": "Auton määräaikaishuolto Mr.Car Autoremont Tallinn -korjaamossa: öljyn, suodattimien, tulppien ja nesteiden vaihdot sekä muut valmistajan huolto-ohjeiden mukaiset työt.",
    "heroImage": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1400&q=80",
    "heroStats": [
      {
        "value": "50 €",
        "label": "Öljyn ja öljynsuodattimen vaihto: työ"
      },
      {
        "value": "70 €",
        "label": "Öljyn ja tärkeimpien suodattimien vaihto: työ"
      },
      {
        "value": "80 €",
        "label": "Auton kattava kuntotarkastus"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:clipboard-check-outline",
        "label": "Huollon sisältö"
      },
      {
        "href": "#types",
        "icon": "mdi:car-cog",
        "label": "Huoltotyypit"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:stethoscope",
        "label": "Tarkastus"
      },
      {
        "href": "#services",
        "icon": "mdi:wrench",
        "label": "Työt"
      },
      {
        "href": "#process",
        "icon": "mdi:format-list-numbered",
        "label": "Työn eteneminen"
      },
      {
        "href": "#pricing",
        "icon": "mdi:cash",
        "label": "Hinta"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymyksiä"
      }
    ],
    "introTitle": "Mitä autohuolto tarkoittaa?",
    "introText": [
      "Mr.Car Autoremont Tallinn tekee auton määräaikaishuollot Tallinnassa: öljyn, suodattimien, tulppien ja nesteiden vaihdot sekä muut huolto-ohjelman mukaiset työt. Noudatamme valmistajan ohjelmaa, valitsemme nesteet, suodattimet ja osat moottorikohtaisesti sekä sovimme hinnasta ennen työn aloittamista.",
      "Autohuolto tarkoittaa valmistajan huolto-ohjelmassa määriteltyjen, moottorin käyttöikään, turvallisuuteen ja luotettavuuteen vaikuttavien aineiden ja osien säännöllistä vaihtoa. Huolto on muutakin kuin öljynvaihto: se auttaa pitämään auton kunnossa ja tekemään tarvittavat määräaikaistyöt ajoissa.",
      "Monia vikoja voidaan ehkäistä. Likainen suodatin, vanha öljy, kuluneet tulpat tai liian myöhään vaihdetut nesteet voivat ajan myötä johtaa vakaviin vikoihin ja lisäkustannuksiin.",
      "Tallinnan kaupunkiajossa määräaikaishuolto on erityisen tärkeä. Lyhyet matkat, ruuhkat, talviset kylmäkäynnistykset, kosteus ja tiesuola nopeuttavat öljyn, suodattimien ja muiden osien vanhenemista. Käytännössä huoltoa voidaan siksi tarvita huoltokirjan väliä useammin."
    ],
    "brands": [
      "Volkswagen",
      "Audi",
      "BMW",
      "Mercedes-Benz",
      "Toyota",
      "Skoda",
      "Volvo",
      "Ford",
      "Renault",
      "Nissan",
      "Hyundai",
      "Kia"
    ],
    "urgencyBlock": {
      "icon": "mdi:clipboard-text-search-outline",
      "title": "Mitä tietoja huollon hinta-arvioon tarvitaan?",
      "text": "Kerro rekisteritunnus, ajomäärä sekä toiveesi tai havaitsemasi oireet. Ehdotamme sopivaa työn laajuutta ja annamme alustavan hinta-arvion."
    },
    "symptomsTitle": "Milloin auto huolletaan?",
    "symptoms": [
      {
        "icon": "mdi:counter",
        "text": "Kilometri- tai aikaperusteinen huoltoväli täyttyy"
      },
      {
        "icon": "mdi:calendar-alert",
        "text": "Edellisestä huollosta on kauan"
      },
      {
        "icon": "mdi:snowflake",
        "text": "Valmistaudut talveen tai kesään"
      },
      {
        "icon": "mdi:road-variant",
        "text": "Suunnittelet pitkää matkaa"
      },
      {
        "icon": "mdi:car-key",
        "text": "Ostetun auton huoltohistoria on epäselvä"
      },
      {
        "icon": "mdi:engine-outline",
        "text": "Moottori käy epätasaisesti tai huollon merkkivalo palaa"
      }
    ],
    "afterSymptomsText": "Huoltoa ei kannata lykätä, jos hihna vinkuu, auto käynnistyy huonosti, polttoaineenkulutus kasvaa, näkyy öljy- tai jäähdytysnestejälkiä tai ilmenee tärinää, kolinaa tai muita poikkeavia ääniä.",
    "detailedSymptomsTitle": "Mitä auton huoltoon kuuluu?",
    "detailedSymptoms": [
      {
        "tone": "critical",
        "icon": "mdi:oil",
        "title": "Öljyn ja öljynsuodattimen vaihto",
        "desc": "Moottoriöljy suojaa moottoria kulumiselta, kuumuudelta ja epäpuhtauksilta. Valitsemme valmistajan hyväksynnät täyttävän öljyn, vaihdamme öljynsuodattimen, tarkastamme tason käynnistyksen jälkeen ja näkyvät vuodot sekä nollaamme huoltovälin."
      },
      {
        "tone": "critical",
        "icon": "mdi:air-filter",
        "title": "Öljyn ja tärkeimpien suodattimien vaihto",
        "desc": "Säännöllinen huolto, jossa vaihdetaan moottoriöljy sekä öljy-, ilma-, raitisilma- ja polttoainesuodatin silloin, kun rakenne edellyttää sen vaihtoa."
      },
      {
        "icon": "mdi:air-filter",
        "title": "Suodattimien vaihto",
        "desc": "Suodattimet vaikuttavat moottorin toimintaan, polttoaineenkulutukseen, matkustamon ilmanlaatuun ja eri järjestelmien käyttöikään. Huollossa tarkastamme ilman-, raitisilma-, polttoaineen- ja öljynsuodattimen."
      },
      {
        "icon": "mdi:water-percent",
        "title": "Nesteiden tarkastus ja vaihto",
        "desc": "Tarkastamme ja tarvittaessa vaihdamme jäähdytysnesteen, jarrunesteen, ohjaustehostinnesteen sekä manuaali-, automaatti- tai DSG-vaihteiston, alennusvaihteen tai tasauspyörästön öljyn."
      },
      {
        "icon": "mdi:spark-plug",
        "title": "Sytytystulpat ja hehkutulpat",
        "desc": "Vaihdamme bensiinimoottorien sytytystulpat ja dieselmoottorien hehkutulpat. Kuluneet tulpat voivat aiheuttaa huonoa käynnistymistä, epätasaista käyntiä, kasvanutta kulutusta ja moottorin vikakoodeja."
      },
      {
        "icon": "mdi:sync",
        "title": "Jakohihna, jakoketju ja käyttöhihnat",
        "desc": "Huollossa voidaan arvioida jakopään näkyvät osat, edellisestä vaihdosta kulunut aika ja ajomäärä, vuodot, poikkeavat äänet sekä rullien, kiristimien ja apulaitehihnojen kunto."
      },
      {
        "icon": "mdi:car-brake-alert",
        "title": "Auton kattava kuntotarkastus",
        "desc": "Erillinen palvelu auton yleiskunnon arviointiin ennen pitkää matkaa, ostoa tai myyntiä tai äänten, vikakoodien ja muiden oireiden ilmetessä. Tarkastukseen kuuluu tietokonediagnostiikan perustutkimus."
      },
      {
        "icon": "mdi:camera-metering-center",
        "title": "Auton endoskooppitutkimus ja valokuvaraportti",
        "desc": "Endoskoopilla voidaan tarkastella vaikeapääsyisiä kohtia purkamatta koko laitetta. Asiakas saa valokuvaraportin ja suositukset jatkotoimista."
      }
    ],
    "riskStagesTitle": "Miksi määräaikaishuoltoja ei pidä jättää väliin?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Huoltoaineet ja kulutusosat menettävät ominaisuutensa",
        "text": "Vanha öljy, likaiset suodattimet, kuluneet tulpat ja vanhentuneet nesteet lakkaavat vähitellen toimimasta tarkoitetulla tavalla."
      },
      {
        "marker": "2",
        "title": "Seurannaisvikoja syntyy",
        "text": "Huono käynnistyminen, epätasainen käynti, kasvanut kulutus, ylikuumeneminen, raskas ohjaus tai latausongelmat voivat alkaa pienistä tekemättä jääneistä huoltotöistä."
      },
      {
        "marker": "3",
        "title": "Huolto muuttuu korjaukseksi",
        "text": "Jakohihnan, nesteiden tai suodattimien myöhäinen vaihto voi johtaa moottorin, vaihteiston ja muiden suljettujen kokonaisuuksien vakaviin vaurioihin."
      }
    ],
    "engineTypesTitle": "Autohuollon tyypit",
    "engineTypes": [
      {
        "icon": "mdi:oil",
        "title": "Pieni huolto",
        "desc": "Sopii säännölliseen huoltoon huoltovälin täyttyessä. Tavallisesti sisältää moottoriöljyn ja öljynsuodattimen vaihdon sekä huoltovälin nollauksen.",
        "brands": [
          "10–15 tuhatta km",
          "kerran vuodessa",
          "kaupunkiajo"
        ]
      },
      {
        "icon": "mdi:car-cog",
        "title": "Laaja huolto",
        "desc": "Auton laajempi huolto voi sisältää öljyn, öljy-, ilma-, raitisilma- ja polttoainesuodattimen, sytytys- tai hehkutulppien sekä vaihteistoöljyn vaihdon ja huoltovälin nollauksen.",
        "brands": [
          "suodattimet",
          "tulpat",
          "vaihteistoöljy",
          "huoltovälin nollaus"
        ]
      },
      {
        "icon": "mdi:snowflake",
        "title": "Kausihuolto",
        "desc": "Valmistelee auton talveen tai kesään. Ennen talvea tarkastamme akun, jäähdytys- ja jarrunesteen, hehkutulpat, lämmityslaitteen, renkaat ja valot. Ennen kesää tarkastamme ilmastoinnin, nesteet, renkaat, jarrut ja jäähdytysjärjestelmän.",
        "brands": [
          "ennen talvea",
          "ennen kesää",
          "hyvissä ajoin"
        ]
      },
      {
        "icon": "mdi:car-key",
        "title": "Huolto käytetyn auton oston jälkeen",
        "desc": "Jos huoltohistoria on epäselvä, kannattaa aloittaa perushuollosta: tarkastaa tai vaihtaa öljy, suodattimet, tulpat, jarru- ja jäähdytysneste, käyttöhihnat sekä tarkastaa moottorin näkyvät osat.",
        "brands": [
          "oston jälkeen",
          "epäselvä historia",
          "lähtötilanne selväksi"
        ]
      }
    ],
    "diagnosticsTitle": "Kattava kuntotarkastus ja endoskooppitutkimus",
    "diagnosticsText": [
      "Auton kattava kuntotarkastus on erillinen palvelu, joka ei sisälly huollon hintaan. Se sopii kunnon arviointiin ennen pitkää matkaa, ostoa tai myyntiä tai poikkeavien äänien, vikakoodien ja muiden oireiden ilmetessä.",
      "Kattavaan kuntotarkastukseen kuuluu vikakoodien luku ja sähköjärjestelmien perustutkimus testerillä. Tietyn vian syvempi diagnostiikka, endoskooppitutkimus ja osien purkaminen tehdään erikseen sovittaessa.",
      "Valokuvaraportin sisältävä endoskooppitutkimus auttaa tarkastelemaan vaikeapääsyisiä kohtia ilman täydellistä purkamista. Siitä on hyötyä ennen käytetyn auton ostoa, epäiltäessä moottorin sisäistä vauriota, öljynkulutuksen kasvaessa, käynnin ollessa epätasaista tai tavallisen diagnostiikan jäädessä riittämättömäksi."
    ],
    "diagnosticsChecklist": [
      "Jarrut, jousitus ja ohjaus",
      "Renkaiden, valojen ja akun kunto",
      "Mahdolliset nestevuodot",
      "Hihnat ja moottorin näkyvät osat",
      "Välykset, poikkeavat äänet ja kulumisen merkit",
      "Auton sähköjärjestelmät testerillä",
      "Endoskooppitutkimuksen valokuvaraportti ja suositukset",
      "Selvitys heti tarvittavista ja myöhemmäksi suunniteltavista töistä"
    ],
    "servicesListTitle": "Autohuoltopalvelumme:",
    "servicesList": [
      "Öljyn ja öljynsuodattimen vaihto",
      "Öljyn ja tärkeimpien suodattimien vaihto",
      "Ilmansuodattimen vaihto",
      "Raitisilmasuodattimen vaihto",
      "Polttoainesuodattimen vaihto, jos auton rakenne sitä edellyttää",
      "Sytytystulppien vaihto",
      "Hehkutulppien vaihto",
      "Nesteiden tarkastus ja vaihto",
      "Jäähdytysnesteen vaihto",
      "Jarrunesteen vaihto",
      "Manuaali-, automaatti- tai DSG-vaihteiston, alennusvaihteen tai tasauspyörästön öljynvaihto",
      "Jakohihnan, jakopääsarjan, jakoketjun ja käyttöhihnojen kunnon arviointi",
      "Auton kattava kuntotarkastus",
      "Tietokonediagnostiikka erikseen",
      "Auton endoskooppitutkimus ja valokuvaraportti",
      "Huoltovälin nollaus"
    ],
    "afterListText": "Työn laajuus riippuu autosta, moottorista, ajomäärästä ja huoltohistoriasta. Auton vakiohuoltoon kuulumattomista suodattimista, nesteistä, varaosista ja lisätöistä sovitaan erikseen.",
    "serviceCardsTitle": "Tärkeimmät huoltotyöt",
    "serviceCards": [
      {
        "featured": true,
        "icon": "mdi:oil",
        "title": "Öljyn ja öljynsuodattimen vaihto",
        "desc": "Valitsemme moottoriin sopivan öljyn, vaihdamme öljynsuodattimen, tarkastamme tason käynnistyksen jälkeen ja näkyvät vuodot sekä nollaamme huoltovälin.",
        "price": "työ 50 €",
        "time": "noin 1 tunti"
      },
      {
        "featured": true,
        "icon": "mdi:air-filter",
        "title": "Öljyn ja tärkeimpien suodattimien vaihto",
        "desc": "Säännöllinen huolto, jossa vaihdetaan moottoriöljy ja auton vakiohuoltoon kuuluvat tärkeimmät suodattimet.",
        "price": "työ 70 €",
        "time": "noin 1,5 tuntia"
      },
      {
        "icon": "mdi:spark-plug",
        "title": "Sytytys- tai hehkutulppien vaihto",
        "desc": "Vaihdamme bensiinimoottorien sytytystulpat ja dieselmoottorien hehkutulpat. Työ on ajankohtainen huonon käynnistymisen, epätasaisen käynnin ja kasvaneen kulutuksen yhteydessä.",
        "price": "työ alkaen 45 €",
        "time": "osien saavutettavuuden mukaan"
      },
      {
        "icon": "mdi:clipboard-search-outline",
        "title": "Auton kattava kuntotarkastus",
        "desc": "Tarkastamme jarrut, jousituksen, ohjauksen, renkaat, valot, akun, vuodot, moottorin näkyvät osat ja sähköjärjestelmät tietokonediagnostiikan perustutkimuksella.",
        "price": "80 €",
        "time": "ajanvarauksella"
      },
      {
        "icon": "mdi:water-percent",
        "title": "Nesteiden vaihto",
        "desc": "Jarruneste, jäähdytysneste, ohjaustehostinneste ja voimansiirron öljyt menettävät ominaisuuksiaan myös vähäisellä ajolla. Selitämme, mitä kannattaa vaihtaa heti ja mikä voi odottaa.",
        "price": "työ alkaen 45 €",
        "time": "huolto-ohjelman mukaan"
      },
      {
        "icon": "mdi:camera-metering-center",
        "title": "Endoskooppitutkimus ja valokuvaraportti",
        "desc": "Vaikeapääsyisten kohtien visuaalinen tutkimus ilman täydellistä purkamista. Tutkimus näyttää vain kameralla saavutettavat alueet eikä korvaa purkamista tai täydellistä kuntotutkimusta.",
        "price": "alkaen 70 €",
        "time": "sopimuksen mukaan"
      }
    ],
    "processTitle": "Näin autohuolto etenee",
    "processSteps": [
      {
        "num": "01",
        "title": "Varmistamme auton tiedot",
        "text": "Selvitämme ensin rekisteritunnuksen, ajomäärän, asiakkaan toiveet, havaitut oireet ja huoltohistorian."
      },
      {
        "num": "02",
        "title": "Valitsemme materiaalit",
        "text": "Valitsemme sen jälkeen tarvittavat nesteet, suodattimet, tulpat ja osat valmistajan vaatimusten mukaan."
      },
      {
        "num": "03",
        "title": "Sovimme laajuudesta ja hinnasta",
        "text": "Ennen aloittamista selitämme tehtävät työt, niiden hinnan ja erikseen laskutettavat huoltotarvikkeet."
      },
      {
        "num": "04",
        "title": "Teemme huollon",
        "text": "Sopimisen jälkeen vaihdamme öljyn, suodattimet, tulpat, nesteet tai muut osat valitun huoltolaajuuden ja valmistajan menetelmän mukaan."
      },
      {
        "num": "05",
        "title": "Annamme suositukset",
        "text": "Työn jälkeen nollaamme huoltovälin, annamme jatkohuoltosuositukset ja täytämme tarvittaessa huoltokirjan."
      }
    ],
    "pricingTitle": "Mitä autohuolto maksaa Mr.Carilla?",
    "pricingRows": [
      {
        "service": "Öljyn ja öljynsuodattimen vaihto",
        "price": "työ 50 €"
      },
      {
        "service": "Öljyn ja tärkeimpien suodattimien vaihto",
        "price": "työ 70 €"
      },
      {
        "service": "Sytytys- tai hehkutulppien vaihto",
        "price": "työ alkaen 45 €"
      },
      {
        "service": "Jarrunesteen vaihto",
        "price": "työ alkaen 45 €"
      },
      {
        "service": "Jäähdytysnesteen vaihto",
        "price": "työ alkaen 45 €"
      },
      {
        "service": "Tietokonediagnostiikka erikseen",
        "price": "alkaen 50 €"
      },
      {
        "service": "Auton endoskooppitutkimus ja valokuvaraportti",
        "price": "alkaen 70 €"
      },
      {
        "service": "Auton kattava kuntotarkastus ja tietokonediagnostiikan perustutkimus",
        "price": "80 €"
      }
    ],
    "pricingNote": "Hinnat koskevat työtä, ellei toisin mainita. Öljy, suodattimet, tulpat, nesteet, varaosat ja muut huoltotarvikkeet lasketaan erikseen. Huoltotyön hintaan sisältyy huoltovälin nollaus.",
    "promoBanner": {
      "enabled": false
    },
    "trustItems": [
      {
        "icon": "mdi:account-check-outline",
        "title": "Voit tuoda omat varaosat",
        "desc": "Asiakas voi tuoda huoltoa varten omat varaosat tai materiaalit. Suosittelemme sopimaan asiasta korjaamon kanssa ennen työtä."
      },
      {
        "icon": "mdi:file-document-check-outline",
        "title": "Asiakirjat ja suositukset huollon jälkeen",
        "desc": "Asiakas saa tiedot tehdyistä töistä ja suositukset auton jatkohuollosta. Asiakaspalvelu voi tarvittaessa täyttää huoltokirjan."
      },
      {
        "icon": "mdi:recycle",
        "title": "Öljyn ja suodattimien kierrätys",
        "desc": "Käytetty moottoriöljy ja vaihdetut suodattimet toimitetaan asianmukaiseen jätehuoltoon voimassa olevien ympäristövaatimusten mukaisesti."
      },
      {
        "icon": "mdi:map-marker-radius-outline",
        "title": "Selkeä toimintatapa",
        "desc": "Mr.Car Autoremont Tallinn toimii selkeällä periaatteella: ensin sovitaan, sitten tehdään. Valitsemme öljyt, nesteet, suodattimet ja tulpat moottorikohtaisesti."
      }
    ],
    "faqTitle": "Usein kysyttyä autohuollosta",
    "faqItems": [
      {
        "q": "Kuinka usein auto pitää huoltaa?",
        "a": "Auto huolletaan yleensä kerran vuodessa tai 10 000–15 000 km:n välein."
      },
      {
        "q": "Mitä eroa pienellä ja laajalla huollolla on?",
        "a": "Pieneen huoltoon kuuluu tavallisesti öljyn ja öljynsuodattimen vaihto sekä huoltovälin nollaus. Laajaan huoltoon kuuluu öljyn, tärkeimpien suodattimien, tulppien ja muiden huolto-osien vaihto valmistajan ohjeiden mukaan."
      },
      {
        "q": "Saanko huollon hinnan etukäteen?",
        "a": "Kyllä. Alustavaan laskelmaan riittävät yleensä rekisteritunnus, ajomäärä ja huoltoa koskevat toiveesi."
      },
      {
        "q": "Voiko auton huoltaa muualla kuin merkkiliikkeessä?",
        "a": "Kyllä. Olennaista on valmistajan huolto-ohjelman noudattaminen sekä sopivien materiaalien ja osien käyttö."
      },
      {
        "q": "Voinko tuoda omat varaosat?",
        "a": "Kyllä, voit tuoda omat varaosat tai materiaalit. Asiasta kannattaa sopia korjaamon kanssa etukäteen. Huollossa voi kuitenkin ilmetä, ettei osa tai tarvikemateriaali sovi auton malliin, moottoriin tai varusteluun. Jatkotoimista sovitaan silloin erikseen. Omien osien ja materiaalien soveltuvuus kyseiseen autoon ja niiden laatu ovat asiakkaan vastuulla."
      },
      {
        "q": "Sisältyykö huoltovälin nollaus huollon hintaan?",
        "a": "Kyllä, sisältyy."
      },
      {
        "q": "Voidaanko huoltokirja täyttää huollon jälkeen?",
        "a": "Kyllä, asiakaspalvelu voi tarvittaessa täyttää asiakkaan huoltokirjan."
      },
      {
        "q": "Mitä auton kattavaan kuntotarkastukseen kuuluu?",
        "a": "Tarkastamme jarrut, jousituksen, ohjauksen, renkaat, valot, akun, nestevuodot, hihnat, moottorin näkyvät osat, välykset, poikkeavat äänet, kulumisen merkit ja sähköjärjestelmät testerillä. Mukana ovat vikakoodien luku ja sähköjärjestelmien perustutkimus. Tietyn vian syvempi diagnostiikka, endoskooppitutkimus ja osien purkaminen tehdään tarvittaessa erikseen. Tarkastus tehdään purkamatta osakokonaisuuksia, joten moottorin, vaihteiston, alennusvaihteiden ja muiden suljettujen rakenteiden piilevät viat voivat löytyä vain lisätutkimuksessa, purkamisessa tai kuntotutkimuksessa."
      },
      {
        "q": "Korvaako kuntotarkastus lakisääteisen katsastuksen?",
        "a": "Ei. Mr.Carin kuntotarkastus ei korvaa lakisääteistä katsastusta. Se on auton todellisen kunnon arviointiin tarkoitettu korjaamotarkastus ennen matkaa, ostoa, myyntiä tai korjausta."
      },
      {
        "q": "Mitä auton endoskooppitutkimus tarkoittaa?",
        "a": "Se on vaikeapääsyisten kohtien visuaalinen tutkimus erikoiskameralla ilman koko osakokonaisuuden purkamista."
      },
      {
        "q": "Milloin endoskooppitutkimus kannattaa tehdä?",
        "a": "Siitä voi olla hyötyä ennen auton ostoa, öljynkulutuksen kasvaessa, epäiltäessä moottorin sisäisiä vaurioita tai tarvittaessa visuaalista lisätutkimusta."
      },
      {
        "q": "Mitä auton endoskooppitutkimus maksaa?",
        "a": "Auton endoskooppitutkimus valokuvaraportteineen maksaa alkaen 70 €."
      },
      {
        "q": "Mitä nesteitä huollossa vaihdetaan?",
        "a": "Autosta riippuen voidaan tarkastaa jäähdytysneste, jarruneste, ohjaustehostinneste ja voimansiirron öljyt."
      },
      {
        "q": "Milloin sytytys- tai hehkutulpat vaihdetaan?",
        "a": "Tulpat vaihdetaan valmistajan huolto-ohjelman mukaan tai vian oireiden ilmetessä."
      },
      {
        "q": "Mitä teen, jos autoa ei ole huollettu pitkään aikaan?",
        "a": "Suosittelemme aloittamaan perushuollosta ja tarvittavien huolto-ohjelman mukaisten töiden selvittämisestä."
      },
      {
        "q": "Kuinka kauan autohuolto kestää?",
        "a": "Öljyn ja öljynsuodattimen vaihto kestää yleensä noin 1 tunnin. Öljyn ja tärkeimpien suodattimien vaihto kestää yleensä noin 1,5 tuntia."
      },
      {
        "q": "Mitä eroa on jakohihnalla ja käyttöhihnalla?",
        "a": "Jakohihna synkronoi moottorin kampiakselin ja nokka-akselin sekä varmistaa venttiilikoneiston oikean toiminnan. Hihnan katkeaminen voi monissa moottoreissa aiheuttaa vakavan sisäisen vaurion. Käyttöhihna käyttää ulkoisia apulaitteita: laturia, ilmastointikompressoria, ohjaustehostinpumppua, vesipumppua tai muita laitteita auton rakenteen mukaan."
      },
      {
        "q": "Milloin jakohihna vaihdetaan?",
        "a": "Jakohihna vaihdetaan valmistajan huolto-ohjelman mukaan tai aikaisemmin, jos näkyy kulumista, vaurioita tai vuotojälkiä jakopään alueella tai auton huoltohistoria on tuntematon. Usein vaihdetaan koko jakopääsarja: rullat, kiristimet ja joissakin moottoreissa jakopään käyttämä vesipumppu."
      },
      {
        "q": "Milloin jakoketju vaihdetaan?",
        "a": "Jakoketju tutkitaan, jos käynnistyksessä kuuluu metallinen ääni tai moottorista rallatusta, tulee akselien synkronointikoodeja, käynti on epätasaista tai epäillään ketjun venymistä. Myös kiristimet, ohjaimet, laahaimet ja muut ketjumekanismin osat on huomioitava. Vian oireet vaativat erillisen moottoridiagnostiikan."
      }
    ],
    "article": {
      "title": "Lisätietoa huolto-ohjelman töistä",
      "sections": [
        {
          "heading": "Jakohihna, jakopääsarja, jakoketju ja käyttöhihnat",
          "paragraphs": [
            "Jakopää on moottorin tärkeimpiä kokonaisuuksia. Siitä riippuvat kampi- ja nokka-akselien synkronointi, venttiilien oikea toiminta ja moottorin käyttöikä.",
            "Jakohihna synkronoi kampi- ja nokka-akselin. Kulunut, hypännyt tai katkennut hihna voi vaurioittaa moottoria vakavasti. Monissa moottoreissa venttiilit voivat osua mäntiin hihnan katkettua, jolloin tarvitaan kallis moottorikorjaus.",
            "Moottorin ulkopuolinen käyttöhihna käyttää laturia, ilmastointikompressoria, ohjaustehostinpumppua, vesipumppua tai muita apulaitteita. Kulunut tai katkennut hihna voi aiheuttaa akun latauksen loppumisen, ilmastoinnin pysähtymisen, raskaan ohjauksen, moottorin ylikuumenemisen tai muun vian."
          ]
        },
        {
          "heading": "Jakoketju ja käyttöhihnat",
          "paragraphs": [
            "Jakoketju kestää yleensä hihnaa pidempään, mutta kuluu myös. Ketju voi venyä ja kiristin, ohjaimet, laahaimet sekä ketjupyörät kulua. Oireita voivat olla metallinen käynnistysääni, rallatus, akselien synkronointivirheet, epätasainen käynti, tehon puute ja kasvanut kulutus.",
            "Jos on merkkejä jakoketjun venymisestä tai synkronointivirheistä, tavallinen huolto ei riitä. Tarvitaan erillinen moottoridiagnostiikka ja ketjumekanismin kunnon arviointi.",
            "Jakohihnan tai -ketjun lisäksi huollossa voidaan arvioida apulaitehihna. Jos hihnassa, ketjussa, rullissa, kiristimissä tai käyttöhihnoissa näkyy kulumista, kerromme siitä ja suosittelemme jatkotutkimusta tai vaihtoa."
          ]
        },
        {
          "heading": "Kuntotarkastus ei korvaa lakisääteistä katsastusta",
          "paragraphs": [
            "Mr.Carin kattava kuntotarkastus ei korvaa lakisääteistä katsastusta. Se auttaa arvioimaan auton todellisen kunnon ennen matkaa, ostoa, myyntiä tai korjausta.",
            "Kuntotarkastus tehdään purkamatta osakokonaisuuksia. Moottorin, vaihteiston, alennusvaihteiden ja muiden suljettujen rakenteiden piilevät viat voivat löytyä vain lisätutkimuksessa, purkamisessa tai tarkemmassa kuntotutkimuksessa.",
            "Endoskooppitutkimus ei sisälly kattavan kuntotarkastuksen hintaan. Se tehdään erikseen asiakkaan kanssa sovittaessa."
          ]
        },
        {
          "columns": [
            {
              "title": "Mitä tietoja huollon hinta-arvioon tarvitaan?",
              "items": [
                "Auton rekisteritunnus",
                "Ajomäärä",
                "Huoltoa koskevat toiveesi",
                "Havaitut oireet tai viat",
                "Edellisen öljyn ja suodattimien vaihdon ajankohta",
                "Onko sytytys- tai hehkutulppia vaihdettu?"
              ]
            },
            {
              "title": "Mitä voimme tehdä lisäksi?",
              "items": [
                "Tietokonediagnostiikan",
                "Auton kattava kuntotarkastus",
                "Endoskooppitutkimuksen valokuvaraportteineen",
                "Jakohihnan ja jakopääsarjan vaihdon",
                "Jakoketjun diagnostiikan",
                "Jarrujen, alustan, vaihteiston, ilmastoinnin ja Webaston korjauksen"
              ]
            }
          ]
        }
      ]
    },
    "articleSchema": {
      "headline": "Autohuolto Tallinnassa",
      "description": "Määräaikaishuolto Tallinnassa: öljyn, suodattimien, tulppien ja nesteiden vaihdot, kattava kuntotarkastus ja endoskooppitutkimus valokuvaraportteineen."
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/oljynvaihto",
        "icon": "mdi:oil",
        "label": "Liittyvä palvelu",
        "title": "Öljynvaihto Tallinnassa"
      },
      {
        "href": "/fi/palvelut/autodiagnostiikka",
        "icon": "mdi:car-search",
        "label": "Liittyvä palvelu",
        "title": "Auton tietokonediagnostiikka"
      },
      {
        "href": "/fi/palvelut/moottorin-korjaus",
        "icon": "mdi:engine",
        "label": "Liittyvä palvelu",
        "title": "Moottorikorjaukset ja jakopäätyöt"
      },
      {
        "href": "/fi/palvelut/jarruhuolto",
        "icon": "mdi:car-brake-alert",
        "label": "Liittyvä palvelu",
        "title": "Jarrujen korjaus"
      },
      {
        "href": "/fi/palvelut/alustan-korjaus",
        "icon": "mdi:car-cog",
        "label": "Liittyvä palvelu",
        "title": "Alustan korjaus"
      },
      {
        "href": "/fi/palvelut/vaihteiston-korjaus",
        "icon": "mdi:car-shift-pattern",
        "label": "Liittyvä palvelu",
        "title": "Vaihteiston korjaus"
      },
      {
        "href": "/fi/palvelut/ilmastointihuolto",
        "icon": "mdi:air-conditioner",
        "label": "Liittyvä palvelu",
        "title": "Ilmastointihuolto"
      },
      {
        "href": "/fi/palvelut/webasto-korjaus",
        "icon": "mdi:fire",
        "label": "Liittyvä palvelu",
        "title": "Webaston korjaus"
      }
    ],
    "ctaSection": {
      "title": "Pyydä autohuoltoaikaa Tallinnassa",
      "text": "Lähetä huoltopyyntö Mr.Car Autoremont Tallinn -korjaamolle. Kerro rekisteritunnus, ajomäärä ja toiveesi. Ehdotamme sopivaa huollon laajuutta ja annamme alustavan hinta-arvion.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä autohuoltoaikaa",
      "subtitle": ""
    },
    "jsonLdServiceDescription": "Autohuolto Tallinnassa: öljyn, suodattimien, tulppien ja nesteiden vaihdot, kattava kuntotarkastus sekä endoskooppitutkimus valokuvaraportteineen.",
    "seo": {
      "title": "Autohuolto Tallinnassa | Huoltotyö alkaen 50 € – Mr.Car",
      "description": "Autohuolto Tallinnassa: öljyn, suodattimien, tulppien ja nesteiden vaihdot, kattava kuntotarkastus sekä endoskooppitutkimus valokuvaraportteineen."
    },
    "standalone": false
  },
  {
    "slug": "autodiagnostiikka",
    "allSlugs": {
      "ru": "diagnostika",
      "ee": "diagnostika",
      "en": "diagnostics",
      "fi": "autodiagnostiikka"
    },
    "category": "Huolto",
    "navTitle": "Diagnostiikka",
    "icon": "mdi:car-search",
    "standalone": true,
    "heroTitle": "Autodiagnostiikka Tallinnassa",
    "heroLead": "Autodiagnostiikka Tallinnassa: Check Engine, moottori, autosähkö, ZF/DSG ja Webasto. Vikakoodien luku ja poisto 25 €, diagnostiikka alkaen 50 €.",
    "listingDescription": "Autodiagnostiikka Tallinnassa: Check Engine, moottori, autosähkö, ZF/DSG ja Webasto. Vikakoodien luku ja poisto 25 €, diagnostiikka alkaen 50 €.",
    "symptoms": [
      {
        "icon": "mdi:engine-outline",
        "text": "Check Engine"
      },
      {
        "icon": "mdi:alert-circle-outline",
        "text": "Sähköjärjestelmien vikailmoitukset"
      }
    ],
    "servicesList": [
      "Vikakoodien luku ja poisto",
      "Tietokonediagnostiikka",
      "Moottorin endoskooppitutkimus"
    ],
    "heroImage": "/pics/electrical-repair-hero.webp",
    "seo": {
      "title": "Autodiagnostiikka Tallinnassa | Tietokonediagnostiikka – Mr.Car",
      "description": "Autodiagnostiikka Tallinnassa: Check Engine, moottori, autosähkö, ZF/DSG ja Webasto. Vikakoodien luku ja poisto 25 €, diagnostiikka alkaen 50 €."
    }
  },
  {
    "key": "oil_change",
    "slug": "oljynvaihto",
    "menuParentSlug": "autohuolto",
    "allSlugs": {
      "ru": "zamena-masla",
      "ee": "olivahetus",
      "en": "oil-change",
      "fi": "oljynvaihto"
    },
    "category": "Huolto",
    "navTitle": "Öljyn ja suodattimien vaihto",
    "icon": "mdi:oil",
    "templateVariant": "service-deep-dive-v2",
    "heroTitle": "Öljyn ja suodattimien vaihto Tallinnassa",
    "heroLead": "Moottoriöljyn ja suodattimien vaihto Tallinnassa valmistajan vaatimukset täyttävillä materiaaleilla. Vaihdamme öljy-, ilma-, raitisilma- ja polttoainesuodattimet auton huolto-ohjelman mukaan. Työn jälkeen tarkastamme öljymäärän ja vuodot, nollaamme huoltovälin ja kiinnitämme huoltotarran, jossa ovat seuraavan vaihdon ajankohta ja kilometrimäärä.",
    "heroImage": "/pics/oil-change-hero.webp",
    "heroStats": [
      {
        "value": "50 €",
        "label": "Öljyn ja öljynsuodattimen vaihto. Työaika noin 1 tunti."
      },
      {
        "value": "70 €",
        "label": "Öljyn ja kaikkien suodattimien vaihto. Työaika noin 1,5 tuntia."
      },
      {
        "value": "Osavalinta VIN-tunnuksella",
        "label": "Valmistajan vaatimusten mukainen öljy ja suodattimet"
      }
    ],
    "localNav": [
      {
        "href": "#symptoms",
        "icon": "mdi:calendar-alert",
        "label": "Milloin vaihdetaan?"
      },
      {
        "href": "#types",
        "icon": "mdi:air-filter",
        "label": "Mitkä suodattimet?"
      },
      {
        "href": "#diagnostika",
        "icon": "mdi:oil-temperature",
        "label": "Öljyn valinta"
      },
      {
        "href": "#services",
        "icon": "mdi:format-list-checks",
        "label": "Palveluvaihtoehdot"
      },
      {
        "href": "#process",
        "icon": "mdi:timeline-check-outline",
        "label": "Työn eteneminen"
      },
      {
        "href": "#pricing",
        "icon": "mdi:cash-multiple",
        "label": "Hinnat"
      },
      {
        "href": "#faq",
        "icon": "mdi:frequently-asked-questions",
        "label": "Kysymykset"
      }
    ],
    "introTitle": "Oikea öljynvaihto alkaa öljyn valinnasta",
    "introText": [
      "Moottoriöljy voitelee osat, vähentää kitkaa, siirtää lämpöä ja suojaa sisäisiä osia ennenaikaiselta kulumiselta. Sen ominaisuudet heikkenevät vähitellen, joten vaihto tehdään auton valmistajan huolto-ohjelman ja vaatimusten mukaisesti.",
      "Vaihtoväli riippuu automallista, moottorityypistä, ajomäärästä ja käyttöolosuhteista. Lyhyet matkat, kaupunkiajo, kylmäkäynnistykset ja kova kuormitus voivat lyhentää öljyn käyttöikää.",
      "Mr.Carilla valitsemme öljyn autokohtaisesti valmistajan hyväksyntöjen ja teknisten vaatimusten, moottorityypin, pakokaasunpuhdistusjärjestelmien ja tarvittavan öljymäärän perusteella. Tarvittaessa käytämme auton VIN-tunnusta.",
      "Huollossa vaihdamme öljyn ja suodattimet, tarkastamme öljymäärän ja vuodot, nollaamme huoltovälin ja kiinnitämme huoltotarran seuraavan vaihdon ajankohdasta ja ajomäärästä. Näin tuemme moottorin luotettavaa toimintaa ja valmistajan vaatimusten noudattamista."
    ],
    "brands": [
      "Audi",
      "BMW",
      "Ford",
      "Honda",
      "Hyundai",
      "Kia",
      "Mercedes-Benz",
      "Škoda",
      "Toyota",
      "Volkswagen",
      "Volvo"
    ],
    "urgencyBlock": {
      "icon": "mdi:oil-level",
      "title": "Punainen öljynpainevalo syttyi? Sammuta moottori heti",
      "paragraphs": [
        "Punainen öljynpainevalo ei ole huoltomuistutus. Pysäytä auto turvallisesti, sammuta moottori ja tarkasta öljymäärä valmistajan ohjeiden mukaan.",
        "Jos öljymäärä on normaali, valo jää palamaan tai kuuluu poikkeavia ääniä, älä jatka ajamista. Liian alhainen öljynpaine voi vaurioittaa moottoria vakavasti. Tällöin tarvitaan vianetsintää, ei määräaikaista öljynvaihtoa."
      ],
      "link": {
        "href": "/fi/palvelut/moottorin-korjaus",
        "label": "Lisätietoa moottoridiagnostiikasta ja korjauksesta →"
      }
    },
    "detailedSymptomsTitle": "Milloin on öljynvaihdon tai tarkastuksen aika?",
    "detailedSymptoms": [
      {
        "icon": "mdi:counter",
        "title": "Aika- tai kilometriraja täyttyy",
        "desc": "Noudata valmistajan huolto-ohjelmaa ja auton huoltoväliä. Säännöllinen öljynvaihto ylläpitää luotettavaa toimintaa ja vähentää moottorin kulumista.",
        "tone": "warning"
      },
      {
        "icon": "mdi:calendar-clock",
        "title": "Vähän ajoa, mutta aikaraja täyttyy",
        "desc": "Moottoriöljy vanhenee myös vähäisellä ajolla. Siihen vaikuttavat aika, kylmäkäynnistykset, kosteus ja käyttöolosuhteet."
      },
      {
        "icon": "mdi:city-variant-outline",
        "title": "Lyhyet kaupunkimatkat",
        "desc": "Toistuvat lyhyet matkat, ruuhka-ajo ja moottorin riittämätön lämpeneminen ovat raskaita käyttöolosuhteita, jotka voivat lyhentää suositeltua öljynvaihtoväliä."
      },
      {
        "icon": "mdi:history",
        "title": "Huoltohistoria on tuntematon",
        "desc": "Käytetyn auton oston jälkeen suosittelemme öljyn ja suodattimien vaihtoa sekä moottorin kunnon, öljymäärän ja vuotojen tarkastusta."
      },
      {
        "icon": "mdi:oil-level",
        "title": "Öljymäärä vähenee",
        "desc": "Toistuva öljymäärän lasku vaatii tutkimusta. Lisääminen palauttaa määrän, mutta ei korjaa kulutuksen tai vuodon syytä. Tarvittaessa teemme diagnostiikan ja selvitämme vian syyn."
      },
      {
        "icon": "mdi:alert-outline",
        "title": "Palaneen haju, öljyvuoto tai poikkeava ääni",
        "desc": "Palaneen haju, öljyvuoto tai poikkeava ääni voi kertoa moottorin tai voitelujärjestelmän viasta. Silloin suositellaan diagnostiikkaa, ei vain öljynvaihtoa.",
        "link": {
          "href": "/fi/palvelut/moottorin-korjaus",
          "label": "Lisätietoa moottorin diagnostiikasta ja korjauksesta →"
        }
      }
    ],
    "riskStagesTitle": "Mitä tapahtuu, jos huoltoa lykkää?",
    "riskStages": [
      {
        "marker": "1",
        "title": "Öljyn ominaisuudet heikkenevät vähitellen",
        "text": "Kuumuus, palamistuotteet, kosteus ja hapettuminen heikentävät suojaavia ominaisuuksia ja kuluttavat lisäainepaketin loppuun."
      },
      {
        "marker": "2",
        "title": "Öljynsuodatin likaantuu",
        "text": "Öljynsuodatin kerää kulumistuotteita ja epäpuhtauksia, mutta sen kapasiteetti on rajallinen. Siksi uusi suodatin suositellaan asentamaan jokaisessa öljynvaihdossa."
      },
      {
        "marker": "3",
        "title": "Moottorin suojaus heikkenee",
        "text": "Öljyn ominaisuuksien heiketessä voitelu ja lämmönsiirto vähenevät. Kerrostumien, nopeutuneen kulumisen ja ylikuumenemisen riski kasvaa."
      },
      {
        "marker": "4",
        "title": "Kalliin korjauksen riski kasvaa",
        "text": "Pitkä käyttö loppuun kuluneella öljyllä kuormittaa turboahdinta, jakoketjumekanismia, liukulaakereita ja muita moottorin osia. Ajoissa tehty öljynvaihto pienentää kalliin korjauksen riskiä."
      }
    ],
    "engineTypesTitle": "Mitä suodattimia huollossa vaihdetaan?",
    "engineTypes": [
      {
        "icon": "mdi:filter-cog-outline",
        "title": "Öljynsuodatin",
        "desc": "Poistaa öljystä epäpuhtauksia ja auttaa ehkäisemään ennenaikaista moottorikulumista. Vaihdetaan jokaisen öljynvaihdon yhteydessä. Tarvittaessa vaihdetaan myös tyhjennystulpan aluslevy tai tiiviste.",
        "brands": [
          "Vaihto jokaisen öljynvaihdon yhteydessä"
        ]
      },
      {
        "icon": "mdi:air-filter",
        "title": "Moottorin ilmansuodatin",
        "desc": "Puhdistaa moottoriin menevän ilman. Likainen suodatin voi heikentää tehokkuutta, lisätä kulutusta ja nopeuttaa joidenkin osien kulumista. Vaihtoväli riippuu valmistajan suosituksista ja käyttöoloista.",
        "brands": [
          "Vaihto huolto-ohjelman tai kunnon mukaan"
        ]
      },
      {
        "icon": "mdi:car-seat-heater",
        "title": "Raitisilmasuodatin",
        "desc": "Puhdistaa matkustamoon tulevaa ilmaa pölystä, siitepölystä ja muista epäpuhtauksista. Ajoissa tehty vaihto ylläpitää ilmanvaihtoa ja vähentää lasien huurtumisen todennäköisyyttä.",
        "brands": [
          "Tavallinen tai aktiivihiilisuodatin"
        ]
      },
      {
        "icon": "mdi:gas-station-outline",
        "title": "Polttoainesuodatin",
        "desc": "Suojaa polttoainejärjestelmää epäpuhtauksilta. Vaihtoväli ja -menetelmä riippuvat auton rakenteesta: joissakin malleissa suodatin on osa polttoainemoduulia eikä sitä vaihdeta erikseen.",
        "brands": [
          "Vaihto valmistajan huolto-ohjelman mukaan"
        ]
      },
      {
        "icon": "mdi:blur",
        "title": "DPF-hiukkassuodatin",
        "desc": "Hiukkassuodatin ei ole määräaikaishuollon kulutusosa eikä sitä vaihdeta moottoriöljyn kanssa. Dieselautossa on tärkeää käyttää DPF-järjestelmään yhteensopivilla hyväksynnöillä varustettua öljyä.",
        "brands": [
          "DPF-järjestelmän hyväksynnät täyttävä öljy"
        ]
      },
      {
        "icon": "mdi:car-shift-pattern",
        "title": "Automaattivaihteiston suodatin",
        "desc": "Automaatti- tai CVT-vaihteiston suodatin vaihdetaan vain voimansiirron huollossa vaihteistoöljyn kanssa. Se ei sisälly moottoriöljyn vaihtoon.",
        "link": {
          "href": "/fi/palvelut/vaihteiston-korjaus",
          "label": "Lisätietoa automaattivaihteistojen huollosta →"
        }
      }
    ],
    "diagnosticsTitle": "Miten valitsemme moottoriöljyn ja huoltotarvikkeet?",
    "diagnosticsText": [
      "Sama viskositeetti ei tarkoita, että öljy sopii kaikkiin moottoreihin. Huomioimme valmistajan hyväksynnät, moottorin rakenteen, käyttöolosuhteet ja auton valmistajan vaatimukset.",
      {
        "before": "Käytämme tunnettujen valmistajien öljyjä, jotka täyttävät auton valmistajan vaatimukset. Autosta riippuen käytössä ovat esimerkiksi",
        "strong": "Motul, Total, Mobil, Castrol, Shell, Liqui Moly, Valvoline",
        "after": "ja muut tarvittavat luokitukset ja valmistajan hyväksynnät täyttävät merkit."
      },
      "Sopivien huoltotarvikkeiden valmisteluun ja hinta-arvioon riittää rekisteri- tai VIN-tunnus. Tarvittaessa kysymme myös mallin, vuosimallin, moottorin ja tiedot edellisestä huollosta."
    ],
    "diagnosticsChecklistTitle": "Valinnassa huomioimme:",
    "diagnosticsChecklist": [
      "Valmistajan hyväksynnät ja ACEA/API-luokitukset",
      "Moottoriversion SAE-viskositeettiluokan",
      "Moottorityypin, öljymäärän ja huoltotarvikkeet",
      "Yhteensopivuuden turboahtimen, DPF/GPF:n ja muiden pakokaasunpuhdistusjärjestelmien kanssa",
      "Sopivan öljynsuodattimen, tiivisterenkaan tai tyhjennystulpan aluslevyn",
      "Ilma-, raitisilma- ja polttoainesuodattimien vaihtovälit",
      "Asiakkaan materiaalien yhteensopivuuden"
    ],
    "serviceCardsTitle": "Huoltovaihtoehdot",
    "serviceCards": [
      {
        "icon": "mdi:oil",
        "title": "Öljyn ja öljynsuodattimen vaihto",
        "desc": "Vaihdamme moottoriöljyn, öljynsuodattimen ja tarvittaessa tyhjennystulpan tiivisteen. Tarkastamme öljymäärän ja vuodot, nollaamme huoltovälin ja kiinnitämme huoltotarran, jossa ovat seuraavan vaihdon ajankohta ja ajomäärä.",
        "price": "50 €",
        "time": "Enintään 1 tunti"
      },
      {
        "icon": "mdi:filter-multiple-outline",
        "title": "Öljyn ja kaikkien suodattimien vaihto",
        "desc": "Laaja huolto, jossa vaihdetaan moottoriöljy sekä öljy-, ilma-, raitisilma- ja polttoainesuodattimet valmistajan ohjelman mukaan. Huollon jälkeen tarkastamme öljymäärän ja vuodot, nollaamme huoltovälin ja kiinnitämme huoltotarran.",
        "price": "70 €",
        "time": "Enintään 1,5 tuntia"
      },
      {
        "icon": "mdi:car-search-outline",
        "title": "Ensihuolto auton oston jälkeen",
        "desc": "Jos huoltohistoria on tuntematon, suosittelemme perushuoltoa. Tarkastamme auton teknisen kunnon, määritämme tarvittavat työt ja annamme suositukset vaihtamatta ehjiä osia.",
        "price": "Hinta määräytyy diagnostiikan jälkeen"
      },
      {
        "icon": "mdi:package-variant-closed-check",
        "title": "Huolto asiakkaan materiaaleilla",
        "desc": [
          "Voit tuoda oman moottoriöljyn ja suodattimet. Ennen työtä tarkastamme valmistajan hyväksynnät, materiaalien yhteensopivuuden ja käyttömahdollisuuden.",
          {
            "before": "Asiakkaan materiaaleja käytettäessä työn hintaan lisätään",
            "strong": "5 € jokaiselta työtunnilta",
            "after": "."
          }
        ],
        "price": "Yhteensopivuus tarkastetaan ennen työn aloittamista"
      }
    ],
    "processTitle": "Öljyn ja suodattimien vaihdon vaiheet",
    "processSteps": [
      {
        "num": "01",
        "title": "Auton vastaanotto",
        "text": "Tarkastamme auton tiedot, huoltohistorian, huoltovälin ja valmistajan suositukset. Tarvittaessa varmistamme VIN-tunnuksen ja varustelun tarkkaa osavalintaa varten."
      },
      {
        "num": "02",
        "title": "Öljyn ja suodattimien valinta",
        "text": "Valitsemme moottoriöljyn, suodattimet ja tarvikkeet valmistajan hyväksyntöjen, moottorin rakenteen ja teknisten vaatimusten mukaisesti."
      },
      {
        "num": "03",
        "title": "Huollosta sopiminen",
        "text": "Sovimme hinnasta, työn laajuudesta ja tarvittavista materiaaleista etukäteen. Lisätyöt tehdään vain auton omistajan hyväksynnällä."
      },
      {
        "num": "04",
        "title": "Öljyn ja suodattimien vaihto",
        "text": "Vaihdamme moottoriöljyn, öljynsuodattimen ja tarvittaessa tyhjennystulpan tiivisteen. Laajemmassa huollossa vaihdamme myös ilma-, raitisilma- ja polttoainesuodattimet."
      },
      {
        "num": "05",
        "title": "Tarkastus huollon jälkeen",
        "text": "Tarkastamme öljymäärän, vuodot ja moottorin asianmukaisen toiminnan. Tarvittaessa korjaamme öljymäärän oikeaksi."
      },
      {
        "num": "06",
        "title": "Huollon viimeistely",
        "text": "Nollaamme huoltovälin, kiinnitämme tarran seuraavan öljynvaihdon ajankohdasta ja ajomäärästä sekä luovutamme auton jatkohuoltosuosituksineen."
      }
    ],
    "pricingTitle": "Työn hinta",
    "pricingLead": {
      "text": "Etkö tiedä sopivaa huoltovaihtoehtoa? Lähetä rekisteri- tai VIN-tunnus, niin valitsemme tarvittavat materiaalit ja laskemme hinnan etukäteen.",
      "strong": true
    },
    "pricingRows": [
      {
        "service": "Moottoriöljyn ja öljynsuodattimen vaihto",
        "price": "50 €"
      },
      {
        "service": "Moottoriöljyn sekä öljy-, ilma-, raitisilma- ja polttoainesuodattimien vaihto",
        "price": "70 €"
      },
      {
        "service": "Asiakkaan materiaalit yhteensopivuuden tarkastuksen jälkeen",
        "price": "+5 €/tunti"
      }
    ],
    "pricingNote": [
      {
        "text": "Hinta koskee vain työtä. Moottoriöljy, suodattimet ja muut tarvikkeet veloitetaan erikseen. Materiaalit valitaan autokohtaisesti valmistajan vaatimusten ja hyväksyntöjen mukaisesti.",
        "strong": true
      },
      {
        "text": "Jos huollossa havaitaan uusia vikoja tai tarvitaan lisätöitä, sovimme niistä kanssasi aina ennen korjausta.",
        "strong": true
      }
    ],
    "trustItems": [
      {
        "icon": "mdi:book-check-outline",
        "title": "Valmistajan hyväksyntöjen mukainen valinta",
        "desc": "Öljy, suodattimet ja tarvikkeet valitaan valmistajan hyväksyntöjen ja teknisten vaatimusten, ei pelkän viskositeetin perusteella."
      },
      {
        "icon": "mdi:receipt-text-check-outline",
        "title": "Hinnasta sopiminen",
        "desc": "Sovimme työn ja materiaalien hinnasta sekä tehtävistä toimenpiteistä ennen huoltoa. Lisätyöt tehdään vain hyväksynnälläsi."
      },
      {
        "icon": "mdi:check-decagram-outline",
        "title": "Lopputarkastus",
        "desc": "Öljynvaihdon jälkeen tarkastamme öljymäärän, vuodot ja voitelujärjestelmän tiiviyden työn asianmukaisuuden varmistamiseksi."
      },
      {
        "icon": "mdi:car-clock",
        "title": "Huoltoväli",
        "desc": "Nollaamme huoltovälin ja kiinnitämme tarran, jossa on seuraavan öljynvaihdon ajankohta ja kilometrimäärä."
      },
      {
        "icon": "mdi:package-variant-closed-check",
        "title": "Asiakkaan materiaalit",
        "desc": "Ennen asiakkaan öljyn, suodattimien tai muiden materiaalien käyttöä tarkastamme hyväksynnät, yhteensopivuuden ja soveltuvuuden kyseiseen autoon."
      },
      {
        "icon": "mdi:recycle-variant",
        "title": "Ympäristön huomioiva jätehuolto",
        "desc": "Käytetty moottoriöljy ja suodattimet toimitetaan asianmukaiseen kierrätykseen voimassa olevien ympäristövaatimusten mukaisesti."
      }
    ],
    "faqTitle": "Usein kysyttyä öljyn ja suodattimien vaihdosta",
    "faqItems": [
      {
        "q": "Kuinka usein moottoriöljy vaihdetaan?",
        "a": "Öljy vaihdetaan valmistajan ohjelman mukaan ajomäärän tai ajan perusteella sen mukaan, kumpi täyttyy ensin. Lyhyet matkat, kylmäkäynnistykset, ruuhkat ja kova kuormitus voivat lyhentää vaihtoväliä."
      },
      {
        "q": "Pitääkö öljy vaihtaa, jos vuodessa on ajettu vähän?",
        "a": "Kyllä. Jos aikaperusteinen huoltoväli täyttyy, vaihtoa ei kannata lykätä. Öljy vanhenee vähäiselläkin ajolla, ja lyhyillä matkoilla siihen voi kertyä kosteutta ja polttoainetta."
      },
      {
        "q": "Pitääkö öljynsuodatin vaihtaa öljyn kanssa?",
        "a": "Kyllä. Suodatin kerää kulumistuotteita ja epäpuhtauksia, joten se suositellaan vaihtamaan jokaisessa öljynvaihdossa. Uusi suodatin auttaa tuoretta öljyä toimimaan tehokkaasti ja pitämään voitelujärjestelmän puhtaana."
      },
      {
        "q": "Mitä 50 €:n työn hintaan kuuluu?",
        "a": [
          "Moottoriöljyn, öljynsuodattimen ja tarvittaessa tyhjennystulpan tiivisteen vaihto sekä öljymäärän ja vuotojen tarkastus. Arvioitu huoltoaika enintään 1 tunti.",
          {
            "strong": "Varaosat veloitetaan erikseen, työn tarveaineet sisältyvät työn hintaan."
          }
        ]
      },
      {
        "q": "Mitä 70 €:n työn hintaan kuuluu?",
        "a": [
          "Moottoriöljyn sekä öljy-, ilma-, raitisilma- ja polttoainesuodattimien vaihto. Arvioitu huoltoaika enintään 1,5 tuntia.",
          {
            "strong": "Varaosat veloitetaan erikseen, työn tarveaineet sisältyvät työn hintaan."
          }
        ]
      },
      {
        "q": "Sisältyvätkö öljy ja suodattimet hintaan?",
        "a": [
          "Eivät.",
          {
            "strong": "50 € ja 70 € ovat työn hintoja."
          },
          "Moottoriöljy ja suodattimet veloitetaan erikseen ja valitaan autokohtaisesti valmistajan vaatimusten mukaan.",
          {
            "strong": "Tarvittavat työn tarveaineet sisältyvät työn hintaan."
          }
        ]
      },
      {
        "q": "Voinko tuoda oman öljyn ja suodattimet?",
        "a": [
          "Kyllä. Ennen huoltoa tarkastamme öljyn ja suodattimien hyväksynnät ja käyttömahdollisuuden. Asiakkaan materiaaleja käytettäessä työn hintaan lisätään",
          {
            "strong": "5 € jokaiselta työtunnilta"
          },
          "."
        ]
      },
      {
        "q": "Mistä tiedän, mikä öljy sopii autooni?",
        "a": "Tärkein tieto on kyseisen moottorin valmistajahyväksyntä. Huomioimme myös SAE-viskositeetin, ACEA/API-luokitukset, käyttöolosuhteet, DPF/GPF-järjestelmät ja auton muut ominaisuudet. Tarkkaan valintaan riittää rekisteri- tai VIN-tunnus."
      },
      {
        "q": "Tarkoittaako tumma öljy välitöntä vaihtotarvetta?",
        "a": "Ei välttämättä. Öljy voi tummua nopeasti kerätessään palamistuotteita, etenkin dieselissä. Vaihtotarve ratkaistaan valmistajan ohjelman, ajomäärän, käyttöajan ja öljyn kunnon, ei pelkän värin perusteella."
      },
      {
        "q": "Voinko ajaa, jos punainen öljyvalo syttyy?",
        "a": "Et. Punainen valo tarkoittaa yleensä liian alhaista öljynpainetta. Pysäytä turvallisesti, sammuta moottori ja tarkasta öljymäärä. Jos valo ei sammu tarkastuksen jälkeen, ajamista ei saa jatkaa. Suosittelemme hinausta ja diagnostiikkaa."
      },
      {
        "q": "Onko turbo- tai dieselmoottorilla erityisiä öljyvaatimuksia?",
        "a": "Kyllä. Niissä pitää käyttää valmistajan hyväksynnät täyttävää öljyä. DPF-autossa oikeat ominaisuudet ovat erityisen tärkeitä pakokaasunpuhdistusjärjestelmän asianmukaiselle toiminnalle."
      },
      {
        "q": "Pitääkö moottori huuhdella jokaisessa öljynvaihdossa?",
        "a": "Ei. Huuhtelu ei ole jokaisen öljynvaihdon pakollinen osa. Ratkaisu riippuu huoltohistoriasta, moottorin kunnosta ja valmistajan suosituksista. Tarpeeton huuhtelu voi olla epäedullista."
      },
      {
        "q": "Mitä tehdä, jos huoltohistoria on tuntematon?",
        "a": "Suosittelemme perushuoltoa: auton kunnon tarkastusta sekä moottoriöljyn ja suodattimien vaihtoa. Seuraava huoltoväli lasketaan tehdystä huollosta."
      },
      {
        "q": "Kuinka kauan huolto kestää?",
        "a": [
          {
            "strong": "Öljyn ja öljynsuodattimen vaihto kestää arviolta enintään 1 tunnin. Öljyn ja kaikkien suodattimien vaihto kestää enintään noin 1,5 tuntia."
          },
          "Todellinen aika riippuu auton rakenteesta, pohjasuojasta ja sovittujen töiden laajuudesta."
        ]
      }
    ],
    "article": {
      "title": "Miksi öljy ja suodattimet pitää vaihtaa ajoissa?",
      "centerColumns": true,
      "sections": [
        {
          "heading": "Miksi öljyn ominaisuudet heikkenevät?",
          "paragraphs": [
            "Öljy altistuu kuumuudelle, palamistuotteille, kosteudelle ja kulumishiukkasille. Sen suojaavat ominaisuudet heikkenevät ajan myötä. Vaihtoväli määräytyy siksi ajomäärän lisäksi ajan ja käyttöolosuhteiden perusteella.",
            "Öljynvaihto ei korjaa moottorin mekaanisia vikoja. Jos öljymäärä vähenee nopeasti, kuuluu ääniä tai ilmenee savua tai palaneen hajua, vian syy on selvitettävä ensin."
          ]
        },
        {
          "heading": "Mitkä ovat raskaita käyttöolosuhteita?",
          "columns": [
            {
              "title": "Kaupunkiajo",
              "items": [
                "Lyhyet matkat, joilla moottori ei lämpene täysin",
                "Ruuhka-ajo ja pitkä tyhjäkäynti",
                "Toistuvat kylmäkäynnistykset"
              ]
            },
            {
              "title": "Suuri kuormitus",
              "items": [
                "Perävaunun veto ja raskaiden kuormien kuljetus",
                "Ajaminen pölyisillä teillä",
                "Käyttö korkeassa ulkolämpötilassa"
              ]
            },
            {
              "title": "Vuodenaikojen vaikutukset",
              "items": [
                "Kylmyys ja nopeat säävaihtelut",
                "Vähäinen käyttö ja pitkät seisonta-ajat",
                "Paljon käyttötunteja suhteessa ajomäärään"
              ]
            },
            {
              "title": "Intensiivinen käyttö",
              "items": [
                "Taksi- tai jakelukäyttö",
                "Pitkäkestoinen moottorin käyttö ilman pitkiä taukoja",
                "Säännöllinen ajo suurella nopeudella"
              ]
            }
          ]
        },
        {
          "heading": "Miksi valmistajan hyväksynnät ovat tärkeitä?",
          "paragraphs": [
            "SAE-viskositeetti on vain yksi öljyn ominaisuus. Valinnassa huomioidaan myös valmistajan hyväksynnät ja vaatimukset sekä moottorin ominaisuudet. Saman viskositeetin öljyillä voi olla erilaiset ominaisuudet ja käyttökohteet.",
            "Hätätilanteessa lisäykseen suositellaan yhteensopivaa öljyä. Määräaikaishuollossa on parasta käyttää täysin valmistajan vaatimukset täyttävää öljyä."
          ]
        },
        {
          "heading": "Mitkä suodattimet vaihdetaan öljyn kanssa?",
          "paragraphs": [
            "Öljynsuodatin vaihdetaan jokaisen öljynvaihdon yhteydessä. Ilma-, raitisilma- ja polttoainesuodattimilla on omat vaihtovälinsä, joita noudatetaan valmistajan huolto-ohjelman mukaisesti.",
            "DPF-hiukkassuodatin ei ole määräaikaishuollon kulutusosa. DPF-autossa on käytettävä valmistajan hyväksynnät ja pakokaasunpuhdistusjärjestelmän vaatimukset täyttävää öljyä."
          ]
        }
      ]
    },
    "articleSchema": {
      "headline": "Öljyn ja suodattimien vaihto Tallinnassa: vaihtovälit, materiaalivalinta ja huollon kulku",
      "description": "Milloin öljy vaihdetaan, miten oikea hyväksyntä valitaan, mitkä suodattimet uusitaan ja mitä Mr.Carin huoltoon kuuluu."
    },
    "crossLinks": [
      {
        "href": "/fi/palvelut/autohuolto",
        "icon": "mdi:car-cog",
        "label": "Määräaikaishuolto",
        "title": "Autohuolto ja diagnostiikka"
      },
      {
        "href": "/fi/palvelut/moottorin-korjaus",
        "icon": "mdi:engine-outline",
        "label": "Jos öljyä kuluu tai moottori pitää ääntä",
        "title": "Moottorin diagnostiikka ja korjaus"
      },
      {
        "href": "/fi/palvelut/autodiagnostiikka",
        "icon": "mdi:car-connected",
        "label": "Jos varoitusvalo palaa",
        "title": "Auton tietokonediagnostiikka"
      }
    ],
    "ctaSection": {
      "title": "Valitsemme öljyn ja suodattimet ennen saapumistasi",
      "text": "Kerro rekisteri- tai VIN-tunnus, malli ja moottori. Tarkastamme vaatimukset, laskemme työn ja materiaalien hinnan sekä ehdotamme aikaa.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+37256461210"
    },
    "form": {
      "title": "Pyydä öljyn ja suodattimien vaihtoaikaa",
      "subtitle": "Lisää rekisteritunnus ja ajomäärä, jotta voimme valita materiaalit tarkemmin."
    },
    "jsonLdServiceDescription": "Moottoriöljyn sekä öljy-, ilma-, raitisilma- ja polttoainesuodattimien vaihto Tallinnassa valmistajan hyväksynnän perusteella.",
    "seo": {
      "title": "Öljyn ja suodattimien vaihto Tallinnassa – Mr.Car",
      "description": "Öljynvaihto Tallinnassa VIN-tunnuksen ja valmistajan hyväksynnän mukaan. Työ: öljy + öljynsuodatin 50 €, öljy + kaikki suodattimet 70 €. ALV 24 %."
    },
    "standalone": false
  },
  {
    "slug": "ostotarkastus",
    "allSlugs": {
      "ru": "proverka-pered-pokupkoy",
      "ee": "ostueelne-kontroll",
      "en": "pre-purchase-inspection",
      "fi": "ostotarkastus"
    },
    "category": "Huolto",
    "navTitle": "Auton ostotarkastus",
    "icon": "mdi:file-search-outline",
    "heroTitle": "Auton ostotarkastus",
    "heroLead": "Auton riippumaton tekninen tarkastus auttaa välttämään pettymyksen kaupanteon jälkeen.",
    "heroImage": "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1400&q=80",
    "introTitle": "Ostotarkastus Mr.Carilla",
    "introText": [
      "Käytetyn auton ostoon liittyy riskejä. Mittarilukeman manipulointi, piilotetut kolarivauriot ja moottoriviat voivat ilmetä vasta kaupan jälkeen.",
      "Mr.Carin riippumaton tarkastus näyttää auton todellisen kunnon. Tarkastamme kaikki osakokonaisuudet ja järjestelmät sekä annamme rehellisen arvion ostamisen kannattavuudesta."
    ],
    "symptomsTitle": "Mitä tarkastamme?",
    "symptoms": [
      {
        "icon": "mdi:engine",
        "text": "Moottorin kunnon"
      },
      {
        "icon": "mdi:car-shift-pattern",
        "text": "Vaihteiston toiminnan"
      },
      {
        "icon": "mdi:car-brake-alert",
        "text": "Alustan ja jarrut"
      },
      {
        "icon": "mdi:car-cog",
        "text": "Tietokonediagnostiikan"
      },
      {
        "icon": "mdi:car-side",
        "text": "Korin maalipaksuusmittarilla"
      },
      {
        "icon": "mdi:history",
        "text": "Todellisen ajomäärän"
      },
      {
        "icon": "mdi:format-paint",
        "text": "Korjauksen ja maalauksen jäljet"
      },
      {
        "icon": "mdi:file-document",
        "text": "Huoltohistorian"
      }
    ],
    "afterSymptomsText": "Käytä tarkastukseen nyt 80 € ja säästä myöhemmin tuhansia odottamattomissa korjauksissa.",
    "afterSymptomsHtml": "Käytä tarkastukseen nyt 80 € ja säästä myöhemmin tuhansia odottamattomissa korjauksissa.<br><br><a href=\"/fi/palvelut/autodiagnostiikka#comparison\" class=\"btn-link\">Vikakoodien luku ja vian syyn selvitys – mitä eroa? ↗</a>",
    "servicesListTitle": "Tarkastukseen kuuluu:",
    "servicesList": [
      "Korin ja matkustamon silmämääräinen tarkastus",
      "Maalipaksuuden mittaus",
      "Kaikkien järjestelmien tietokonediagnostiikka",
      "Moottorin ja vaihteiston tarkastus",
      "Alustan tarkastus nosturilla",
      "Koeajo asentajan kanssa",
      "Kirjallinen arvio valokuvineen"
    ],
    "afterListText": "Arvio sisältää valokuvat jokaisesta viasta ja arvion korjauskustannuksista. Voit päättää tosiasioiden, et tunteiden perusteella.",
    "promoBanner": {
      "enabled": true,
      "text": "Auton kattava ostotarkastus 80 €. Selvitä kunto ennen kauppaa!"
    },
    "ctaSection": {
      "title": "Oletko ostamassa autoa? Tarkastuta se ensin",
      "text": "Tuo auto meille tai kerro myyjän osoite. Voimme tulla tarkastamaan auton.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+3725646121"
    },
    "form": {
      "title": "Pyydä ostotarkastusaikaa",
      "subtitle": ""
    },
    "seo": {
      "title": "Auton ostotarkastus Tallinnassa – Mr.Car | 80 €",
      "description": "Riippumaton auton ostotarkastus Tallinnassa. Maalipaksuusmittaus, diagnostiikka ja koeajo. 80 €. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "slug": "ilmastointihuolto",
    "allSlugs": {
      "ru": "klimat-konditsioner",
      "ee": "kliimahooldus",
      "en": "ac-service",
      "fi": "ilmastointihuolto"
    },
    "category": "Ilmastointi ja lisävarusteet",
    "navTitle": "Ilmastointi",
    "icon": "mdi:snowflake",
    "heroTitle": "Ilmastointi",
    "heroLead": "Auton ilmastointijärjestelmien täyttö, diagnostiikka ja korjaus.",
    "heroImage": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1400&q=80",
    "introTitle": "Ilmastointihuolto Mr.Carilla",
    "introText": [
      "Ilmastointi tarvitsee säännöllistä huoltoa. Ilman sitä jäähdytysteho heikkenee, syntyy hajuja ja kompressori kuluu ennenaikaisesti.",
      "Tutkimme ilmastointijärjestelmän kattavasti: paineet, vuotojen paikannus, kylmäainetäyttö ja kuivaimen vaihto."
    ],
    "symptomsTitle": "Ilmastointivian oireet",
    "symptoms": [
      {
        "icon": "mdi:thermometer-plus",
        "text": "Ilmastointi jäähdyttää heikosti"
      },
      {
        "icon": "mdi:scent-off",
        "text": "Ilmanvaihtokanavista tulee hajua"
      },
      {
        "icon": "mdi:volume-high",
        "text": "Käynnistyksessä kuuluu poikkeavia ääniä"
      },
      {
        "icon": "mdi:water-alert",
        "text": "Auton alla on vesilammikko"
      },
      {
        "icon": "mdi:fan-alert",
        "text": "Puhallin ei toimi"
      },
      {
        "icon": "mdi:window-closed-variant",
        "text": "Ikkunat huurtuvat"
      }
    ],
    "afterSymptomsText": "Suosittelemme ilmastointihuoltoa 2 vuoden välein. Se ehkäisee kallista kompressorikorjausta.",
    "servicesListTitle": "Palvelumme:",
    "servicesList": [
      "Ilmastointijärjestelmän diagnostiikka",
      "Ilmastoinnin kylmäainetäyttö",
      "Vuotojen paikannus ja korjaus",
      "Ilmastointikompressorin vaihto",
      "Kuivaimen tai nestesäiliön vaihto",
      "Höyrystimen antibakteerinen käsittely",
      "Raitisilmasuodattimen vaihto"
    ],
    "afterListText": "Täytön jälkeen testaamme jäähdytystehon, jotta lähdet toimivalla ilmastoinnilla. Takuu 12 kuukautta.",
    "promoBanner": {
      "enabled": false
    },
    "ctaSection": {
      "title": "Eikö ilmastointi jäähdytä?",
      "text": "Täyttö ja diagnostiikka alkaen 60 €. Tule käymään – hoidamme asian tunnissa.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+3725646121"
    },
    "form": {
      "title": "Pyydä ilmastointihuoltoaikaa",
      "subtitle": ""
    },
    "seo": {
      "title": "Ilmastointihuolto Tallinnassa – Mr.Car",
      "description": "Auton ilmastoinnin täyttö ja korjaus Tallinnassa. Diagnostiikka, vuotojen paikannus ja kompressorin vaihto. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  },
  {
    "slug": "webasto-korjaus",
    "allSlugs": {
      "ru": "webasto",
      "ee": "webasto-diagnostika",
      "en": "webasto-repair",
      "fi": "webasto-korjaus"
    },
    "category": "Ilmastointi ja lisävarusteet",
    "navTitle": "Webasto",
    "icon": "mdi:radiator",
    "menuChildren": [
      {
        "slug": "webasto-oireet-ja-vikakoodit",
        "label": "Webaston oireet ja vikakoodit"
      }
    ],
    "heroTitle": "Webaston diagnostiikka ja korjaus Tallinnassa",
    "heroLead": "Webaston ja Eberspächerin diagnostiikka, korjaus ja huolto Tallinnassa. Hehkutulpat ja puhdistus. Kopli 82a. +372 5646 1210",
    "heroImage": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1400&q=80",
    "symptoms": [
      {
        "icon": "mdi:power-off",
        "text": "Webasto ei käynnisty"
      },
      {
        "icon": "mdi:smoke-detector-variant",
        "text": "Savuttaa käytön aikana"
      },
      {
        "icon": "mdi:alert-circle",
        "text": "Ohjaimen tai ajastimen vikailmoitukset"
      },
      {
        "icon": "mdi:fire-alert",
        "text": "Palaneen haju käytön aikana"
      },
      {
        "icon": "mdi:timer-off-outline",
        "text": "Sammuu minuutin kuluttua"
      },
      {
        "icon": "mdi:calendar-check",
        "text": "Määräaikaishuolto kerran vuodessa"
      }
    ],
    "servicesList": [
      "Esilämmittimen diagnostiikka",
      "Palotilan puhdistus",
      "Hehkutulpan vaihto",
      "Polttoainepumpun vaihto",
      "Ohjainlaitteen vaihto",
      "Johdotuksen ja ajastimen korjaus",
      "Uuden Webaston asennus"
    ],
    "seo": {
      "title": "Webaston diagnostiikka ja korjaus Tallinnassa – Mr.Car",
      "description": "Webaston ja Eberspächerin diagnostiikka, korjaus ja huolto Tallinnassa. Hehkutulpat ja puhdistus. Kopli 82a. +372 5646 1210"
    },
    "standalone": true,
    "listingDescription": "Webaston ja Eberspächerin diagnostiikka, korjaus ja huolto Tallinnassa. Hehkutulpat ja puhdistus. Kopli 82a. +372 5646 1210"
  },
  {
    "slug": "autokorjaus",
    "allSlugs": {
      "ru": "autoremont",
      "ee": "autoremont",
      "en": "general-car-repair",
      "fi": "autokorjaus"
    },
    "category": "Huolto",
    "navTitle": "Yleinen autokorjaus",
    "icon": "mdi:wrench",
    "heroTitle": "Yleinen autokorjaus",
    "heroLead": "Kaikkien automerkkien kattavat korjaukset pienistä vioista peruskorjaukseen.",
    "heroImage": "/pics/general-repair-hero.webp",
    "introTitle": "Autokorjaus Mr.Carilla",
    "introText": [
      "Mr.Car on täyden palvelun autokorjaamo, jossa auton ongelmat hoituvat polttimon vaihdosta peruskorjaukseen saman katon alla.",
      "Korjaamme kaikkien merkkien eurooppalaisia, japanilaisia ja korealaisia autoja. Jokaisella asentajalla on oma erikoisalansa, mikä varmistaa työn laadun."
    ],
    "symptomsTitle": "Millaisia ongelmia korjaamme?",
    "symptoms": [
      {
        "icon": "mdi:engine-outline",
        "text": "Moottoriviat"
      },
      {
        "icon": "mdi:car-brake-alert",
        "text": "Alustan kolina"
      },
      {
        "icon": "mdi:lightning-bolt",
        "text": "Sähköviat"
      },
      {
        "icon": "mdi:car-shift-pattern",
        "text": "Vaihteisto-ongelmat"
      },
      {
        "icon": "mdi:oil-level",
        "text": "Nestevuodot"
      },
      {
        "icon": "mdi:car-cog",
        "text": "Määräaikaishuolto"
      },
      {
        "icon": "mdi:car-side",
        "text": "Valmistelu katsastukseen"
      },
      {
        "icon": "mdi:file-search-outline",
        "text": "Auton ostotarkastus"
      }
    ],
    "afterSymptomsText": "Etkö tiedä, mikä on rikki? Tule käymään, niin selvitämme asian ja ehdotamme ratkaisua.",
    "afterSymptomsHtml": "Etkö tiedä, mikä on rikki? Tule käymään, niin selvitämme asian ja ehdotamme ratkaisua.<br><br><a href=\"/fi/palvelut/autodiagnostiikka\" class=\"btn-link\">Lisätietoa vian syyn selvittämisestä ja diagnostiikan hinnasta ↗</a>",
    "servicesListTitle": "Palvelualueemme:",
    "servicesList": [
      "Moottorin ja vaihteiston korjaus",
      "Alusta ja jarrujärjestelmä",
      "Autosähkötyöt ja diagnostiikka",
      "Öljynvaihto ja huolto",
      "Rengastyöt ja tasapainotus",
      "Ilmastointi",
      "Hitsaustyöt",
      "Myyntikunnostus"
    ],
    "afterListText": "Kerromme hinnan aina ennen työn aloittamista. Takuu 12 kuukautta. Alkuperäisiä varaosia ja luotettavia tarvikeosia.",
    "promoBanner": {
      "enabled": false
    },
    "ctaSection": {
      "title": "Tarvitseeko autosi korjausta?",
      "text": "Lähetä ajanvarauspyyntö verkossa tai tule aukioloaikana ilman ajanvarausta. Tarkastus on maksuton.",
      "phoneText": "Soita: +372 5646 1210",
      "phoneNumber": "+3725646121"
    },
    "form": {
      "title": "Pyydä korjausaikaa",
      "subtitle": ""
    },
    "seo": {
      "title": "Autokorjaus Tallinnassa – Mr.Car | Kattavat korjaustyöt",
      "description": "Mr.Car-autokorjaamo Tallinnassa. Moottori-, vaihteisto-, alusta- ja sähkökorjaukset. Kaikki automerkit. Takuu 12 kk. Kopli 82a. +372 5646 1210"
    },
    "standalone": false
  }
];
