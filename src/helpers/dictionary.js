import {
    assetDeclarationsColumns as ac,
    donationsColumns as dc,
    elections as el,
    transactionsColumns as tc,
} from './constants';
import { getActiveSubsite, getCurrentLanguage, languages } from './languages';
import {
    attributionKeys as ca,
    genderKeys as cg,
    regionKeys as cr,
} from './online';
import {
    baseData as abd,
    metaData as amd,
    transparencyClasses as atc,
    transparencyIndicators as ati,
} from './wp';

import { accountKeys as ak, municipalTypes as mt } from '../hooks/AccountsData';
import { csvKeys as gst } from '../hooks/GovData';

export const labels = {
    accounts: {
        back: ['Späť na všetky účty', 'Return to all accounts'],
        columns: {
            [tc.ta]: ['Transparentný účet', 'Transparent Account'],
            [tc.elections]: ['Voľby', 'Elections'],
            [tc.year]: ['Volebný rok', 'Elections year'],
            [tc.accountName]: ['Názov účtu', 'Account Name'],
            [tc.date]: ['Dátum', 'Date'],
            [tc.amount]: ['Suma', 'Amount'],
            [tc.message]: ['Informácia o platbe', 'Message'],
            [tc.txType]: ['Druh platby', 'Transaction Type'],
            [tc.ks]: ['KS', 'Constant Symbol'],
            [tc.vs]: ['VS', 'VS'],
            [tc.ss]: ['ŠS', 'SS'],
            [tc.note]: ['Poznámka', 'Note'],
        },
        count: [
            'Kumulatívny súčet pohybov na %i transparentných účtoch.',
            'Sum of transactions on %i transparent accounts.',
        ],
        info: ['Detail účtu', 'Account details'],
        navTitle: ['Transparentné účty', 'Transparent accounts'],
        navTitleShort: ['Účty', 'Accounts'],
        noTransactions: [
            'Zvoleným filtrom nevyhovujú žiadne platby.',
            'There are no payments matching the selected filters.',
        ],
        pageTitle: [
            'Archív\ntransparentných účtov',
            'Transparentaccounts archive',
        ],
        paymentDirection: ['Typ obratu', 'Payment direction'],
        paymentDirections: [
            ['Príjmy', 'Výdavky'],
            ['Incoming', 'Outgoing'],
        ],
        paymentType: ['Druh platiteľa', 'Payer type'],
        paymentTypes: [
            ['Politická strana', 'Iné fyzické a právnické osoby'],
            ['Political party', 'Other entities'],
        ],
        transactionsAmount: ['Počet platieb', 'Payments amount'],
        totalSpendingDisclaimer: [
            'Súčet všetkých výdavkov na transparentnom účte vedenom pre dané voľby',
            'Sum of all outgoing payments on the transparent account for the elections',
        ],
        search: {
            advanced: [
                'Viac výsledkov a podrobné vyhľadávanie platieb',
                'More results & advanced payments search',
            ],
        },
        allTransactions: [
            'Zobraziť všetky transakcie',
            'Show all transactions',
        ],
        balance: ['Zostatok', 'Balance'],
        download: ['Stiahnuť ako CSV', 'Download as CSV'],
        expensesAmount: ['Počet výdavkov', 'Number of expenses'],
        finalReportDisclaimer: [
            'Súčet výdavkov všetkých strán podľa záverečných správ.',
            'Sum of spendings of all parties.',
        ],
        incomesAmount: ['Počet príjmov', 'Number of incomes'],
        campaignInfo: ['Informácie o kampani', 'Campaign details'],
        overview: [
            'Prehľad transakcií na transparentnom účte',
            'Transparent Account Transactions',
        ],
        partySpending: ['Priebežné výdavky strany', 'Party spending'],
        tableCols: {
            [ak.account_name]: ['Názov účtu', 'Account name'],
            [ak.date]: ['Dátum', 'Date'],
            [ak.amount]: ['Suma', 'Amount'],
            [ak.message]: ['Popis platby', 'Payment details'],
            [ak.tx_type]: ['Druh platby', 'Type of payment'],
            [ak.vs]: ['VS', 'Variabile symbol'],
            [ak.ss]: ['ŠS', 'Specific symbol'],
        },
        totalDisclaimer: [
            'Súčet výdavkov na všetkých transparentných účtoch politických strán.',
            'Sum of spendings on accounts of all political parties.',
        ],
        totalSpending: ['Celkové výdavky strán', 'Total parties spending'],
        totalIncomes: ['Celkové príjmy kandidátov', 'Total candidate incomes'],
        totalIncomesParties: ['Celkové príjmy strán', 'Total parties incomes'],
        totalSpendingParties: [
            'Celkové výdavky strán',
            'Total parties spending',
        ],
        totalIncomesCandidates: [
            'Celkové príjmy kandidátov',
            'Total candidates incomes',
        ],
        totalSpendingCandidates: [
            'Celkové výdavky kandidátov',
            'Total candidates spending',
        ],
        candidateSpending: [
            'Priebežné výdavky kandidáta',
            'Candidate spending',
        ],
        noData: [
            'Neevidujeme transparentný účet kandidáta',
            'Transparent account of the candite is unknown',
        ],
    },
    all: ['Zobraziť všetko', 'Show all'],
    analyses: {
        featured: [
            'Hodnotenie transparentnosti kampaní',
            'Assessment of campaigns transparency',
        ],
        noRegion: [
            'V tomto kraji doposiaľ nie sú k dispozícii žiadne hodnotenia.',
            'No assessments are available in this region yet.',
        ],
        navTitle: ['Hodnotenia', 'Assessments'],
        pageTitle: [
            'Hodnotenie transparentnosti kampaní',
            'Assessment of campaigns transparency',
        ],
        top: ['Top %i hodnotených kampaní', 'Top %i rated campaigns'],
        showAll: ['Zobraziť všetky hodnotenia', 'Show all assessments'],
    },
    analysis: {
        socialProfile: ['Sociálna sieť', 'Social profile'],
        indicators22: {
            [ati.account]: [
                {
                    name: ['Existencia samostatného účtu'],
                    desc: [''],
                },
                {
                    name: ['Oznamovacia povinnosť'],
                    desc: [''],
                },
                {
                    name: ['Označovanie platcov a príjemcov'],
                    desc: [''],
                },
                {
                    name: ['Podrobnosť účtu'],
                    desc: [''],
                },
                {
                    name: ['Popisovanie výdavkov'],
                    desc: [''],
                },
                {
                    name: ['Časová reálnosť výdavkov'],
                    desc: [''],
                },
            ],
            [ati.financing]: [
                {
                    name: ['Viaczdrojovosť'],
                    desc: [''],
                },
                {
                    name: ['Nezávislosť od veľkých darov'],
                    desc: [''],
                },
                {
                    name: ['Informovanie o predkampani'],
                    desc: [''],
                },
                {
                    name: ['Plán kampane'],
                    desc: [''],
                },
            ],
            [ati.information]: [
                {
                    name: ['Existencia webu'],
                    desc: [''],
                },
                {
                    name: ['Volebný program'],
                    desc: [''],
                },
                {
                    name: ['Responzívnosť uvedeného kontaktu'],
                    desc: [''],
                },
                {
                    name: ['Kampaňový tím / spolupracujúce agentúry'],
                    desc: [''],
                },
                {
                    name: ['Predvolebné akcie'],
                    desc: [''],
                },
                {
                    name: ['Označovanie inzercie'],
                    desc: [''],
                },
            ],
        },
        [abd.date]: ['Hodnotenie ku dňu', 'Evaluation date'],
        [abd.score]: ['Celkové hodnotenie', 'Assessment'],
        [amd.coalition]: ['Koalícia', 'Coalition'],
        [amd.fb]: ['FB profil', 'FB profile'],
        [amd.leader]: ['Volebný líder', 'Elections leader'],
        [amd.web]: ['Volebný web', 'Elections web'],
        badges: [
            ['nezistené/netýka sa', 'áno', 'čiastočne', 'nie'],
            ['N/A', 'yes', 'partially', 'no'],
        ],
        history: ['História hodnotení', 'Assessments history'],
        indicators: {
            [ati.account]: [
                {
                    name: [
                        'Označovanie platiteľov a príjemcov',
                        'Marking of Payers and Recipients',
                    ],
                    desc: [
                        'Na transparentnom účte sú precízne označené vklady strany a príjemcovia platieb, vďaka čomu je možné identifikovať komu strana za kampaň platí',
                        `The party's transparent account clearly indicates the originators and beneficiaries of payments, allowing for easy identification of who the party is paying for the campaign.`,
                    ],
                },
                {
                    name: ['Podrobnosť účtu', 'Account Details'],
                    desc: [
                        'Transparentnosť kampane nie je znižovaná využívaním súhrnných platieb, najčastejšie pre agentúry, ktoré predstavujú značnú časť výdavkov v kampani',
                        'Campaign transparency is not reduced by the use of aggregate payments, most often directed to agencies that account for a significant portion of campaign spending.',
                    ],
                },
                {
                    name: ['Popisovanie výdavkov', 'Description of Expenses'],
                    desc: [
                        'Predvolebná kampaň strany je kontrolovateľná vďaka zrozumiteľným a výstižným popisom, ktoré vysvetľujú účel jednotlivých platieb',
                        `The party's election campaign is easily traceable due to clear and concise descriptions accompanying individual payments.`,
                    ],
                },
                {
                    name: [
                        'Časová reálnosť výdavkov',
                        'Time Reality of Expenses',
                    ],
                    desc: [
                        'Výdavky na transparentom účte zodpovedajú reálnemu priebehu predvolebnej kampane. Strana sa vyhýba väčším zálohovým platbám, či využívaniu faktúr s dlhou dobou splatnosti',
                        'Expenditures on the transparent account correspond to the actual progression of the election campaign. The party avoids making substantial advance payments or using invoices with extended maturity periods.',
                    ],
                },
                {
                    name: [
                        'Identifikácia bilboardovej kampane',
                        'Identification of the Billboard Campaign',
                    ],
                    desc: [
                        'Na transparentnom účte je možné identifikovať výdavky na outdoorovú kampaň strany, minimálne v rozsahu mesačných výdavkov na tento typ reklamy',
                        `The transparent account enables the identification of expenses related to the party's outdoor campaign, at least within the monthly expense range for this type of advertising.`,
                    ],
                },
            ],
            [ati.financing]: [
                {
                    name: [
                        'Informovanie o financovaní kampane',
                        'Information about Campaign Financing',
                    ],
                    desc: [
                        'Darcovia a veritelia strany sú prehľadne identifikovateľní prostredníctvom transparentného účtu a webu strany',
                        `The party's donors and creditors are readily identifiable through a transparent account and the party's official website.`,
                    ],
                },
                {
                    name: ['Spôsob financovania', 'Method of Financing'],
                    desc: [
                        'Predvolebná kampaň je postavená na viacerých zdrojoch financovania, napríklad aktivizovaním sympatizantov cez posielanie drobných darov',
                        'The regular election campaign relies on diverse funding sources, including activating supporters through small donations.',
                    ],
                },
                {
                    name: [
                        'Preverovanie pozadia veľkých darcov/veriteľov',
                        'Major Donor/Lender Background Checks',
                    ],
                    desc: [
                        'Strana si preveruje väčších darcov/veriteľov a je ochotná na požiadanie poskytnúť detaily o príklade takéhoto preverovania',
                        'The party conducts thorough background checks on major donors/lenders and is prepared to share specific examples of such screening upon request.',
                    ],
                },
                {
                    name: [
                        'Informovanie o predkampani',
                        'Information about the Pre-Campaign',
                    ],
                    desc: [
                        'Transparentnosť kampane strana zvýšila dobrovoľným využívaním transparentného účtu už v čase predkampane, prípadne na vyžiadanie poskytla informáciu o celkovej výške financií vynaložených na predkampaň',
                        'The party enhances campaign transparency by voluntarily utilizing a transparent account during the pre-campaign period or providing detailed information about the total funds allocated to the pre-campaign upon request.',
                    ],
                },
                {
                    name: ['Plán kampane', 'Campaign Plan'],
                    desc: [
                        'Strana proaktívne informuje o plánovanej výške kampane a spôsobe jej financovania, prípadne na vyžiadanie poskytla tieto informácie',
                        'The party adopts a proactive approach, openly sharing information about the planned campaign budget and its financing methods. Alternatively, this information is promptly provided upon request.',
                    ],
                },
            ],
            [ati.information]: [
                {
                    name: ['Volebný program', 'Election Program'],
                    desc: [
                        'Strana na svojom webe v čase oficiálnej kampane zverejnila predvolebný program',
                        'The party published its election program on its official website at the onset of the official campaign.',
                    ],
                },
                {
                    name: [
                        'Poskytnutie informácií z oficiálneho kontaktu strany',
                        'Provision of Information from the Official Party Contact',
                    ],
                    desc: [
                        'Test funkčnosti oficiálneho kontaktu strany počas kampane, zaslanie otázky potenciálneho voliča s textom: (1. Kolo): „Dobrý deň, mohli by ste mi prosím poskytnúť informáciu, kde by sa do volieb bolo možné stretnúť s Vašim predsedom (príp. predsedníčkou) aj osobne? Viem sa dostaviť kdekoľvek v rámci Slovenska. Za odpoveď vopred ďakujem.“, (2. Kolo): „Dobrý deň, chcel by som vedieť, či bude po voľbách možnosť uchádzať sa o miesto poslaneckých asistentov poslancov Vašej strany. Poprosím o detaily. Ďakujem.“',
                        `The functionality of the party's official contact was tested during the campaign by sending an inquiry of a potential voter in the following wording: (1st Round) "Hello, could you please provide me with information where it would be possible to meet before the election with your chairman (or chairwoman) in person? I can show up anywhere within Slovakia. Thank you in advance for your answer.", (2nd Round): "Hello, I would like to know if there will be an opportunity to apply for the position of parliamentary assistants of your party's deputies after the elections. Kindly send me details. Thank you."`,
                    ],
                },
                {
                    name: [
                        'Odpoveď potenciálnemu voličovi cez sociálnu sieť',
                        'Response to Potential Voters via Social Networks',
                    ],
                    desc: [
                        'Test ochoty strany komunikovať s voličom cez sociálnu sieť, zaslanie otázky potenciálneho voliča cez Messenger na FB profile strany s textom: (1. Kolo): „Mohli by ste mi prosím, ako Vášmu potenciálnemu voličovi, ozrejmiť, ako plánujete bojovať proti odvrátiteľným úmrtiam v slovenskom zdravotníctve? Vďaka za odpoveď“, (2. Kolo): „Dobrý deň, zaujímalo by ma, či podporíte po voľbách prípadné zrušenie alebo reorganizáciu Špecializovaného trestného súdu a Špeciálnej prokuratúry.“',
                        `The willingness of the party to communicate with voters through social media was tested by sending an inquiry of a potential voter via Messenger to the party's FB profile with the following text: (1st Round): "Could you please clarify to me, your potential voter, how you plan to fight preventable deaths in the Slovak healthcare system? Thanks for the answer", (2nd Round): "Hello, I would like to know if you support the possible abolition or reorganization of the Specialized Criminal Court and the Special Prosecutor's Office after the elections."`,
                    ],
                },
                {
                    name: [
                        'Kampaňový tím/spolupracujúce agentúry',
                        'Campaign Team/Collaborating Agencies',
                    ],
                    desc: [
                        'Strana proaktívne informuje o spôsobe realizácie kampane, kampaňovom tíme a spolupracujúcich agentúrach, najmä na vlastnej webovej stránke, prípadne tieto informácie poskytla na vyžiadanie',
                        `The party proactively disseminated information about its campaign implementation, the dedicated campaign team, and collaborating agencies. This information was displayed on the party's official website, or these details were made available upon request.`,
                    ],
                },
                {
                    name: ['Predvolebné akcie', 'Election Campaign Events'],
                    desc: [
                        'Strana v priebehu oficiálnej kampane poskytuje informácie o svojich predvolebných akciách, najmä na webovej stránke alebo sociálnej sieti',
                        `Throughout the official campaign period, the party consistently provided updates about its pre-election initiatives, featuring these updates on its official website and social media channels.`,
                    ],
                },
                {
                    name: ['Označovanie inzercie', 'Marking of Advertising'],
                    desc: [
                        'Strana v zmysle zákona označuje precízne politickú inzerciu na sociálnej sieti doplnením informácie o objednávateľovi a dodávateľovi reklamy',
                        'In full compliance with the law, the party meticulously marked all political advertising on social media platforms. This was achieved by including comprehensive information about the advertiser and the supplier.',
                    ],
                },
                {
                    name: [
                        'Majetkové priznanie lídra',
                        'Asset Declaration of the Leader',
                    ],
                    desc: [
                        'Predseda strany na vyžiadanie Transparency vyplnil rozšírené majetkové priznanie a súhlasil s jeho zverejnením',
                        `In response to Transparency's request, the party's chairman completed an extended asset declaration and consented to its public disclosure.`,
                    ],
                },
            ],
        },
        indicatorTitles: {
            [ati.account]: ['Transparentný účet', 'Transparent Account'],
            [ati.financing]: ['Financovanie kampane', 'Campaign Financing'],
            [ati.information]: [
                'Informovanosť o kampani',
                'Campaign Awareness',
            ],
        },
        meta: ['Údaje o kampani', 'Campaign details'],
        methodology: ['Metodika hodnotenia', 'Methodology'],
        navTitle: ['Hodnotenie', 'Assessment'],
        noAnalyses: [
            'Sekcia sa pripravuje. Hodnotenia kampaní budeme zverejňovať postupne.',
            'Section is being prepared',
        ],
        noAssets: [
            'Nie sú dostupné majetkové priznania pre túto stranu.',
            'No asset declarations available for this party',
        ],
        noData: [
            'Nie je dostupné hodnotenie kampane pre túto stranu.',
            'Campaign assessment for this party is not available.',
        ],
        references: ['Referencie', 'References'],
        transparency: {
            [atc.good]: ['transparentná kampaň', 'Transparent campaign'],
            [atc.average]: ['kampaň s výhradami', 'Campaign with reservations'],
            [atc.bad]: ['netransparentná kampaň', 'Non-transparent campaign'],
            [atc.unknown]: [
                'nedostatok dát / nehodnotené',
                'Lack of data / not evaluated',
            ],
        },
        transparencyShort: {
            [atc.good]: ['transparentná', 'Transparent'],
            [atc.average]: ['s výhradami', 'With reservations'],
            [atc.bad]: ['netransparentná', 'Non-transparent'],
            [atc.unknown]: ['N/A'],
        },
        disclaimer: [
            'Do hodnotenia transparentnosti prezidentských kandidátov bolo zaradených šesť kampaní, ktorých celkové výdavky ku dňu hodnotenia (12.3.) prekročili minimálnu hranicu 20-tisíc eur. Kampane zvyšných piatich kandidátov nebolo možné kvôli ich nízkej intenzite adekvátne zhodnotiť a porovnať.',
            'We evaluated 6 campaigns whose total expenses by the date of evaluation (March 12th) exceeded € 20,000. We were not able to evaluate campaigns of the remaining 5 candidates properly due to low intensity.',
        ],
    },
    assetDeclarations: {
        assets: ['Majetky', 'Assets'],
        extendedReport: [
            'Rozšírené majetkové priznanie',
            'Extended asset declaration',
        ],
        extendedReports: [
            'Rozšírené majetkové priznania',
            'Extended asset declarations',
        ],
        back: ['Späť na majetkové priznania', 'Return to asset declarations'],
        dataDictionaryDisclaimer: [
            'Viac informácií o dátach a metodike nájdete na stránke ',
            'For more information about data and methodology, please visit our ',
        ],
        dataDictionary: [
            'Dátový slovník a metadáta',
            'Data dictionary and metadata',
        ],
        dataDictionaryLabels: {
            primary: ['Základný prehľad', 'Primary Overview'],
            dataset: ['Dátový súbor:', 'Dataset:'],
            source: ['Zdroj:', 'Source:'],
            sourceUrl: ['Odkaz na zdroj:', 'Source URL:'],
            desc: ['Popis:', 'Description:'],
            legis: ['Súvisiaca legislatíva:', 'Related legislation:'],
            period: ['Pokryté obdobie:', 'Period covered:'],
            geo: ['Geografický rozsah:', 'Geographical scope:'],
            notes: ['Poznámky/Obmedzenia:', 'Notes/Limitations:'],
            links: ['Odkazy:', 'Links:'],
            rawBtn: [
                'Stiahnuť surové dáta (JSON)',
                'Download Raw JSON Dataset',
            ],
            metaBtn: ['Stiahnuť metadáta (JSON)', 'Download Metadata JSON'],
            secTable: ['Premenné', 'Variables'],
            vName: ['Názov premennej', 'Variable Name'],
            vType: ['Dátový typ', 'Data Type'],
            vDesc: ['Popis premennej', 'Variable Description'],
            vNotes: ['Poznámky/Obmedzenia', 'Notes/Limitations'],
            vSource: ['Zdroj', 'Source'],
            rfTitle: ['Indikátory rizika (Red flags)', 'Red flag Indicators'],
            rfName: ['Riziko (Krátky názov)', 'Red Flag (Short name)'],
            descText: [
                'Tento dátový slovník slúži na zabezpečenie transparentnosti, porovnateľnosti a prístupnosti datasetu majetkových priznaní pre novinárov, výskumníkov a občanov.',
                'This data dictionary is provided to make the Asset Declarations dataset transparent, comparable, and user-friendly for journalists, researchers, and citizens.',
            ],
            sourceLink: ['Pôvodný zdroj dát NRSR', 'Original NRSR Data Source'],
        },
        columns: {
            [ac.name]: ['Meno', 'Name'],
            [ac.function]: ['Funkcie', 'Functions'],
            [ac.years]: ['Roky', 'Years'],
        },
        declarationsByYear: ['Priznania podľa rokov', 'Declarations by year'],
        navTitle: ['Majetkové priznania', 'Asset declarations'],
        pageTitle: ['Majetkové priznania', 'Asset Declarations'],
        subtitle: [
            'Prehľad majetkových priznaní verejných funkcionárov',
            "Overview of public officials' asset declarations",
        ],
        searchPlaceholder: ['Meno, funkcia…', 'Name, function…'],
        advancedSearch: [
            'Viac výsledkov a podrobné vyhľadávanie majetkových priznaní',
            'More results & advanced asset declarations search',
        ],
        declarationsCount: ['%i priznaní', '%i declarations'],
        noData: [
            'Neboli nájdené žiadne majetkové priznania.',
            'No asset declarations found.',
        ],
        noOfficialFound: [
            'Hľadanému výrazu nezodpovedá žiaden funkcionár.',
            'No public official found matching the search query.',
        ],
        yearsDisclaimer: [
            'Prehľad vývoja deklarovaných príjmov funkcionára (v EUR)',
            "Development of official's declared incomes (in EUR)",
        ],
        filters: {
            search: ['Vyhľadávanie', 'Search'],
            years: ['Roky', 'Years'],
        },

        public_function: ['Verejná funkcia', 'Public function'],
        employee: ['Zamestnanie', 'Employment'],
        business: ['Podnikanie', 'Business'],
        other_functions: ['Iné funkcie', 'Other functions'],
        real_estates: ['Nehnuteľný majetok', 'Real estate'],
        movable: ['Hnuteľný majetok', 'Movable property'],
        property_rights: ['Majetkové práva', 'Property rights / assets'],
        credits: ['Záväzky', 'Credits / liabilities'],
        use_real_estates: ['Užívanie nehnuteľnosti', 'Use of real estate'],
        use_movable: ['Užívanie hnuteľnosti', 'Use of movable property'],
        donations: ['Prijaté dary', 'Donations received'],

        income_function: [
            'Príjem z výkonu verejnej funkcie',
            'Income from public office',
        ],
        income_other: ['Iné príjmy', 'Other income'],
        income_total: ['Príjmy spolu', 'Total income'],

        reported_on_start: ['Oznámenie podané', 'Declaration type'],
        reported_on_start_true: [
            'k dňu ujatia sa výkonu verejnej funkcie',
            'as of taking office',
        ],
        reported_on_start_false: [
            'za predchádzajúci kalendárny rok',
            'for the previous calendar year',
        ],

        function_condition: [
            'Splnenie podmienok (čl. 4 ods. 1 a 2)',
            'Compliance with conditions',
        ],
        function_condition_true: ['Áno', 'Yes'],
        function_condition_false: ['Nie', 'No'],

        redFlags: {
            switchLabel: [
                'Zobraziť rozdiely oproti predošlému roku',
                'Show differences from previous year',
            ],
            tooltipChanged: [
                'Zmena oproti predošlému roku',
                'Change from previous year',
            ],
            tooltipUnchanged: [
                'Bez zmeny oproti predošlému roku',
                'No change from previous year',
            ],
            dictionaryRowName: [
                'Zmena položky majetkového priznania oproti predošlému roku',
                'Change in an asset declaration item vs. previous year',
            ],
            dictionaryRowDesc: [
                'Ak sa text niektorej položky v tabuľke „Majetky“ oproti predošlému priznaniu funkcionára zmenil, riadok označíme touto ikonou; porovnanie zámerne ignoruje veľkosť písmen, diakritiku, interpunkciu a poradie slov, keďže priznania sa vypĺňajú ručne. Zmena sama osebe neznamená pochybenie - iba upozorňuje, že text je iný než v predchádzajúcom roku.',
                'If the text of an item in the "Assets" table differs from the official\'s previous declaration, the row is marked with this icon; the comparison deliberately ignores case, accents, punctuation and word order, since declarations are filled in by hand. A change does not by itself indicate wrongdoing - it only flags that the text differs from last year.',
            ],
        },
    },
    campaignDonorsLink: [
        'Zoznam darcov kampane Rande s demokraciou',
        'List of Rande s demokraciou campaign donors',
    ],
    campaignDonorsPage: {
        title: [
            'Darcovia a darkyne kampane Rande s demokraciou',
            'Donors of the Rande s demokraciou campaign',
        ],
        intro: [
            'Podstránka „Samosprávne voľby 2026” vznikla aj vďaka podpore 117 darcov a darkýň v rámci kampane Rande s demokraciou. Mená niektorých uvádzame so súhlasom nižšie. Všetkým za podporu ďakujeme!',
            'The "Municipal Elections 2026" section was also made possible thanks to 117 donors within the Rande s demokraciou campaign. Below we list the names of some of them, with their consent. We thank everyone for their support!',
        ],
    },
    campaigns: {
        all: [
            'Výdavky a príjmy všetkých kandidátov',
            'Income and spending of all candidates',
        ],
        allDonors: [
            'Počet unikátnych darcov na kandidáta',
            'Number of unique donors per candidate',
        ],
    },
    candidate: {
        disclaimerCandidate: [
            'Kandidát(ka), ktorý(á) na financovanie kampane využíva stranícky účet, viacero účtov alebo účet nemá a vizualizáciu príjmov a výdavkov preto nie je možné zobraziť.',
            'A candidate who uses a party account, multiple accounts, or does not have an account for campaign financing, and therefore their income and spending visualization cannot be displayed.',
        ],
        disclaimerParties: [
            'Zoznam ďalších kandidátov, ktorí na financovanie kampaní využívajú stranícke účty, viacero účtov alebo účty nemajú a vizualizáciu ich príjmov a výdavkov preto nie je možné zobraziť. Podrobnosti nájdete po rozkliknutí mena kandidáta. Kandidátov postupne dopĺňame.',
            "List of other candidates who use party accounts, multiple accounts, or do not have accounts for campaign financing, and therefore their income and spending visualization cannot be displayed. Details can be found by clicking on the candidate's name. Candidates are being added gradually.",
        ],
        region: ['Kraj', 'Region'],
        balance: ['Bilancia', 'Balance'],
        name: ['Meno', 'Name'],
        numIncoming: ['Počet príjmov', 'Number of incomes'],
        numOutgoing: ['Počet výdavkov', 'Number of expenses'],
        partyAccount: ['Stranícky účet', 'Party account'],
        partyAccounts: ['Stranícke účty', 'Party accounts'],
        supportingParties: ['Podpora strán', 'Party support'],
        independentCandidate: ['nezávislý kandidát', 'independent candidate'],
    },
    charts: {
        amount: ['Suma', 'Amount'],
        companies: ['Top 10 firiem', 'Top 10 companies'],
        companiesTitle: [
            'Rebríček firiem podľa výšky darov a pôžičiek',
            'Companies ranking by donations and loans amount',
        ],
        companiesDisclaimer: [
            'Súčet príspevkov od firiem v rokoch 2002 - %i. Rebríček neobsahuje bankové úvery.',
            'Sum of donations from companies in the years 2002 - %i. Ranking excludes bank credits.',
        ],
        demographyTitle: [
            'Demografické rozloženie darcov',
            'Demographics structure of donors',
        ],
        gendersTitle: [
            'Výška darov podľa pohlavia',
            'Donations amount by gender',
        ],
        gendersUniqueTitle: [
            'Počet darcov podľa pohlavia',
            'Donors amount by gender',
        ],
        incoming: ['Príjmy', 'Incomes'],
        navTitle: ['Grafy', 'Charts'],
        pageTitle: ['Grafy\na súhrny', 'Stats\n& Charts'],
        outgoing: ['Výdavky', 'Expenses'],
        regionsDisclaimer: [
            'Súčet príspevkov od darcov v kraji rokoch 2002 - %i.',
            'Sum of donations from donors in the region in years 2002 - %i.',
        ],
        regionsTitle: [
            'Výška darov podľa krajov',
            'Sum of donations in each region',
        ],
        regionsUniqueTitle: [
            'Unikátni darcovia v krajoch',
            'Unique donors in each region',
        ],
        showMore: ['Ďalšie grafy a štatistiky', 'More charts & statistics'],
        yearsDisclaimer: [
            'Súčet darov a úverov v jednotlivých rokoch.',
            'Sum of donations and credits in each year.',
        ],
        yearsTitle: ['Výška darov podľa rokov', 'Sum of donations by year'],
        sum: ['Spolu', 'Total'],
        title: ['Grafy', 'Charts'],
        unknownRegion: ['Nezistený', 'Unknown'],
        regionsSubtitle: [
            'Kumulatívne hodnoty za župné aj miestne voľby.',
            'Cumulative values for regional and local elections.',
        ],
        partiesTitle: ['Stranícke kampane', 'Party campaigns'],
        candidatesTitle: [
            'Výdavky a príjmy jednotlivých kandidátov',
            'Income and spending of individual candidates',
        ],
        showAll: ['Zobraziť všetkých', 'Show all'],
        top10DonorsTitle: [
            'Top 10 kandidátov s najvyšším počtom unikátnych darcov',
            'Top 10 candidates with the highest number of unique donors',
        ],
        Top10SpendingTitle: [
            'Top 10 kampaní kandidátov na primátorov a županov podľa výdavkov a príjmov',
            'Top 10 campaigns of mayoral and regional candidates by spending and income',
        ],
        weeklySpendingTitle: [
            'Vývoj výdavkov na kampaň',
            'Campaign spending development',
        ],
        weeklySpendingSeries: [
            'Výdavky kandidátov a strán spolu',
            'Total candidate and party spending',
        ],
        weeklySpendingPreviousElections: ['Voľby 2022', '2022 elections'],
        allCampaignsTitle: [
            'Výdavky a príjmy všetkých kandidátov',
            'Income and spending of all candidates',
        ],
        allDonorsTitle: [
            'Počet unikátnych darcov na kandidáta',
            'Number of unique donors per candidate',
        ],
        partyCandidatesTitle: [
            'Kandidáti bez transparentného účtu a stranícki kandidáti',
            'Candidates without transparent accounts and party candidates',
        ],
        campaignsPageTitle: [
            'Zoznam všetkých kandidátov',
            'List of all candidates',
        ],
        showAllCandidates: [
            'Zobraziť všetkých kandidátov',
            'Show all candidates',
        ],
        showMoreCandidatesRegion: [
            'Zobraziť ďalších kandidátov v kraji',
            'Show more candidates in the region',
        ],
        campaign: ['Kampaň', 'Campaign'],
        disclaimer: [
            'Grafy obsahujú dáta z transparentných účtov, očistené o vrátené platby.',
            'Graphs contains data from transparent accounts net of return payments.',
        ],
        disclaimerClick: [
            'Po kliknutí na názov strany sa rozbalia podrobnosti.',
            'Click the party name for details.',
        ],
        finalReport: {
            disclaimer: [
                'Grafy obsahujú dáta zo záverečných správ politických strán.',
                'Graphs contains data from parties final reports.',
            ],
            title: [
                'Top 10 kampaní podľa záverečných správ',
                'Top 10 campaigns by final reports',
            ],
        },
        precampaign: ['Predkampaň', 'Precampaign'],
        top10: [
            'Top 10 kampaní podľa výdavkov a príjmov',
            'Top 10 campaigns by incomes and spendings',
        ],
        uniqeDonors: ['Počet unikátnych darcov', 'Number of unique donors'],
        updated: ['Naposledy aktualizované', 'Last updated on'],
        uniqueDonors: ['Počet unikátnych darcov', 'Number of unique donors'],
    },
    contact: ['Kontakt', 'Contact'],
    cookies: {
        accept: ['Prijať všetky', 'Accept all'],
        about: [
            'Táto webová stránka používa cookies, aby vám priniesla čo najlepší online zážitok.',
            'This website uses cookies to bring you the best online experience.',
        ],
        optional: ['Voliteľné cookies', 'Optional Cookies'],
        reject: ['Odmietnuť všetky', 'Reject all'],
        selected: ['Potvrdiť výber', 'Accept selected'],
        settings: ['Nastavenia cookies', 'Cookies settings'],
        types: {
            analytics: ['Analytické cookies', 'Analytics'],
            functional: ['Funkčné cookies', 'Functional'],
            necessary: ['Nevyhnutné cookies', 'Necessary'],
        },
    },
    donate: {
        buttonShort: ['Darujte', 'Donate'],
        buttonLong: [
            'Darujte na kontrolu volieb',
            'Donate for elections monitoring',
        ],
        modalTitle: [
            'Nenechajme voľby bez kontroly!',
            `Don't let the elections without watch!`,
        ],
        modalText: [
            'Darujte už od 20 €, aby sme ustrážili férovosť volieb.\nĎakujeme.',
            'Donate from 20 € to support elections transparency.\nThank you.',
        ],
    },
    donations: {
        allDonations: ['Jednotlivé príspevky', 'Donations'],
        columns: {
            [dc.party]: ['Strana', 'Party'],
            [dc.date]: ['Dátum', 'Date'],
            [dc.entity]: ['Typ darcu', 'Donor type'],
            [dc.name]: ['Meno / Názov firmy', 'Person / Company name'],
            [dc.address]: ['Miesto pobytu', 'Address'],
            [dc.type]: ['Typ príjmu', 'Income type'],
            [dc.subtype]: ['Typ plnenia', 'Type of fulfillment'],
            [dc.amount]: ['Výška príspevku', 'Amount'],
            [dc.source]: ['Zdroj', 'Source'],
            [dc.notes]: ['Poznámka', 'Note'],
            [dc.gender]: ['Pohlavie', 'Gender'],
            [dc.region]: ['Kraj', 'Region'],
            [dc.flag]: ['Mimoriadny príznak', 'Risk indicator'],
            companyLocation: ['Sídlo', 'Location'],
            companyName: ['Obchodné meno', 'Business name'],
        },
        credits: ['Úvery a pôžičky', 'Credits & loans'],
        disclaimer: [
            'Zdroj: Výročné správy politických strán 2002 - %i',
            'Source: Annual reports of political parties 2002 - %i',
        ],
        disclaimerNoCredits: [
            'Zdroj: Výročné správy politických strán 2002 - %i, neobsahuje úvery a pôžičky',
            'Source: Annual reports of political parties 2002 - %i, excludes credits & loans',
        ],
        donorInfo: ['Údaje o darcovi', 'Donor details'],
        dac: ['Dary, úvery a pôžičky', 'Donations, credits & loans'],
        donations: ['Dary', 'Donations'],
        entities: [
            ['Fyzická osoba', 'Firma'],
            ['Person', 'Company'],
        ],
        filters: {
            button: ['Filtre', 'Filters'],
            from: ['Od', 'From'],
            search: ['Hľadaný výraz', 'Search query'],
            to: ['Do', 'To'],
        },
        flags: [
            [
                'žiadne',
                'veľký dar', // 1
                'veľká pôžička', // 2
                'vysoké bezodplatné plnenie', // 3
            ],
            [
                'None',
                'Large donation', // 1
                'Large loan', // 2
                'Large in-kind contributions', // 3
            ],
        ],
        flagsAggregated: [
            [
                'žiadne',
                'veľké dary súhrnne', // 1
                'veľké pôžičky súhrnne', // 2
                'vysoké súhrnné bezodplatné plnenie', // 3
            ],
            [
                'None',
                'Cummulative large donations', // 1
                'Cummulative large loans', // 2
                'Cummulative large in-kind contributionss', // 3
            ],
        ],
        learnMore: ['Zistiť viac o darcoch', 'Find out more about donors'],
        navTitle: ['Knižnica darcov', 'Donors database'],
        navTitleShort: ['Darcovia', 'Donors'],
        noData: [
            'Pre túto stranu sme doposiaľ nespracovali dáta o darcoch z výročných správ.',
            `Donors data haven't been analysed for this party yet.`,
        ],
        pageTitle: [
            'Vyhľadávanie\nv knižnici darcov',
            'Search\nin donors database',
        ],
        search: {
            advanced: [
                'Viac výsledkov a podrobné vyhľadávanie darcov',
                'More results & advanced donors search',
            ],
            noDonations: [
                'Zvoleným filtrom nevyhovujú žiadne príspevky.',
                'There are no items matching the selected filters.',
            ],
            noDonors: [
                'Hľadanému výrazu nezodpovedá žiaden donor. Skúste podrobné vyhľadávanie',
                'No donor found, please try the Advanced search',
            ],
            placeholder: [
                'Zadajte meno donora, názov účtu alebo strany…',
                'Enter donor, account or party name…',
            ],
            title: [
                'Vyhľadávanie v knižnici darcov, transparentných účtoch a kampaniach',
                'Search in donors database, transparent accounts & campaigns',
            ],
        },
        settings: {
            button: ['Nastavenia', 'Settings'],
            columns: ['Voliteľné stĺpce', 'Optional columns'],
            rows: ['Počet riadkov', 'Number of rows'],
        },
        top10donors: [
            'Top 10 darcov (iba dary a členské)',
            'Top 10 donors (donations & membership contributions only)',
        ],
        top10sponsors: [
            'Top 10 sponzorov (vrátane pôžičiek)',
            'Top 10 sponsors (includes loans)',
        ],
        topParties: [
            'Rebríček politických strán podľa výšky neštátnych príjmov',
            'Political parties ranking by non-government incomes',
        ],
        topPartiesDisclaimer: [
            'Súčet príspevkov od darcov v rokoch 2002 - %i.',
            'Sum of donations from donors in the years 2002 - %i.',
        ],
        totalDisclaimer: [
            'Súčet príspevkov od darcov všetkých strán v rokoch 2002 - %i.',
            'Sum of donations from donors to all political parties in the years 2002 - %i.',
        ],
        totalDisclaimerParty: [
            'Súčet príspevkov od individuálnych darcov strany v rokoch 2002 - %i.',
            'Sum of donations from individual donors of political party in the years 2002 - %i.',
        ],
        types: [
            [
                '',
                'bezodplatné plnenie', // 1
                'členský príspevok', // 2
                'finančný dar', // 3
                'nepeňažný dar', // 4
                'pôžička', // 5
                'úver', // 6
                'zmluvné dojednanie', // 7
            ],
            [
                '',
                'In-kind contribution', // 1
                'Membership contribution', // 2
                'Financial donation', // 3
                'Non-financial donation', // 4
                'Loan', // 5
                'Credit', // 6
                'Contractual donation', // 7
            ],
        ],
        typesPlural: [
            [
                '',
                'bezodplatné plnenia', // 1
                'členské príspevky', // 2
                'finančné dary', // 3
                'nepeňažné dary', // 4
                'pôžičky', // 5
                'úvery', // 6
                'zmluvné dojednania', // 7
            ],
            [
                '',
                'In-kind contributions', // 1
                'Membership contributions', // 2
                'Financial donations', // 3
                'Non-financial donations', // 4
                'Loans', // 5
                'Credits', // 6
                'Contractual donations', // 7
            ],
        ],
        uniqueDonors: [
            'Počet unikátnych darcov a veriteľov',
            'Amount of unique donors & creditors',
        ],
        uniqueDonorsDisclaimer: [
            'Unikátni darcovia a veritelia všetkých strán v rokoch 2002 - %i.',
            'Unique donors & creditors of political parties in the years 2002 - %i.',
        ],
    },
    donor: {
        amount: ['Suma príspevkov', 'Sum of donations'],
        flags: [
            'Kumulatívne mimoriadne príznaky',
            'Cummulative risk indicators',
        ],
        pageTitle: ['Darca', 'Donor'],
        parties: ['Podporené strany', 'Supported parties'],
    },
    download: ['Stiahnuť', 'Download'],
    elections: {
        [el.p19]: ['Prezidentské\nvoľby 2019', 'President\nelections 2019'],
        [el.n20]: ['Parlamentné\nvoľby 2020', 'Parliamentary\nelections 2020'],
        [el.s22]: ['Samosprávne\nvoľby 2022', 'Municipal\nelections 2022'],
        [el.n23]: ['Parlamentné\nvoľby 2023', 'Parliamentary\nelections 2023'],
        [el.e24]: ['Európske\nvoľby 2024', 'European\nelections 2024'],
        [el.p24]: ['Prezidentské\nvoľby 2024', 'President\nelections 2024'],
        [el.s26]: ['Samosprávne\nvoľby 2026', 'Municipal\nelections 2026'],
        municipalTypes: {
            [mt.regional]: ['Župné voľby', 'Regional elections'],
            [mt.local]: ['Miestne voľby', 'Local elections'],
        },
        over: ['Voľby sa skončili', 'Elections ended'],
        timeTillstart: [
            'Zostávajúci čas do volieb',
            'Countdown to elections start',
        ],
        timeTillend: [
            'Zostávajúci čas do konca volieb',
            'Time to elections end',
        ],
        title: ['Voľby', 'Elections'],
        types: {
            e: ['Európske voľby', 'European elections'],
            n: ['Parlamentné voľby', 'Parliamentary elections'],
            p: ['Prezidentské voľby', 'President elections'],
            r: ['Samosprávne voľby', 'Municipal elections'],
        },
        account: ['Transparentný účet', 'Transparent account'],
        date: ['Dátum konania volieb', 'Elections date'],
    },
    errors: {
        loading: [
            'Chyba pri načítaní dát. Prosím načítajte stránku znovu.',
            'Data loading error. Please reload the page.',
        ],
        processing: [
            'Chyba pri spracovaní dát. Prosím načítajte stránku znovu.',
            'Data processing error. Please reload the page.',
        ],
    },
    fbFeed: [
        'Pre zobrazenie facebook vlákna je potrebné prijať ukladanie Funkčných cookies v Nastaveniach cookies',
        'Please accept Functional Cookies in Cookies Settings in order to show Facebook feed',
    ],
    finalReport: ['Záverečná správa', 'Final report'],
    followUs: ['Sledujte nás', 'Follow us'],
    funding: {
        learnMore: [
            'Zistiť viac o financovaní',
            'Find out more about subsidies',
        ],
        navTitle: ['Financovanie', 'Funding'],
        overview: ['Prehľad', 'Overview'],
        pageTitle: [
            'Financovanie\npolitických strán',
            'Political\nparties funding',
        ],
        partiesTotal: [
            'Top %i politických strán podľa príjmov',
            'Top %i political parties by subsidies',
        ],
        partiesTotalAll: [
            'Rebríček politických strán podľa príjmov',
            'Political parties ranking by subsidies',
        ],
        partiesTotalDisclaimer: [
            'Príjmy politických strán zo súkromných a štátnych zdrojov od %i. do %i. volebného obdobia (%i - %i). Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'Incomes of political parties from donations and government subsidies between election periods no. %i & %i (%i - %i). In current election period we show estimate of future government subsidies.',
        ],
        sourcesDisclaimer: [
            'Pomer príjmov všetkých politických strán medzi súkromnými a štátnymi zdrojmi od %i. do %i. volebného obdobia (%i - %i). Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'All parties incomes distribution between dontations and government subsidies between election periods no. %i & %i (%i - %i). In current election period we show estimate of future government subsidies.',
        ],
        sourcesDisclaimerParty: [
            'Pomer príjmov medzi súkromnými a štátnymi zdrojmi strany od %i. do %i. volebného obdobia (%i - %i). Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'Party incomes distribution between dontations and government subsidies between election periods no. %i & %i (%i - %i). In current election period we show estimate of future government subsidies.',
        ],
        sourcesTitle: ['Zdroje financovania', 'Funding sources'],
    },
    gender: {
        M: ['Muž', 'Male'],
        F: ['Žena', 'Female'],
        firma: ['Firma', 'Company'],
    },
    genders: {
        M: ['Muži', 'Male'],
        F: ['Ženy', 'Female'],
        firma: ['Firmy', 'Companies'],
    },
    government: {
        [gst.SUBSIDY_MANDATE]: {
            short: ['Mandát', 'Mandate'],
            long: ['Príspevky na mandát', 'Mandate subsidy'],
            est: ['Mandát (odhad)', 'Mandate (estimate)'],
            estLong: [
                'Mandát (odhad budúcich príspevkov)',
                'Mandate (estimate of future subsidies)',
            ],
        },
        [gst.SUBSIDY_OPERATION]: {
            short: ['Činnosť', 'Operations'],
            long: ['Príspevky na činnosť', 'Operations subsidy'],
            est: ['Činnosť (odhad)', 'Operations (estimate)'],
            estLong: [
                'Činnosť (odhad budúcich príspevkov)',
                'Operations (estimate of future subsidies)',
            ],
        },
        [gst.SUBSIDY_VOTES]: {
            short: ['Hlasy', 'Votes'],
            long: ['Príspevky za hlasy', 'Subsidy for votes'],
            est: ['Hlasy (odhad)', 'Votes (estimate)'],
            estLong: [
                'Hlasy (odhad budúcich príspevkov)',
                'Votes (estimate of future subsidies)',
            ],
        },
        electionPeriod: [
            'Volebné obdobie č. %i (%i - %i)',
            'Election period no. %i (%i - %i)',
        ],
        electionPeriods: ['Volebné obdobia', 'Election periods'],
        epTotal: ['Suma príspevkov', 'Sum of subsidies'],
        epTotalDisclaimer: [
            'Súčet príspevkov vyplatených všetkým stranám vo volebnom období.',
            'Sum of subsidies paid to all parties in the election period.',
        ],
        epTotalDisclaimerParty: [
            'Súčet príspevkov vyplatených strane vo volebnom období.',
            'Sum of subsidies paid to the party in the election period.',
        ],
        estimate: ['Št. príspevky (odhad)', 'Gov. subsidies (estimate)'],
        learnMore: [
            'Zistiť viac o štátnych príspevkoch',
            'Find out more about government subsidies',
        ],
        navTitle: ['Štátne príspevky', 'Government subsidies'],
        navTitleShort: ['Štát', 'Government'],
        pageTitle: [
            'Financovanie\nzo štátnych príspevkov',
            'Government subsidies',
        ],
        partiesTotal: [
            'Top %i politických strán financovaných zo štátnych príspevkov',
            'Top %i political parties funded by government subsidies',
        ],
        partiesTotalAll: [
            'Rebríček politických strán podľa výšky štátnych príspevkov',
            'Ranking of political parties by government subsidies',
        ],
        partiesTotalDisclaimer: [
            'Súhrnný objem príspevkov zo štátneho rozpočtu vyplatených jednotlivým politickým stranám od %i. do %i. volebného obdobia (%i - %i). Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'Aggregated amount of subsidies paid by the government to the particular political party between election periods no. %i & %i (%i - %i). In current election period we show estimate of future government subsidies.',
        ],
        partiesTotalPeriod: [
            'Rozdelenie príspevkov medzi politické strany',
            'Distribution of subsidies between political parties',
        ],
        partiesTotalPeriodDisclaimer: [
            'Súhrnný objem príspevkov vyplatených jednotlivým politickým stranám za celé volebné obdobie.',
            'Aggregated amount of subsidies paid to the particular political party in the election period.',
        ],
        subsidyTypes: ['Druhy príspevkov', 'Types of subsidies'],
        totalDisclaimer: [
            'Súčet štátnych príspevkov vyplatených všetkým politickým stranám od %i. do %i. volebného obdobia.',
            'Sum of government subsidies paid to all political parties between election periods no. %i & %i.',
        ],
        totalDisclaimerParty: [
            'Súčet štátnych príspevkov vyplatených politickej strane od %i. do %i. volebného obdobia.',
            'Sum of government subsidies paid to the political party between election periods no. %i & %i.',
        ],
        votePrice: ['Cena jedného hlasu', 'Single vote price'],
        votePriceDisclaimer: [
            '1 % z priemernej mesačnej mzdy za rok %i',
            '1 % of average monthly salary in year %i.',
        ],
        votePriceDisclaimerOld: [
            '60 SKK / 1,99 € za 1 hlas (do roku 2006 alebo konca 3. volebného obdobia)',
            '60 SKK / €1.99 per 1 vote (until 2006 or end of 3rd election period)',
        ],
        yearsDisclaimer: [
            'Súčet štátnych príspevkov vyplácaných všetkým politickým stranám v jednotlivých kalendárnych rokoch volebného obdobia (odhad na základe počtu mesiacov volebného obdobia v danom roku).',
            'Sum of government subsidies paid to all political parties in the particular year of the election period (estimate based on amount of months in the election period).',
        ],
        yearsDisclaimerAll: [
            'Súčet štátnych príspevkov vyplatených všetkým politickým stranám v jednotlivých kalendárnych rokoch od %i. do %i. volebného obdobia. Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'Sum of government subsidies paid to all political parties in the particular year between election periods no. %i & %i. In current election period we show estimate of future government subsidies.',
        ],
        yearsDisclaimerParty: [
            'Súčet štátnych príspevkov vyplatených politickej strane v jednotlivých kalendárnych rokoch volebného obdobia.',
            'Sum of government subsidies paid to the party in the particular year of the election period.',
        ],
        yearsDisclaimerPartyAll: [
            'Súčet štátnych príspevkov vyplatených politickej strane v jednotlivých kalendárnych rokoch od %i. do %i. volebného obdobia. Za aktuálne volebné obdobie uvádzame odhad budúcich štátnych príspevkov.',
            'Sum of government subsidies paid to the party in the particular year between election periods no. %i & %i. In current election period we show estimate of future government subsidies.',
        ],
        yearsTitle: ['Príspevky po rokoch', 'Subsidies by years'],
    },
    home: {
        navTitle: ['Monitoring volieb', 'Elections Monitoring'],
        pageTitle: [
            'Monitoring volebných\nkampaní a financovania strán',
            'Monitoring of elections campaigns and political parties funding',
        ],
    },
    learnMore: ['Zistiť viac', 'Learn more'],
    lastUpdate: ['Naposledy aktualizované', 'Last updated on'],
    municipality: ['Samospráva', 'Municipality'],
    news: {
        fundingTitle: ['Novinky vo financovaní', 'Funding News'],
        latest: ['Najnovšie aktuality', 'Latest News (Slovak only)'],
        navTitle: ['Aktuality', 'News'],
        noData: ['Neboli nájdené žiadne články.', 'No articles found.'],
        pageTitle: ['Aktuality', 'News\n(Slovak only)'],
        title: ['Aktuality', 'News'],
    },
    newsletter: {
        title: ['Newsletter'],
        subscribe: ['Prihlásiť sa na newsletter', 'Subscribe to Newsletter'],
    },
    parties: {
        allDisclaimer: [
            'Abecedný zoznam strán a koalícií, pre ktoré sú dostupné dáta o financovaní zo štátneho rozpočtu alebo máme spracované dáta o darcoch v knižnici darcov.',
            'Parties & coalitions with available data of government subsidies or with processed donor database. The list is sorted alphabetically.',
        ],
        coalition: ['Koalícia', 'Coalition'],
        coalitionMembers: [
            'Zloženie koalície v %i. volebnom období',
            'Coalition members in election period no. %i',
        ],
        navTitle: ['Strany', 'Parties'],
        pageTitle: ['Strany a koalície', 'Parties & coalitions'],
        party: ['Strana', 'Party'],
        assets: ['Majetkové priznania', 'Assets declarations'],
        candidatesLists: ['Kandidátne listiny', 'Candidates lists'],
        list: [
            'Abecedný zoznam všetkých subjektov s transparentným účtom.',
            'All political parties with transparent account sorted alphabetically.',
        ],
        noParty: [
            'Hľadanému výrazu nezodpovedá žiadna zo strán, ktoré kandidujú v parlamentných voľbách 2023.',
            'No party in 2023 elections matches the search query.',
        ],
        candidatesList: ['Kandidátna listina', 'Candidates list'],
        extendedAssets: [
            'Rozšírené majetkové priznanie lídra',
            'Extended assets declaration of leader',
        ],
        info: ['Informácie o kampani', 'Campaign details'],
        funding: ['Účet', 'Account'],
        monitoring: [
            'Monitorujeme tieto strany',
            'We monitor the following parties',
        ],
        noResults: [
            'Hľadanému výrazu nezodpovedá žiadna strana.',
            'No party matches the search query.',
        ],
        overview: ['Prehľad', 'Overview'],
    },
    party: {
        supportedCandidates: ['Podporení kandidáti', 'Supported Candidates'],
        extendedAssets: [
            'Rozšírené majetkové priznanie lídra',
            'Extended assets declaration of leader',
        ],
        candidatesList: ['Kandidátna listina', 'Candidates list'],
        funding: ['Účet', 'Account'],
        info: ['Informácie o kampani', 'Campaign details'],
        overview: ['Prehľad', 'Overview'],
        title: ['Strana / koalícia', 'Party / coalition'],
    },
    privacy: ['Ochrana súkromia', 'Privacy Policy'],
    readMore: ['Čítať ďalej…', 'Read more…'],
    regions: {
        BA: ['Bratislavský', 'Bratislava'],
        BB: ['Banskobystrický', 'Banská Bystrica'],
        KE: ['Košický', 'Košice'],
        NR: ['Nitriansky', 'Nitra'],
        PO: ['Prešovský', 'Prešov'],
        TN: ['Trenčiansky', 'Trenčín'],
        TT: ['Trnavský', 'Trnava'],
        ZA: ['Žilinský', 'Žilina'],
    },
    regionRaces: {
        heroTitle: ['Hlavné súboje v kraji', 'Main races in the region'],
        regionalRace: [
            'Voľby predsedu samosprávneho kraja',
            'Regional governor election',
        ],
        cityRace: ['Krajské mesto', 'Regional capital'],
        otherRaces: [
            'Súboje v ďalších samosprávach',
            'Races in other municipalities',
        ],
        municipalityDetail: ['Detail samosprávy', 'Municipality detail'],
        incumbent: {
            regional: ['Úradujúci župan', 'Incumbent governor'],
            city: ['Úradujúci primátor', 'Incumbent mayor'],
            local: ['Úradujúci starosta / primátor', 'Incumbent mayor'],
        },
        notRunning: ['nekandiduje', 'not running'],
        withdrawn: ['Kandidát(ka) odstúpil(a)', 'The candidate has withdrawn'],
        withdrawnDisclaimer: [
            'Kandidát(ka) z volieb odstúpil(a). Výdavky na kampaň do odstúpenia v prehľade ponechávame.',
            'The candidate has withdrawn from the election. Campaign spending up to the withdrawal remains in the overview.',
        ],
        elected: ['Zvolený(á) kandidát(ka)', 'Elected candidate'],
        electedDisclaimer: [
            'Kandidát(ka) bol(a) vo voľbách zvolený(á).',
            'The candidate has been elected.',
        ],
        challengers: ['Vyzývatelia', 'Challengers'],
        candidates: ['Kandidáti', 'Candidates'],
        noChallengers: [
            'Úradujúci kandidát nemá v týchto voľbách vyzývateľov.',
            'The incumbent has no challengers in these elections.',
        ],
        spending: [
            'Aktuálna veľkosť výdavkov v kampani',
            'Current campaign spending',
        ],
        onPartyAccounts: ['na straníckych účtoch', 'on party accounts'],
        campaignRating: ['Hodnotenie kampane', 'Campaign rating'],
        comingSoon: ['Pripravujeme', 'Coming soon'],
        evaluationLink: [
            'Zobraziť hodnotenie transparentnosti kampane',
            'Show the campaign transparency assessment',
        ],
        selfGovRating: [
            'Hodnotenie transparentnosti samosprávy',
            'Municipality transparency rating',
        ],
        ranking: ['%d. miesto z %d', 'rank %d of %d'],
        rankingLink: [
            'Zobraziť rebríček transparentnosti samospráv',
            'Show the self-government transparency ranking',
        ],
        notRated: ['Nehodnotené', 'Not rated'],
        supportingParties: ['Podpora strán', 'Party support'],
        ownAccount: [
            'Transparentný účet kandidáta',
            "Candidate's transparent account",
        ],
        partyAccounts: ['Stranícke účty *', 'Party accounts *'],
        noAccount: ['bez transparentného účtu', 'no transparent account'],
        disclaimer: [
            '* Pri kandidátoch, ktorých kampaň je financovaná zo straníckych účtov, zobrazujeme sumu výdavkov na straníckych účtoch, z ktorých sú financovaní aj ďalší kandidáti podporení týmito stranami.  Nie je možné jednoznačne určiť, aká časť tejto sumy prislúcha konkrétnemu kandidátovi. Pre podrobnú analýzu transakcií na straníckom účte, kliknite na názov strany.',
            '* For candidates whose campaign is financed from party accounts, we show the total spending of those party accounts, which also finance other candidates supported by these parties. It is not possible to determine which part of this amount belongs to a specific candidate. For a detailed analysis of party account transactions, click the party name.',
        ],
        mapTitle: ['Súboje v krajoch', 'Races in the regions'],
        mapDescription: [
            'Kliknite na kraj v mape a porovnajte kampane kandidátov v župe, krajskom meste a ďalších samosprávach v kraji.',
            'Click a region on the map to compare the campaigns of candidates in the region, the regional capital, and other local governments within the region.',
        ],
        previous: ['Predchádzajúca samospráva', 'Previous municipality'],
        next: ['Nasledujúca samospráva', 'Next municipality'],
    },
    root: ['Monitoring volieb', 'Elections Monitoring'],
    search: {
        label: ['Vyhľadávanie', 'Search'],
        others: ['Kampane a ostatné sekcie', 'Campaigns & other sections'],
        results: [
            'Výsledky vyhľadávania výrazu',
            'Search results for the query',
        ],
        municipalities: ['Samosprávy', 'Municipalities'],
        noMunicipality: [
            'Hľadaný výraz sa nenachádza v názvoch samospráv.',
            'The searched term was not found in any municipality names.',
        ],
        candidates: ['Kandidáti', 'Candidates'],
        noCandidate: [
            'Hľadaný výraz sa nenachádza v menách kandidátov.',
            'The searched term was not found in any candidate names.',
        ],
        parties: ['Strany a koalície', 'Parties and coalitions'],
        noParty: [
            'Hľadaný výraz sa nenachádza v názvoch strán.',
            'The searched term was not found in any party names.',
        ],
        news: ['Aktuality', 'News (Slovak only)'],
        noNews: [
            'Hľadaný výraz sa nenachádza v žiadnej z aktualít.',
            'The searched term was not found in any of the news.',
        ],
    },
    showMore: ['Zobraziť viac', 'Show more'],
    sites: {
        root: ['Financovanie\npolitiky', 'Political\nfinance'],
        european: ['Európske\nvoľby', 'European\nelections'],
        national: ['Parlamentné\nvoľby', 'Parliament\nelections'],
        president: ['Prezidentské\nvoľby', 'President\nelections'],
        regional: ['Samosprávne\nvoľby', 'Municipal\nelections'],
    },
    sitesTitle: [
        'Ktorú oblasť politiky chcete preskúmať?',
        'Which political topic are you interested in?',
    ],
    sponsors: ['Donori projektu', 'Project donors'],
    supportTis: ['Podporte Transparency', 'Support Transparency'],
    tis: [
        'Transparency International Slovensko',
        'Transparency International Slovakia',
    ],
    type: ['Typ volieb', 'Type of elections'],
    usefulInfo: ['Užitočné informácie', 'Useful information'],
    webDev: ['Webové riešenie', 'Web development'],
    ads: {
        amount: {
            accountsTitle: [
                'Počet reklám jednotlivých profilov',
                'Number of ads of individual profiles',
            ],
            disclaimer: [
                'Počet reklám od začiatku predkampane 11. decembra 2022.',
                'Number of ads since the beginning of precampaign on December 2, 2022.',
            ],
            label: ['Počet reklám', 'Amount of ads'],
            partiesTitle: [
                'Súčet počtov reklám všetkých profilov politickej strany',
                'Sum of ads amounts of all party profiles',
            ],
            partyAccountsTitle: [
                'Počet reklám jednotlivých profilov strany',
                'Number of ads of party individual profiles',
            ],
            candidateDisclaimer: [
                'Počet reklám kandidáta od 1. novembra 2023.',
                'Amount of candidate ads since November 1, 2023.',
            ],
            title: ['Počet reklám', 'Amount of ads'],
        },
        google: {
            disclaimer: [
                'Politickú reklamu strán a ich politikov, zverejnenú prostredníctvom služieb Google Ads a Google Display & Video 360, sledujeme vďaka údajom, ktoré publikuje spoločnosť Google v Centre transparentnosti reklám. Sumy sú uvedené bez DPH.',
                'Political ads of parties and their politicians published in Google Ads and Google Display & Video 360 platforms is monitored thanks to the data published by Google in Google Ads Transparency Center. Amounts are without VAT.',
            ],
            format: {
                disclaimer: [
                    'Podiel jednotlivých formátov Google reklamy na celkových výdavkoch.',
                    'Share of individual Google Ads formats in total expenses.',
                ],
                title: ['Formáty reklamy', 'Ad format'],
            },
            spending: {
                accountsTitle: [
                    'Profily s výdavkami na reklamu nad 100 €',
                    'Profiles with advertising expenses exceeding 100 €',
                ],
                disclaimer: [
                    'Zobrazené sú len politické účty, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od začiatku predkampane 11. decembra 2022.',
                    'We list only profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since the beginning of precampaign on December 2, 2022.',
                ],
                partiesDisclaimer: [
                    'Započítané sú len politické účty, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od začiatku predkampane 11. decembra 2022. Pre kompletný zoznam započítaných straníckych profilov a podrobnejšie dáta o online kampani, kliknite na názov strany.',
                    'Including political profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since the beginning of precampaign on December 2, 2022. Click the party name for complete list of included profiles.',
                ],
                partiesTitle: [
                    'Súčet výdavkov všetkých profilov politickej strany s výdavkami na reklamu nad 100 €',
                    'Sum of advertising expenses of all profiles of the party exceeding 100 €',
                ],
                partyAccountsTitle: [
                    'Profily strany s výdavkami na reklamu nad 100 €',
                    'Profiles of the party with advertising expenses exceeding 100 €',
                ],
                title: [
                    'Kandidáti s výdavkami na reklamu nad 100 €',
                    'Candidates with advertising expenses exceeding 100 €',
                ],
            },
            title: ['Google'],
            topTitle: ['Top 10 Google kampaní', 'Top 10 Google campaigns'],
            totalDisclaimer: [
                'Súčet výdavkov politických účtov, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od začiatku predkampane 11. decembra 2022.',
                'Sum of expenses of profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since the beginning of precampaign on December 2, 2022.',
            ],
            totalSpendingTitle: [
                'Výdavky na Google reklamu',
                'Advertising expenses in Google',
            ],
            totalCandidateDisclaimer: [
                'Súčet výdavkov kandidáta na politickú reklamu uverejnenú prostredníctvom služieb Google Ads a Google Display & Video 360 od 1. novembra 2023.',
                `Sum of candidate's advertising expenses on Google Ads and Google Display & Video 360 platforms exceeded 100 € since November 1, 2023.`,
            ],
        },
        meta: {
            attribution: {
                allTitle: [
                    'Bilancia všetkých strán',
                    'Attribution by all parties',
                ],
                amount: ['Počet', 'Amount'],
                attrLabels: {
                    [ca.YES]: ['Správne označené', 'Correctly tagged'],
                    [ca.NO]: ['Neoznačené', 'Untagged'],
                    [ca['N/A']]: ['Nezistené', 'Unknown'],
                },
                campaign: ['Kampaň', 'Campaign'],
                disclaimer: [
                    'Povinné označenie objednávateľa a dodávateľa podľa zákona o volebnej kampani od oficiálneho začiatku kampane 9. júna 2023. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                    'Mandatory attribution of customer & supplier since the beginning of campaign on June 9, 2023. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                ],
                pctTitle: [
                    'Rebríček správnosti označovania',
                    'Chart of attribution correctness',
                ],
                pctDisclaimer: [
                    'Podiel správne označených reklám podľa zákona o volebnej kampani od oficiálneho začiatku kampane 9. júna 2023. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                    'Share of correctly labeled ads since the beginning of campaign on June 9, 2023. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                ],
                precampaign: ['Predkampaň', 'Precampaign'],
                title: [
                    'Označenie objednávateľa a dodávateľa',
                    'Attribution of customer and supplier',
                ],
            },
            demography: {
                ages: ['Vekové skupiny', 'Age groups'],
                agesDisclaimer: [
                    'Podiel zásahu reklám vo vekových skupinách obyvateľstva od začiatku predkampane 11. decembra 2022.',
                    'Distribution of ads impressions between age groups since the beginning of precampaign on December 2, 2022.',
                ],
                genders: ['Pohlavia', 'Genders'],
                gendersDisclaimer: [
                    'Podiel zásahu reklám medzi pohlaviami od začiatku predkampane 11. decembra 2022.',
                    'Distribution of ads impressions between genders since the beginning of precampaign on December 2, 2022.',
                ],
                genderLabels: {
                    [cg.female]: ['Ženy', 'Females'],
                    [cg.male]: ['Muži', 'Males'],
                    [cg.unknown]: ['Nezistené', 'Unknown'],
                },
                title: [
                    'Demografické rozloženie reklamy',
                    'Ads demographic distribution',
                ],
            },
            disclaimer: [
                'Politickú reklamu strán a ich politikov na sociálnych sieťach Facebook a Instagram sledujeme vďaka údajom, ktoré publikuje spoločnosť Meta v knižnici Meta Ad Library. Sumy sú uvedené bez DPH.',
                'Political ads of parties and their politicians published on Facebook and Instagram platforms is monitored thanks to the data published by Meta in Meta Ad Library. Amounts are without VAT.',
            ],
            ranges: {
                accountsTitle: [
                    'Najviac inzerujúce profily od začiatku predkampane',
                    'Profiles with highest advertising expenses range since the beginning of precampaign',
                ],
                disclaimer: [
                    'Meta uvádza výdavky za reklamu v 100-eurových intervaloch, preto nie je možné urciť presnú sumu. Zobrazujeme celý interval a odhad výdavkov, ktorý je súčtom stredov intervalov všetkých reklám daného profilu zobrazovaných od začiatku predkampane 11. decembra 2022.',
                    'Meta publishes advertising expenses in 100-eur intervals, therefore it is not possible to determine the exact amount. We show the whole interval and expenses estimate, which is the sum of middles of expenses intervals of all ads of the profile since the beginning of precampaign on December 2, 2022.',
                ],
                estimate: ['Odhadované výdavky', 'Estimated expenses'],
                partiesTitle: [
                    'Rozsah výdavkov všetkých profilov politickej strany od začiatku predkampane',
                    'Advertising expenses range of all profiles of the party since the beginning of precampaign',
                ],
                partyAccountsTitle: [
                    'Najviac inzerujúce profily strany od začiatku predkampane',
                    'Profiles of the party with highest advertising expenses range since the beginning of precampaign',
                ],
                range: ['Skutočný rozsah výdavkov', 'Real expenses interval'],
            },
            regions: {
                allDisclaimer: [
                    'Podiel zásahu online reklamy všetkých strán v krajoch Slovenska od začiatku predkampane 11. decembra 2022. Pre podrobnejšiu analýzu cielenia strán na regióny vzhľadom na veľkosť krajov, kliknite na názov strany.',
                    'Distribution of ads impressions of all parties between regions of Slovakia since the beginning of precampaign on December 2, 2022. Click the party name for detailed analysis of party targeting on regions based on their sizes.',
                ],
                diffAvg: [
                    'Odchýlka od priemerného zásahu strany v SR',
                    'Deviation from average impressions in Slovakia',
                ],
                diffAvgDisclaimer: [
                    'Odchýlka zásahu reklamy na jedného obyvateľa kraja od priemerného zásahu strany v celej SR.',
                    'Difference between impression per one citizen and average impressions in Slovakia',
                ],
                disclaimer: [
                    'Podiel zásahu online reklamy v krajoch Slovenska od začiatku predkampane 11. decembra 2022. Vnútorný graf zobrazuje veľkosti krajov podľa počtu obyvateľov.',
                    'Distribution of ads impressions between regions of Slovakia since the beginning of precampaign on December 2, 2022. The inner chart shows sizes of regions based on number of citizens.',
                ],
                label: ['Podiel zásahu reklám', 'Distribution of impressions'],
                regionLabels: {
                    [cr.BA]: ['Bratislavský kraj', 'Bratislava region'],
                    [cr.BB]: ['Banskobystrický kraj', 'Banská Bystrica region'],
                    [cr.KE]: ['Košický kraj', 'Košice region'],
                    [cr.NR]: ['Nitriansky kraj', 'Nitra region'],
                    [cr.PO]: ['Prešovský kraj', 'Prešov region'],
                    [cr.TN]: ['Trenčiansky kraj', 'Trenčín region'],
                    [cr.TT]: ['Trnavský kraj', 'Trnava region'],
                    [cr.ZA]: ['Žilinský kraj', 'Žilina region'],
                },
                sizeLabel: [
                    'Podiel populácie SR žijúcej v tomto kraji',
                    'Share of citizens living in this region',
                ],
                title: [
                    'Regionálne rozloženie reklamy',
                    'Regional distribution of ads',
                ],
            },
            spending: {
                accountsTitle: [
                    'Profily s týždennými výdavkami na reklamu nad 100 €',
                    'Profiles with weekly advertising expenses exceeding 100 €',
                ],
                disclaimer: [
                    'Zobrazené sú len profily, ktorých výdavky počas posledných 90 dní predkampane od 11. marca 2023 alebo týždňové výdavky od začiatku kampane 9. júna 2023 presiahli 100 €.',
                    'Includes Meta profiles whose advertising expenses during last 90 days of precampaign from March 11, 2023 or weekly expenses from the beginning of campaign on June 9, 2023 exceeded 100 €',
                ],
                label: [
                    'Týždňové výdavky na reklamu',
                    'Weekly advertising expenses',
                ],
                partiesDisclaimer: [
                    'Započítané sú len profily na sociálnych sieťach platformy Meta, ktorých výdavky počas posledných 90 dní predkampane od 11. marca 2023 alebo týždňové výdavky od začiatku kampane 9. júna 2023 presiahli 100 €. Pre kompletný zoznam započítaných straníckych profilov a podrobnejšie dáta o online kampani, kliknite na názov strany.',
                    'Includes Meta profiles whose advertising expenses during last 90 days of precampaign from March 11, 2023 or weekly expenses from the beginning of campaign on June 9, 2023 exceeded 100 €. Click the party name for complete list of included profiles.',
                ],
                partiesTitle: [
                    'Súčet výdavkov všetkých profilov politickej strany s týždennými výdavkami na reklamu nad 100 €',
                    'Sum of advertising expenses of all profiles of the party with weekly expenses exceeding 100 €',
                ],
                partyAccountsTitle: [
                    'Profily strany s týždennými výdavkami na reklamu nad 100 €',
                    'Party profiles with weekly advertising expenses exceeding 100 €',
                ],
            },
            title: ['Meta'],
            topTitle: ['Top 10 Meta kampaní', 'Top 10 Meta campaigns'],
            totalDisclaimer: [
                'Súčet výdavkov na politickú reklamu na sociálnych sieťach platformy Meta. Započítane sú všetky profily, ktorých výdavky počas posledných 90 dní predkampane od 11. marca 2023 alebo týždňové výdavky od začiatku kampane 9. júna 2023 presiahli 100 €.',
                'Sum of advertising expenses on social networks of Meta. Includes Meta profiles whose advertising expenses during last 90 days of precampaign from March 11, 2023 or weekly expenses from the beginning of campaign on June 9, 2023 exceeded 100 €',
            ],
            totalSpendingTitle: [
                'Výdavky na Meta reklamu',
                'Advertising expenses in Meta',
            ],
            totalCandidateDisclaimer: [
                'Súčet výdavkov na politickú reklamu na sociálnych sieťach platformy Meta. Započítane sú všetky profily kandidáta, ktorých výdavky od 1. novembra 2023 alebo týždňové výdavky od začiatku kampane 9. januára 2024 presiahli 100 €.',
                'Sum of advertising expenses on social networks of Meta. Includes Meta profiles of the candidate whose advertising expenses from November 1, 2023 or weekly expenses from the beginning of campaign on January 9, 2024 exceeded 100 €',
            ],
            totalPartyDisclaimer: [
                'Súčet výdavkov na politickú reklamu na sociálnych sieťach platformy Meta. Započítané sú všetky profily strany, ktorých týždňové výdavky od začiatku kampane 10. februára 2024 presiahli 100 €.',
                'Sum of advertising expenses on social networks of Meta. Includes Meta profiles of the party whose weekly advertising expenses from the beginning of campaign on February 10, 2024 exceeded 100 €',
            ],
        },
        noAccounts: [
            'Hľadanému výrazu nezodpovedá žiaden online účet.',
            'No online account matches the search query',
        ],
        noData: [
            'Neevidujeme žiaden účet strany s výdavkami na sponzorované príspevky na tejto platforme.',
            'We did not find any profiles of the party with sponsored ads on this platform.',
        ],
        pageTitle: ['Online kampane', 'Online campaigns'],
        partyAccounts: ['Online účty strán', 'Party online accounts'],
        percent: ['Podiel', 'Share'],
        showMore: [
            'Zistiť viac o online kampani',
            'Learn more about Online Campaigns',
        ],
        topDisclaimer: [
            'Zobrazení sú len kandidáti, ktorých týždenné výdavky na online reklamu na platformách Meta alebo Google presahujú 100 €.',
            'Includes candidates whose weekly advertising expenses on Meta or Google platforms are higher than 100 €.',
        ],
        topTitle: ['Top 10 online kampaní', 'Top 10 online campaigns'],
    },
    disclaimerAccount: [
        'Príjmy aj výdavky sú očistené o vrátené platby.',
        'Income and expenses are net of return payments.',
    ],
    nie: ['nie', 'no'],
    online: {
        navTitle: ['Online'],
    },
    candidates: {
        assets: ['Majetkové priznania', 'Assets'],
        campaign: ['Informácie o kampani', 'Campaign details'],
        info: [
            ['kandidát odstúpil', 'postúpil do 2. kola', 'víťaz volieb'],
            [
                'candidate resigned',
                'advanced to the 2nd round',
                'elections winner',
            ],
        ],
        funding: ['Účet', 'Account'],
        monitoring: [
            'Monitorujeme týchto kandidátov',
            'We monitor the following candidates',
        ],
        navTitle: ['Kandidáti', 'Candidates'],
        noResults: [
            'Hľadanému výrazu nezodpovedá žiaden kandidát.',
            'No candidate matches the search query.',
        ],
        overview: ['Prehľad', 'Overview'],
    },
};

