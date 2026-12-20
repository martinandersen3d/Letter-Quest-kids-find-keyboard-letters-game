const WORD_MAGNET_GROUPS = [
    {
        id: 'noun',
        label: 'navneord',
        words: `
            dreng drengen drenge drengene
            pige pigen piger pigerne
            barn barnet børn børnene
            ven vennen venner vennerne
            ulv ulven ulve ulvene
            mor moren mødre mødrene
            far faren fædre fædrene
            søster søsteren søstre søstrene
            bror broren brødre brødrene
            sæl sælen sæler sælerne
            haj hajen hajer hajerne
            gås gåsen gæs gæssene
            ugle uglen ugler uglerne
            tudse tudsen tudser tudserne
            orm ormen orme ormene
            myg myggen myggene
            flue fluen fluer fluerne
            tyr tyren tyre tyrene
            kok kokken kokke kokkene
            bager bageren bagere bagerne
            hund hunden hunde hundene
            kat katten katte kattene
            hest hesten heste hestene
            ko koen køer køerne
            gris grisen grise grisene
            får fåret fårene
            ged geden geder gederne
            kanin kaninen kaniner kaninerne
            mus musen musene
            fugl fuglen fugle fuglene
            fisk fisken fiskene
            and anden ænder ænderne
            høne hønen høns hønsene
            kylling kyllingen kyllinger kyllingerne
            ræv ræven ræve rævene
            bjørn bjørnen bjørne bjørnene
            løve løven løver løverne
            tiger tigeren tigre tigrene
            elefant elefanten elefanter elefanterne
            abe aben aber aberne
            bi bien bier bierne
            sommerfugl sommerfuglen sommerfugle sommerfuglene
            snegl sneglen snegle sneglene
            frø frøen frøer frøerne
            edderkop edderkoppen edderkopper edderkopperne
            hus huset huse husene
            hjem hjemmet hjemmene
            skole skolen skoler skolerne
            have haven haver haverne
            park parken parker parkerne
            skov skoven skove skovene
            strand stranden strande strandene
            by byen byer byerne
            vej vejen veje vejene
            sti stien stier stierne
            bro broen broer broerne
            sø søen søer søerne
            hav havet have havene
            ø øen øer øerne
            bjerg bjerget bjerge bjergene
            bakke bakken bakker bakkerne
            træ træet træer træerne
            blomst blomsten blomster blomsterne
            blad bladet blade bladene
            gren grenen grene grenene
            sten stenen stenene
            sky skyen skyer skyerne
            stjerne stjernen stjerner stjernerne
            sol solen sole solene
            måne månen måner månerne
            dag dagen dage dagene
            nat natten nætter nætterne
            morgen morgenen morgener morgenerne
            aften aftenen aftener aftenerne
            uge ugen uger ugerne
            måned måneden måneder månederne
            år året årene
            time timen timer timerne
            minut minuttet minutter minutterne
            tur turen ture turene
            fest festen fester festerne
            leg legen lege legene
            spil spillet spillene
            sang sangen sange sangene
            historie historien historier historierne
            bog bogen bøger bøgerne
            brev brevet breve brevene
            billede billedet billeder billederne
            tegning tegningen tegninger tegningerne
            farve farven farver farverne
            bold bolden bolde boldene
            cykel cyklen cykler cyklerne
            bil bilen biler bilerne
            bus bussen busser busserne
            tog toget togene
            båd båden både bådene
            fly flyet flyene
            stol stolen stole stolene
            bord bordet borde bordene
            seng sengen senge sengene
            dør døren døre dørene
            vindue vinduet vinduer vinduerne
            værelse værelset værelser værelserne
            køkken køkkenet køkkener køkkenerne
            lampe lampen lamper lamperne
            taske tasken tasker taskerne
            sko skoen skoene
            jakke jakken jakker jakkerne
            hue huen huer huerne
            hånd hånden hænder hænderne
            fod foden fødder fødderne
            øje øjet øjne øjnene
            øre øret ører ørerne
            næse næsen næser næserne
            mund munden munde mundene
            hoved hovedet hoveder hovederne
            mave maven maver maverne
            æble æblet æbler æblerne
            banan bananen bananer bananerne
            pære pæren pærer pærerne
            gulerod guleroden gulerødder gulerødderne
            kartoffel kartoflen kartofler kartoflerne
            kage kagen kager kagerne
            bolle bollen boller bollerne
            is isen
            brød brødet brødene
            æg ægget æggene
            kop koppen kopper kopperne
            glas glasset glassene
            tallerken tallerkenen tallerkener tallerkenerne
            ske skeen skeer skeerne
            gave gaven gaver gaverne
            skat skatten skatte skattene
            drøm drømmen drømme drømmene
        `,
        emojiGroups: [
            { emoji: '🐶', words: 'hund hunden hunde hundene', animal: true },
            { emoji: '🐱', words: 'kat katten katte kattene', animal: true },
            { emoji: '🐴', words: 'hest hesten heste hestene', animal: true },
            { emoji: '🐮', words: 'ko koen køer køerne tyr tyren tyre tyrene', animal: true },
            { emoji: '🐷', words: 'gris grisen grise grisene', animal: true },
            { emoji: '🐑', words: 'får fåret fårene', animal: true },
            { emoji: '🐐', words: 'ged geden geder gederne', animal: true },
            { emoji: '🐰', words: 'kanin kaninen kaniner kaninerne', animal: true },
            { emoji: '🐭', words: 'mus musen musene', animal: true },
            { emoji: '🐦', words: 'fugl fuglen fugle fuglene', animal: true },
            { emoji: '🐟', words: 'fisk fisken fiskene', animal: true },
            { emoji: '🦆', words: 'and anden ænder ænderne', animal: true },
            { emoji: '🐔', words: 'høne hønen høns hønsene', animal: true },
            { emoji: '🐥', words: 'kylling kyllingen kyllinger kyllingerne', animal: true },
            { emoji: '🦊', words: 'ræv ræven ræve rævene', animal: true },
            { emoji: '🐻', words: 'bjørn bjørnen bjørne bjørnene', animal: true },
            { emoji: '🦁', words: 'løve løven løver løverne', animal: true },
            { emoji: '🐯', words: 'tiger tigeren tigre tigrene', animal: true },
            { emoji: '🐘', words: 'elefant elefanten elefanter elefanterne', animal: true },
            { emoji: '🐵', words: 'abe aben aber aberne', animal: true },
            { emoji: '🐝', words: 'bi bien bier bierne', animal: true },
            { emoji: '🦋', words: 'sommerfugl sommerfuglen sommerfugle sommerfuglene', animal: true },
            { emoji: '🐌', words: 'snegl sneglen snegle sneglene', animal: true },
            { emoji: '🐸', words: 'frø frøen frøer frøerne tudse tudsen tudser tudserne', animal: true },
            { emoji: '🕷️', words: 'edderkop edderkoppen edderkopper edderkopperne', animal: true },
            { emoji: '🐺', words: 'ulv ulven ulve ulvene', animal: true },
            { emoji: '🦭', words: 'sæl sælen sæler sælerne', animal: true },
            { emoji: '🦈', words: 'haj hajen hajer hajerne', animal: true },
            { emoji: '🪿', words: 'gås gåsen gæs gæssene', animal: true },
            { emoji: '🦉', words: 'ugle uglen ugler uglerne', animal: true },
            { emoji: '🪱', words: 'orm ormen orme ormene', animal: true },
            { emoji: '🦟', words: 'myg myggen myggene', animal: true },
            { emoji: '🪰', words: 'flue fluen fluer fluerne', animal: true },
            { emoji: '🏠', words: 'hus huset huse husene hjem hjemmet hjemmene' },
            { emoji: '🌳', words: 'træ træet træer træerne skov skoven skove skovene' },
            { emoji: '🌸', words: 'blomst blomsten blomster blomsterne' },
            { emoji: '☁️', words: 'sky skyen skyer skyerne' },
            { emoji: '⭐', words: 'stjerne stjernen stjerner stjernerne' },
            { emoji: '☀️', words: 'sol solen sole solene' },
            { emoji: '🌙', words: 'måne månen måner månerne' },
            { emoji: '⚽', words: 'bold bolden bolde boldene' },
            { emoji: '🚲', words: 'cykel cyklen cykler cyklerne' },
            { emoji: '🚗', words: 'bil bilen biler bilerne' },
            { emoji: '🚌', words: 'bus bussen busser busserne' },
            { emoji: '🚂', words: 'tog toget togene' },
            { emoji: '⛵', words: 'båd båden både bådene' },
            { emoji: '✈️', words: 'fly flyet flyene' },
            { emoji: '📖', words: 'bog bogen bøger bøgerne' },
            { emoji: '👟', words: 'sko skoen skoene' },
            { emoji: '🧢', words: 'hue huen huer huerne' },
            { emoji: '🍎', words: 'æble æblet æbler æblerne' },
            { emoji: '🍌', words: 'banan bananen bananer bananerne' },
            { emoji: '🍐', words: 'pære pæren pærer pærerne' },
            { emoji: '🥕', words: 'gulerod guleroden gulerødder gulerødderne' },
            { emoji: '🥔', words: 'kartoffel kartoflen kartofler kartoflerne' },
            { emoji: '🍰', words: 'kage kagen kager kagerne' },
            { emoji: '🍦', words: 'is isen' },
            { emoji: '🍞', words: 'brød brødet brødene' },
            { emoji: '🥚', words: 'æg ægget æggene' },
            { emoji: '🎁', words: 'gave gaven gaver gaverne' }
        ]
    },
    {
        id: 'verb',
        label: 'udsagnsord',
        words: `
            være er var været
            have har havde haft
            blive bliver blev blevet
            gå går gik gået
            løbe løber løb løbet
            komme kommer kom kommet
            se ser så set
            høre hører hørte hørt
            sige siger sagde sagt
            tale taler talte talt
            spise spiser spiste spist
            drikke drikker drak drukket
            sove sover sov sovet
            lege leger legede leget
            spille spiller spillede spillet
            læse læser læste læst
            skrive skriver skrev skrevet
            tegne tegner tegnede tegnet
            male maler malede malet
            synge synger sang sunget
            danse danser dansede danset
            hoppe hopper hoppede hoppet
            springe springer sprang sprunget
            svømme svømmer svømmede svømmet
            cykle cykler cyklede cyklet
            køre kører kørte kørt
            flyve flyver fløj fløjet
            sejle sejler sejlede sejlet
            klatre klatrer klatrede klatret
            smile smiler smilede smilet
            grine griner grinede grinet
            græde græder græd grædt
            tænke tænker tænkte tænkt
            vide ved vidste vidst
            kende kender kendte kendt
            finde finder fandt fundet
            lede leder ledte ledt
            gemme gemmer gemte gemt
            hente henter hentede hentet
            give giver gav givet
            tage tager tog taget
            få får fik fået
            købe køber købte købt
            lave laver lavede lavet
            bygge bygger byggede bygget
            åbne åbner åbnede åbnet
            lukke lukker lukkede lukket
            sidde sidder sad siddet
            stå står stod stået
            ligge ligger lå ligget
            hjælpe hjælper hjalp hjulpet
            elske elsker elskede elsket
            vente venter ventede ventet
            møde møder mødte mødt
            lære lærer lærte lært
            huske husker huskede husket
            vaske vasker vaskede vasket
            bage bager bagte bagt
            regne regner regnede regnet
            kunne kan kunne kunnet
            skulle skal skulle skullet
            ville vil ville villet
            måtte må måtte måttet
            le ler lo leet
            rulle ruller rullede rullet
            prutte prutter pruttede pruttet
            fjolle fjoller fjollede fjollet
        `,
        emojiGroups: [
            { emoji: '😴', words: 'sove sover sov sovet' },
            { emoji: '😂', words: 'le ler lo leet grine griner grinede grinet' },
            { emoji: '🎵', words: 'synge synger sang sunget' }
        ]
    },
    {
        id: 'adjective',
        label: 'tillægsord',
        words: `
            stor stort store
            lille små
            glad glade
            trist triste
            sød sødt søde
            sur surt sure
            sjov sjovt sjove
            rar rart rare
            venlig venligt venlige
            hurtig hurtigt hurtige
            langsom langsomt langsomme
            varm varmt varme
            kold koldt kolde
            lun lunt lune
            ny nyt nye
            gammel gammelt gamle
            ung ungt unge
            god godt gode
            dårlig dårligt dårlige
            flot flotte
            smuk smukt smukke
            grim grimt grimme
            ren rent rene
            beskidt beskidte
            våd vådt våde
            tør tørt tørre
            blød blødt bløde
            hård hårdt hårde
            tung tungt tunge
            let lette
            høj højt høje
            lav lavt lave
            lang langt lange
            kort korte
            bred bredt brede
            smal smalt smalle
            rund rundt runde
            skæv skævt skæve
            rød rødt røde
            blå blåt
            grøn grønt grønne
            gul gult gule
            hvid hvidt hvide
            sort sorte
            brun brunt brune
            grå gråt
            lyserød lyserødt lyserøde
            lilla
            orange
            mørk mørkt mørke
            lys lyst lyse
            stille
            vild vildt vilde
            modig modigt modige
            bange
            træt trætte
            frisk friskt friske
            sulten sultent sultne
            tørstig tørstigt tørstige
            mæt mætte
            spændende
            kedelig kedeligt kedelige
        `
    },
    {
        id: 'pronoun',
        label: 'stedord',
        words: `
            jeg du han hun den det vi i de
            mig dig ham hende os jer dem
            min mit mine din dit dine sin sit sine
            vores jeres deres hans hendes
            denne dette disse hvem hvad hinanden
            nogen noget nogle ingen intet alle
        `
    },
    {
        id: 'other',
        label: 'småord',
        words: `
            en et og eller men fordi hvis når mens at som
            på i under over ved til fra med for uden gennem mellem
            bag foran hos om efter før mod langs omkring
            ikke også altid aldrig ofte snart nu her der
            meget lidt mere mest igen sammen alene næsten
            allerede endnu bare gerne måske virkelig pludselig
            indenfor udenfor hjemme væk op ned ind ud hen
            ja nej jo mon både hver hverken end sådan
        `
    }
];

