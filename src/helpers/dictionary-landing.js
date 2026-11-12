import {
    assetDeclarationsColumns as ac,
    donationsColumns as dc,
    elections as el,
    transactionsColumns as tc,
} from './constants';
import { getCurrentLanguage, languages } from './languages';

import { transparencyIndicators as ati } from './wp';
import { municipalTypes as mt } from '../hooks/AccountsData';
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
        yearsTitle: [
            'Výška darov podľa rokov',
            'Sum of donations by year',
        ],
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
    },
    party: {
        supportedCandidates: ['Podporení kandidáti', 'Supported Candidates'],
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
};

export const t = (label, replacements) => {
    let tl = label;
    if (Array.isArray(label)) {
        tl = label[0] ?? '';
        if (getCurrentLanguage() === languages.en) {
            tl = label[1] ?? tl;
        }
    } else if (labels[label] ?? false) {
        return t(labels[label], replacements);
    }
    if (Array.isArray(replacements)) {
        // Use a regular expression to match placeholders (%s or %i)
        tl = tl.replace(/%[dfis]/g, (match) => {
            // Replace %s with the next string from the array
            // Return the placeholder if no replacement is available
            return replacements.length > 0 ? replacements.shift() : match;
        });
    }
    return tl;
};