const labelPaths = new Map();
const buildLabelPaths = (obj, currentPath = '') => {
    if (typeof obj === 'object' && obj !== null) {
        if (currentPath) {
            labelPaths.set(obj, currentPath);
        }
        Object.entries(obj).forEach(([key, value]) => {
            const path = currentPath ? `${currentPath}.${key}` : key;
            buildLabelPaths(value, path);
        });
    }
};
buildLabelPaths(labels);

// Custom helper: Some subsites have slightly different translations for the same key.
// We override keys dynamically based on active subsite.
const subsiteOverrides = {
    euro2024: {
        home: {
            navTitle: ['Eurovoľby 2024', 'Euro elections 2024'],
            pageTitle: ['Európske\nvoľby 2024', 'European\nelections 2024'],
        },
        parties: {
            navTitle: ['Strany', 'Parties'],
            pageTitle: ['Strany a koalície', 'Parties & coalitions'],
            assets: ['Majetkové priznania', 'Assets'],
        },
        accounts: {
            campaignInfo: ['Detail účtu', 'Account details'],
            noData: [
                'Neevidujeme transparentný účet strany',
                'Transparent account of the party is unknown',
            ],
            totalDisclaimer: [
                'Súčet výdavkov na transparentných účtoch všetkých strán.',
                'Sum of spendings on accounts of all parties.',
            ],
        },
        ads: {
            amount: {
                disclaimer: [
                    'Počet reklám od začiatku kampane 10. februára 2024.',
                    'Number of ads since the beginning of campaign on February 10, 2024.',
                ],
            },
            google: {
                spending: {
                    disclaimer: [
                        'Zobrazené sú len politické účty, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od 10. februára 2024.',
                        'We list only profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since February 10, 2024.',
                    ],
                },
                totalDisclaimer: [
                    'Súčet výdavkov politických účtov, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od 10. februára 2024.',
                    'Sum of expenses of profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since February 10, 2024.',
                ],
            },
            meta: {
                attribution: {
                    disclaimer: [
                        'Povinné označenie objednávateľa a dodávateľa podľa zákona o volebnej kampani od oficiálneho začiatku kampane 10. februára 2024. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                        'Mandatory attribution of customer & supplier since the beginning of campaign on February 10, 2024. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                    ],
                    pctDisclaimer: [
                        'Podiel správne označených reklám podľa zákona o volebnej kampani od oficiálneho začiatku kampane 10. februára 2024. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                        'Share of correctly labeled ads since the beginning of campaign on February 10, 2024. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                    ],
                },
                demography: {
                    agesDisclaimer: [
                        'Podiel zásahu reklám vo vekových skupinách obyvateľstva od 10. februára 2024.',
                        'Distribution of ads impressions between age groups since February 10, 2024.',
                    ],
                    gendersDisclaimer: [
                        'Podiel zásahu reklám medzi pohlaviami od 10. februára 2024.',
                        'Distribution of ads impressions between genders since February 10, 2024.',
                    ],
                },
                disclaimer: [
                    'Politickú reklamu strán a ich politikov na sociálnych sieťach Facebook a Instagram sledujeme vďaka údajom, ktoré publikuje spoločnosť Meta v knižnici Meta Ad Library. Sumy sú uvedené vrátane DPH.',
                    'Political ads of parties and their politicians published on Facebook and Instagram platforms is monitored thanks to the data published by Meta in Meta Ad Library. Amounts are with VAT.',
                ],
                ranges: {
                    accountsTitle: [
                        'Najviac inzerujúce profily od začiatku kampane',
                        'Profiles with highest advertising expenses range since the beginning of campaign',
                    ],
                    disclaimer: [
                        'Meta uvádza výdavky za reklamu v 100-eurových intervaloch, preto nie je možné urciť presnú sumu. Zobrazujeme celý interval a odhad výdavkov, ktorý je súčtom stredov intervalov všetkých reklám daného profilu zobrazovaných od 10. februára 2024.',
                        'Meta publishes advertising expenses in 100-eur intervals, therefore it is not possible to determine the exact amount. We show the whole interval and expenses estimate, which is the sum of middles of expenses intervals of all ads of the profile since February 10, 2024.',
                    ],
                    partiesTitle: [
                        'Rozsah výdavkov všetkých profilov politickej strany od 10. februára 2024',
                        'Advertising expenses range of all profiles of the party from February 10, 2024',
                    ],
                    partyAccountsTitle: [
                        'Najviac inzerujúce profily strany od začiatku kampane',
                        'Profiles of the party with highest advertising expenses range since the beginning of campaign',
                    ],
                },
                regions: {
                    allDisclaimer: [
                        'Podiel zásahu online reklamy všetkých strán v krajoch Slovenska od 10. februára 2024. Pre podrobnejšiu analýzu cielenia strán na regióny vzhľadom na veľkosť krajov, kliknite na názov profilu.',
                        'Distribution of ads impressions of all parties between regions of Slovakia since February 10, 2024. Click the profile name for detailed analysis of party targeting on regions based on their sizes.',
                    ],
                    disclaimer: [
                        'Podiel zásahu online reklamy v krajoch Slovenska od 10. februára 2024. Vnútorný graf zobrazuje veľkosti krajov podľa počtu obyvateľov.',
                        'Distribution of ads impressions between regions of Slovakia since February 10, 2024. The inner chart shows sizes of regions based on number of citizens.',
                    ],
                },
                spending: {
                    disclaimer: [
                        'Zobrazené sú len profily, ktorých týždňové výdavky od začiatku kampane 10. februára 2024 presiahli 100 €.',
                        'Includes Meta profiles whose weekly advertising expenses from the beginning of campaign on February 10, 2024 exceeded 100 €',
                    ],
                    partiesDisclaimer: [
                        'Započítané sú len profily na sociálnych sieťach platformy Meta, ktorých týždňové výdavky od začiatku kampane 10. februára 2024 presiahli 100 €. Pre kompletný zoznam započítaných straníckych profilov a podrobnejšie dáta o online kampani, kliknite na názov strany.',
                        'Includes Meta profiles whose weekly advertising expenses from the beginning of campaign on February 10, 2024 exceeded 100 €. Click the party name for complete list of included profiles.',
                    ],
                },
                totalDisclaimer: [
                    'Súčet výdavkov na politickú reklamu na sociálnych sieťach platformy Meta. Započítané sú všetky profily, ktorých týždňové výdavky od začiatku kampane 10. februára 2024 presiahli 100 €.',
                    'Sum of advertising expenses on social networks of Meta. Includes Meta profiles whose weekly advertising expenses from the beginning of campaign on February 10, 2024 exceeded 100 €',
                ],
            },
        },
        analysis: {
            leader: ['Líder kandidátky', 'Lead candidate'],
            indicators: {
                account: [
                    {
                        name: [
                            'Označovanie platiteľov a príjemcov',
                            'Identification of payers and recipients',
                        ],
                        desc: [
                            'Na transparentnom účte sú precízne označené vklady strany a príjemcovia platieb, vďaka čomu je možné identifikovať komu strana za kampaň platí.',
                            `The transparent account accurately identifies the party's deposits and recipients of payments, making it possible to identify who the party is paying for the campaign.`,
                        ],
                    },
                    {
                        name: ['Podrobnosť účtu', 'Account details'],
                        desc: [
                            'Transparentnosť kampane nie je znižovaná využívaním veľkých súhrnných platieb, najčastejšie pre agentúry, ktoré predstavujú značnú časť výdavkov v kampani.',
                            'Campaign transparency is not reduced by the use of large aggregate payments, most often to agencies, which represent a significant part of campaign spending.',
                        ],
                    },
                    {
                        name: [
                            'Popisovanie výdavkov',
                            'Description of expenses',
                        ],
                        desc: [
                            'Predvolebná kampaň strany je kontrolovateľná vďaka zrozumiteľným a výstižným popisom, ktoré vysvetľujú účel jednotlivých platieb.',
                            `A party's election campaign is easily traceable due to clear and concise descriptions explaining the purpose of each payment.`,
                        ],
                    },
                    {
                        name: [
                            'Časová reálnosť výdavkov',
                            'Time Reality of Expenses',
                        ],
                        desc: [
                            'Výdavky na transparentom účte zodpovedajú reálnemu priebehu predvolebnej kampane. Strana sa vyhýba väčším zálohovým platbám, či využívaniu väčších faktúr s dlhou dobou splatnosti viac ako jeden mesiac.',
                            'Expenditure on the transparent account corresponds to the actual progress of the electoral campaign. The party avoids large advance payments or the use of large invoices with a long maturity period of more than one month.',
                        ],
                    },
                    {
                        name: [
                            'Identifikácia bilboardovej kampane',
                            'Identification of Billboard Campaign',
                        ],
                        desc: [
                            'Na transparentnom účte je možné identifikovať výdavky na outdoorovú kampaň strany, minimálne v rozsahu mesačných výdavkov na tento typ reklamy.',
                            `It is possible to identify the expenses for the party&#39;s outdoor campaign on the transparent account, at least to the extent of monthly expenses for this type of advertising.`,
                        ],
                    },
                ],
                financing: [
                    {
                        name: [
                            'Informovanie o financovaní kampane',
                            'Information about Campaign Financing',
                        ],
                        desc: [
                            'Darcovia a veritelia strany sú prehľadne identifikovateľní prostredníctvom transparentného účtu a webu strany.',
                            `Donors and creditors are clearly identifiable through the transparent account and the party&#39;s website.`,
                        ],
                    },
                    {
                        name: [
                            'Zapájanie podporovateľov, členov a kandidátov do financovania kampane',
                            'Campaign diversity',
                        ],
                        desc: [
                            'Miera diverzifikácie kampaňových príjmov',
                            'Degree of diversification of campaign revenues, Engaging Supporters, Members, and Candidates in Campaign Financing.',
                        ],
                    },
                    {
                        name: [
                            'Nezávislosť od veľkých prispievateľov',
                            'Independence on Major Contributors',
                        ],
                        desc: [
                            'Miera závislosti kampane od veľkých darcov a veriteľov, mimo bankových úverov.',
                            'Degree of campaign dependence on major donors and creditors, excluding bank loans.',
                        ],
                    },
                    {
                        name: [
                            'Včasnosť transparentného účtu',
                            'Timeliness of the Transparent Account',
                        ],
                        desc: [
                            'Strana si založila transparentný účet najneskôr v deň začatia predvolebnej kampane (10.2.2024).',
                            'The party established a transparent account no later than the day the election campaign began (February 10, 2024).',
                        ],
                    },
                    {
                        name: ['Plán kampane', 'Campaign Plan'],
                        desc: [
                            'Strana proaktívne informuje o plánovanej výške kampane a spôsobe jej financovania, prípadne na vyžiadanie poskytla tieto informácie.',
                            'The party proactively informed about the planned campaign budget and its financing methods, or provided this information upon request.',
                        ],
                    },
                ],
                information: [
                    {
                        name: ['Volebný program', 'Election Program'],
                        desc: [
                            'Strana v čase oficiálnej kampane zverejnila svoj volebný program.',
                            'The party published its election program during the election campaign.',
                        ],
                    },
                    {
                        name: [
                            'Informovanosť o podujatiach v kampani',
                            'Campaign Events',
                        ],
                        desc: [
                            'Strana v priebehu oficiálnej kampane poskytuje verejnosti informácie o svojich predvolebných akciách, najmä na webovej stránke alebo sociálnej sieti.',
                            `The party provides the public with information about its pre-election events during the official campaign, mainly on the website or social network.`,
                        ],
                    },
                    {
                        name: [
                            'Označovanie inzercie',
                            'Marking of Advertising',
                        ],
                        desc: [
                            'Strana v zmysle zákona označuje precízne politickú inzerciu na sociálnej sieti, bilbordoch a v tlači doplnením informácie o objednávateľovi a dodávateľovi reklamy.',
                            'In full compliance with the law, the party precisely labels political advertisements on social networks, billboards, and in the press by including information about the advertiser and the supplier of the advertisement.',
                        ],
                    },
                    {
                        name: [
                            'Poskytnutie informácií z oficiálneho kontaktu strany',
                            'Providing Information from the Official Party Contact',
                        ],
                        desc: [
                            'Test funkčnosti oficiálneho kontaktu strany počas kampane, zaslanie otázky potencionálneho voliča s textom: "Dobrý deň, rada by som sa opýtala, či bude po voľbách do Európskeho parlamentu možnosť uchádzať sa o miesto poslaneckých asistentov poslancov zvolených do EU parlamentu za Vašu stranu. V prípade, že áno, vedeli by ste mi poskytnúť viac detailov?"',
                            `Test of the functionality of the party's official contact during the campaign by sending a question from a potential voter: "Hello, I would like to ask if there will be an opportunity to apply for a position as an assistant to MEPs elected to the European Parliament for your party after the European Parliament elections. If so, could you provide me with more details?"`,
                        ],
                    },
                    {
                        name: [
                            'Odpoveď potenciálnemu voličovi cez sociálnu sieť',
                            'Response to a Potential Voter via Social Network',
                        ],
                        desc: [
                            'Test ochoty strany komunikovať s voličom cez sociálnu sieť, zaslaním otázky: "Dobrý deň, rada by som sa informovala, či budete v najbližšej dobe, pred eurovoľbami, organizovať aj stretnutie s občanmi, v Bratislave, kde by bola možnosť bližšie spoznať kandidátov Vašej strany."',
                            `Test of the party's willingness to communicate with voters through social networks by sending a question: "Hello, I would like to know if you will be organizing any meetings with citizens in Bratislava before the European elections where it would be possible to get to know the candidates of your party better."`,
                        ],
                    },
                    {
                        name: [
                            'Majetkové priznanie lídra kandidátky',
                            'Asset Declaration of the Lead Candidate',
                        ],
                        desc: [
                            'Kandidát na vyžiadanie Transparency vyplnil rozšírené majetkové priznanie a súhlasil s jeho zverejnením.',
                            `In response to Transparency's request, the candidate completed an extended asset declaration and consented to its public disclosure.`,
                        ],
                    },
                ],
            },
            noData: [
                'Nie je dostupné hodnotenie kampane tejto strany.',
                'Campaign assessment for this party is not available.',
            ],
        },
    },
    prezident2024: {
        home: {
            navTitle: ['Prezident 2024', 'President 2024'],
            pageTitle: [
                'Prezidentské\nvoľby 2024',
                'President\nelections 2024',
            ],
        },
        candidates: {
            navTitle: ['Kandidáti', 'Candidates'],
        },
        accounts: {
            totalSpending: [
                'Celkové výdavky kandidátov',
                'Total candidates spending',
            ],
            finalReportDisclaimer: [
                'Súčet výdavkov všetkých kandidátov podľa záverečných správ.',
                'Sum of spendings of all candidates.',
            ],
            totalDisclaimer: [
                'Súčet výdavkov na transparentných účtoch všetkých kandidátov.',
                'Sum of spendings on accounts of all candidates.',
            ],
        },
        ads: {
            amount: {
                disclaimer: [
                    'Počet reklám všetkých kandidátov od 1. novembra 2023.',
                    'Amount of ads of all candidates since November 1, 2023.',
                ],
            },
            google: {
                totalDisclaimer: [
                    'Súčet výdavkov politických účtov, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od 1. novembra 2023.',
                    'Sum of expenses of profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since November 1, 2023.',
                ],
                disclaimer: [
                    'Politickú reklamu kandidátov, zverejnenú prostredníctvom služieb Google Ads a Google Display & Video 360, sledujeme vďaka údajom, ktoré publikuje spoločnosť Google v Centre transparentnosti reklám. Sumy sú uvedené vrátane DPH.',
                    'Political ads of candidates published in Google Ads and Google Display & Video 360 platforms is monitored thanks to the data published by Google in Google Ads Transparency Center. Amounts are with VAT.',
                ],
                spending: {
                    disclaimer: [
                        'Zobrazené sú len politické účty, ktoré prostredníctvom služieb Google Ads a Google Display & Video 360 uverejnili reklamy v hodnote nad 100 € od 1. novembra 2023.',
                        'We list only profiles whose spending on Google Ads and Google Display & Video 360 platforms exceeded 100 € since November 1, 2023.',
                    ],
                },
            },
            meta: {
                totalDisclaimer: [
                    'Súčet výdavkov na politickú reklamu na sociálnych sieťach platformy Meta. Započítane sú všetky profily, ktorých výdavky od 1. novembra 2023 alebo týždňové výdavky od začiatku kampane 9. januára 2024 presiahli 100 €.',
                    'Sum of advertising expenses on social networks of Meta. Includes Meta profiles whose advertising expenses from November 1, 2023 or weekly expenses from the beginning of campaign on January 9, 2024 exceeded 100 €',
                ],
                attribution: {
                    disclaimer: [
                        'Povinné označenie objednávateľa a dodávateľa podľa zákona o volebnej kampani od oficiálneho začiatku kampane 9. januára 2024. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                        'Mandatory attribution of customer & supplier since the beginning of campaign on January 9, 2024. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                    ],
                    pctDisclaimer: [
                        'Podiel správne označených reklám podľa zákona o volebnej kampani od oficiálneho začiatku kampane 9. januára 2024. Za správne označenú reklamu vyhodnocujeme statusy, v TEXTE ktorých je uvedený objednávateľ a dodávateľ reklamy. Statusy bez textu vyhodnocujeme ako "Nezistené".',
                        'Share of correctly labeled ads since the beginning of campaign on January 9, 2024. We evaluate status as correctly labeled if it contains "objednávateľ" and "dodávateľ" words in the TEXT. Statuses with no text are evaluated as "not detected"',
                    ],
                },
                demography: {
                    agesDisclaimer: [
                        'Podiel zásahu reklám vo vekových skupinách obyvateľstva od 1. novembra 2023.',
                        'Distribution of ads impressions between age groups since November 1, 2023.',
                    ],
                    gendersDisclaimer: [
                        'Podiel zásahu reklám medzi pohlaviami od 1. novembra 2023.',
                        'Distribution of ads impressions between genders since November 1, 2023.',
                    ],
                },
                disclaimer: [
                    'Politickú reklamu strán a ich politikov na sociálnych sieťach Facebook a Instagram sledujeme vďaka údajom, ktoré publikuje spoločnosť Meta v knižnici Meta Ad Library. Sumy sú uvedené vrátane DPH.',
                    'Political ads of parties and their politicians published on Facebook and Instagram platforms is monitored thanks to the data published by Meta in Meta Ad Library. Amounts are with VAT.',
                ],
                ranges: {
                    disclaimer: [
                        'Meta uvádza výdavky za reklamu v 100-eurových intervaloch, preto nie je možné urciť presnú sumu. Zobrazujeme celý interval a odhad výdavkov, ktorý je súčtom stredov intervalov všetkých reklám daného profilu zobrazovaných od 1. novembra 2023.',
                        'Meta publishes advertising expenses in 100-eur intervals, therefore it is not possible to determine the exact amount. We show the whole interval and expenses estimate, which is the sum of middles of expenses intervals of all ads of the profile since November 1, 2023.',
                    ],
                },
                regions: {
                    allDisclaimer: [
                        'Podiel zásahu online reklamy všetkých strán v krajoch Slovenska od 1. novembra 2023. Pre podrobnejšiu analýzu cielenia strán na regióny vzhľadom na veľkosť krajov, kliknite na názov profilu.',
                        'Distribution of ads impressions of all parties between regions of Slovakia since November 1, 2023. Click the profile name for detailed analysis of party targeting on regions based on their sizes.',
                    ],
                    diffAvg: [
                        'Odchýlka od priemerného zásahu kandidáta v SR',
                        'Deviation from average impressions in Slovakia',
                    ],
                    diffAvgDisclaimer: [
                        'Odchýlka zásahu reklamy na jedného obyvateľa kraja od priemerného zásahu kandidáta v celej SR.',
                        'Difference between impression per one citizen and average impressions in Slovakia',
                    ],
                    disclaimer: [
                        'Podiel zásahu online reklamy v krajoch Slovenska od 1. novembra 2023. Vnútorný graf zobrazuje veľkosti krajov podľa počtu obyvateľov.',
                        'Distribution of ads impressions between regions of Slovakia since November 1, 2023. The inner chart shows sizes of regions based on number of citizens.',
                    ],
                },
                spending: {
                    disclaimer: [
                        'Zobrazené sú len profily, ktorých výdavky od 1. novembra 2023 alebo týždňové výdavky od začiatku kampane 9. januára 2024 presiahli 100 €.',
                        'Includes Meta profiles whose advertising expenses from November 1, 2023 or weekly expenses from the beginning of campaign on January 9, 2024 exceeded 100 €',
                    ],
                },
            },
            noData: [
                'Neevidujeme žiaden účet kandidáta s výdavkami na sponzorované príspevky na tejto platforme.',
                'We did not find any profiles of the candidate with sponsored ads on this platform.',
            ],
        },
        analyses: {
            top: ['%i hodnotených kampaní', '%i evaluated campaigns'],
        },
        analysis: {
            indicators: {
                account: [
                    {
                        name: [
                            'Označovanie platiteľov a príjemcov',
                            'Marking of Payers and Recipients',
                        ],
                        desc: [
                            'Na transparentnom účte sú precízne označené vklady kandidáta a príjemcovia platieb, vďaka čomu je možné identifikovať komu kandidát za kampaň platí.',
                            `The candidate's transparent account clearly indicates the originators and beneficiaries of payments, allowing for easy identification of who the candidate is paying for the campaign.`,
                        ],
                    },
                    {
                        name: ['Podrobnosť účtu', 'Account Details'],
                        desc: [
                            'Transparentnosť kampane nie je znižovaná využívaním veľkých súhrnných platieb (jednotlivá platba v objeme 10% aktuálnych výdavkov), najčastejšie pre agentúry, ktoré predstavujú značnú časť výdavkov v kampani.',
                            'Campaign transparency is not reduced by the use of aggregate payments, most often directed to agencies that account for a significant portion of campaign spending.',
                        ],
                    },
                    {
                        name: [
                            'Popisovanie výdavkov',
                            'Description of Expenses',
                        ],
                        desc: [
                            'Predvolebná kampaň kandidáta je kontrolovateľná vďaka zrozumiteľným a výstižným popisom, ktoré vysvetľujú účel jednotlivých platieb.',
                            `The candidate's election campaign is easily traceable due to clear and concise descriptions accompanying individual payments.`,
                        ],
                    },
                    {
                        name: [
                            'Časová reálnosť výdavkov',
                            'Time Reality of Expenses',
                        ],
                        desc: [
                            'Výdavky na transparentom účte zodpovedajú reálnemu priebehu predvolebnej kampane. Kandidát sa vyhýba väčším zálohovým platbám, či využívaniu faktúr s dlhou dobou splatnosti viac ako jeden mesiac.',
                            'Expenditures on the transparent account correspond to the actual progression of the election campaign. The candidate avoids making substantial advance payments or using invoices with extended maturity periods.',
                        ],
                    },
                    {
                        name: [
                            'Identifikácia outdoorovej kampane',
                            'Identification of the Outdoor Campaign',
                        ],
                        desc: [
                            'Na transparentnom účte je možné identifikovať výdavky na outdoorovú kampaň kandidáta, minimálne v rozsahu mesačných výdavkov na tento typ reklamy.',
                            `The transparent account enables the identification of expenses related to the candidate's outdoor campaign, at least within the monthly expense range for this type of advertising.`,
                        ],
                    },
                ],
                financing: [
                    {
                        name: [
                            'Informovanie o financovaní kampane',
                            'Information about Campaign Financing',
                        ],
                        desc: [
                            'Darcovia sú prehľadne identifikovateľní prostredníctvom transparentného účtu kandidáta. V prípade straníckych darov sú donori v priebehu kampane identifikovateľní na webovej stránke politickej strany.',
                            `The candidate's donors and creditors are readily identifiable through a transparent account and the party's official website.`,
                        ],
                    },
                    {
                        name: [
                            'Miera diverzifikácie kampane',
                            'Campaign dversity',
                        ],
                        desc: [
                            'Množstvo identifikovateľných darcov, na ktorých je kampaň kandidáta postavená.',
                            'The regular election campaign relies on diverse funding sources, including activating supporters through small donations.',
                        ],
                    },
                    {
                        name: [
                            'Závislosť od veľkých darcov',
                            'Dependence on major donors',
                        ],
                        desc: [
                            'Miera závislosti kampane od veľkých identifikovateľných darcov (dary nad 10-tisíc eur).',
                            'Dependence on major donors (donations above 10,000 EUR).',
                        ],
                    },
                    {
                        name: [
                            'Informovanie o predkampani',
                            'Information about the Pre-Campaign',
                        ],
                        desc: [
                            'Transparentnosť kampane kandidát zvýšil dobrovoľným využívaním transparentného účtu už v čase predkampane.',
                            'The candidate enhances campaign transparency by voluntarily utilizing a transparent account during the pre-campaign period.',
                        ],
                    },
                    {
                        name: ['Plán kampane', 'Campaign Plan'],
                        desc: [
                            'Kandidát proaktívne informoval o plánovanej výške kampane a spôsobe jej financovania, prípadne na vyžiadanie poskytol tieto informácie',
                            'The candidate adopts a proactive approach, openly sharing information about the planned campaign budget and its financing methods. Alternatively, this information is promptly provided upon request.',
                        ],
                    },
                ],
                information: [
                    {
                        name: ['Volebný program', 'Election Program'],
                        desc: [
                            'Kandidát v čase oficiálnej kampane zverejnil svoj program.',
                            'The candidate published its election program at the onset of the official campaign.',
                        ],
                    },
                    {
                        name: ['Predvolebné akcie', 'Election Campaign Events'],
                        desc: [
                            'Kandidát v priebehu oficiálnej kampane poskytuje informácie o svojich predvolebných akciách, najmä na webovej stránke alebo sociálnej sieti.',
                            `Throughout the official campaign period, the candidate consistently provided updates about its pre-election initiatives, featuring these updates on its official website and social media channels.`,
                        ],
                    },
                    {
                        name: [
                            'Označovanie inzercie',
                            'Marking of Advertising',
                        ],
                        desc: [
                            'Kandidát v zmysle zákona označuje precízne politickú inzerciu na sociálnej sieti, bilboardoch a v tlači doplnením informácie o objednávateľovi a dodávateľovi reklamy.',
                            'In full compliance with the law, the candidate meticulously marked all political advertising on social media platforms. This was achieved by including comprehensive information about the advertiser and the supplier.',
                        ],
                    },
                    {
                        name: [
                            'Komunikácia s voličmi',
                            'Communication with Voters',
                        ],
                        desc: [
                            'Mystery test responzívnosti kandidáta a jeho tímu. Občianska otázka cez e-mail: "Vzhľadom na to, že som nenašla harmonogram podujatí v rámci prezidentskej kampane by som sa rada opýtala, či budete mať v najbližšej dobe, pred voľbami, nejaké osobné stretnutie s občanmi, v Bratislave, kde by bola možnosť bližšie spoznať Vás a Váš predvolebný program." Občianska otázka cez FB: "Dobrý deň, rada by som sa opýtala, či v prípade zvolenia v prezidentských voľbách budete mať vyhradený pravidelný termín na stretávanie sa s občanmi?"',
                            `Mystery test of candidate's response to potential Voters questions.`,
                        ],
                    },
                    {
                        name: [
                            'Majetkové priznanie kandidáta',
                            'Asset Declaration of the candidate',
                        ],
                        desc: [
                            'Kandidát na vyžiadanie Transparency vyplnil rozšírené majetkové priznanie a súhlasil s jeho zverejnením.',
                            `In response to Transparency's request, the candidate completed an extended asset declaration and consented to its public disclosure.`,
                        ],
                    },
                ],
            },
            noAssets: [
                'Nie sú dostupné majetkové priznania kandidáta.',
                'No asset declarations available for this candidate',
            ],
            noData: [
                'Nie je dostupné hodnotenie kampane kandidáta.',
                'Campaign assessment for this candidate is not available.',
            ],
        },
        charts: {
            disclaimerClick: [
                'Po kliknutí na meno kandidáta sa rozbalia podrobnosti.',
                'Click the candidate name for details.',
            ],
            finalReport: {
                disclaimer: [
                    'Grafy obsahujú dáta zo záverečných správ kandidátov.',
                    'Graphs contains data from candidates final reports.',
                ],
            },
        },
        elections: {
            date: [
                'Dátum konania 2. kola volieb',
                'Date of elections 2nd round',
            ],
            timeTillstart: [
                'Zostávajúci čas do 2. kola volieb',
                'Countdown to elections 2nd round start',
            ],
        },
    },
    parlament2023: {
        home: {
            navTitle: ['Voľby 2023', 'Elections 2023'],
            pageTitle: [
                'Parlamentné\nvoľby 2023',
                'Parliamentary\nelections 2023',
            ],
        },
        parties: {
            navTitle: ['Strany', 'Parties'],
            pageTitle: ['Strany a hnutia', 'Political Parties'],
        },
    },
    samosprava2022: {
        home: {
            navTitle: ['Samosprávne voľby 2022', 'Municipal elections 2022'],
            pageTitle: ['Samosprávne\nvoľby 2022', 'Municipal\nelections 2022'],
        },
        accounts: {
            totalSpending: [
                'Celkové výdavky kandidátov',
                'Total candidates spending',
            ],
            totalDisclaimer: ['', ''],
        },
    },
    samosprava2026: {
        home: {
            navTitle: ['Samosprávne voľby 2026', 'Municipal elections 2026'],
            pageTitle: ['Samosprávne\nvoľby 2026', 'Municipal\nelections 2026'],
        },
        accounts: {
            totalIncomes: [
                'Celkové príjmy kandidátov a strán',
                'Total candidates and parties incomes',
            ],
            totalSpending: [
                'Celkové výdavky kandidátov a strán',
                'Total spending of candidates and parties',
            ],
            totalDisclaimer: ['', ''],
        },
        charts: {
            regionsTitle: [
                'Výdavky a príjmy podľa krajov',
                'Income and spending by region',
            ],
            allCampaignsTitle: [
                'Výdavky a príjmy všetkých kandidátov',
                'Income and spending of all candidates',
            ],
            allDonorsTitle: [
                'Počet unikátnych darcov na kandidáta',
                'Number of unique donors per candidate',
            ],
            partyCandidatesTitle: [
                'Kandidáti bez transparentného účtu a stranícki kandidáti',
                'Candidates without transparent accounts and party candidates',
            ],
        },
        news: {
            latest: ['Najnovšie aktuality', 'Latest News (Slovak only)'],
            title: ['Aktuality', 'News\n(Slovak only)'],
        },
        search: {
            results: ['Výsledky vyhľadávania výrazu', 'Search results for'],
        },
    },
};