const WORD_MAGNET_SENTENCES = [
    'katten spiser en stor kage',
    'katten kører en rød bil',
    'katten sover i min sko',
    'katten danser på et bord',
    'hunden læser en sjov bog',
    'hunden bager en lille kage',
    'hunden hopper i min seng',
    'hunden gemmer en gul bold',
    'koen danser med en gris',
    'koen sejler i en kop',
    'koen maler en blå stol',
    'koen cykler på en bro',
    'grisen synger for en kat',
    'grisen sover under min hue',
    'grisen spiser en grøn pære',
    'grisen kører et lille tog',
    'hesten bager et stort brød',
    'hesten danser i min have',
    'hesten læser om en mus',
    'hesten har en rød hue',
    'musen sover i en kop',
    'musen kører en stor bus',
    'musen gemmer et lille æg',
    'musen giver katten en gave',
    'anden hopper på en stol',
    'anden spiser et stort æble',
    'anden synger i min seng',
    'anden maler en gul båd',
    'hønen læser en god bog',
    'hønen danser med en ræv',
    'hønen gemmer en blå sko',
    'hønen sejler i et glas',
    'ræven bager en sød kage',
    'ræven sover på min cykel',
    'ræven kører en grøn bil',
    'ræven spiller med en bold',
    'ulven spiser en lille is',
    'ulven danser på en sten',
    'ulven har en blød hue',
    'ulven læser i min seng',
    'aben maler et rødt hus',
    'aben hopper over en ko',
    'aben bager en stor bolle',
    'aben sover i min taske',
    'frøen kører en lille bil',
    'frøen hopper på et brød',
    'frøen læser en lang bog',
    'frøen synger med en hund',
    'sælen danser på en båd',
    'sælen spiser en gul banan',
    'sælen gemmer en lille fisk',
    'sælen har en varm jakke',
    'hajen læser en sjov bog',
    'hajen spiller med en kat',
    'hajen danser i en sø',
    'hajen sover under min seng',
    'løven bager et lille brød',
    'løven synger med en mus',
    'løven har en grøn taske',
    'løven hopper over en gris'
];

if (typeof module !== 'undefined') {
    module.exports = { groups: WORD_MAGNET_GROUPS, sentences: WORD_MAGNET_SENTENCES };
}