export const t = (label, replacements) => {
    const subsite = getActiveSubsite();
    const lang = getCurrentLanguage();
    // work on a local copy so callers' arrays aren't mutated by shift() below
    // (a shared array reused across renders would otherwise get drained)
    const queue = Array.isArray(replacements) ? [...replacements] : null;

    // Check if there is a subsite override for the label first
    const labelPath = typeof label === 'string' ? label : labelPaths.get(label);
    if (labelPath && subsite && subsiteOverrides[subsite]) {
        const parts = labelPath.split('.');
        let override = subsiteOverrides[subsite];
        for (const part of parts) {
            override = override?.[part];
        }
        if (override) {
            let tl = override;
            if (Array.isArray(override)) {
                tl = override[0] ?? '';
                if (lang === languages.en) {
                    tl = override[1] ?? tl;
                }
            }
            if (queue) {
                tl = tl.replace(/%[dfis]/g, (match) => {
                    return queue.length > 0 ? queue.shift() : match;
                });
            }
            return tl;
        }
    }

    let tl = label;
    if (Array.isArray(label)) {
        tl = label[0] ?? '';
        if (lang === languages.en) {
            tl = label[1] ?? tl;
        }
    } else if (labels[label] ?? false) {
        return t(labels[label], replacements);
    }
    if (queue) {
        tl = tl.replace(/%[dfis]/g, (match) => {
            return queue.length > 0 ? queue.shift() : match;
        });
    }
    return tl;
};
