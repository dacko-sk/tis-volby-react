import { labels as landingLabels } from './dictionary-landing';
import { getActiveSubsite, getCurrentLanguage, languages } from './languages';

const deepMerge = (target, ...sources) => {
    if (!sources.length) return target;
    const source = sources.shift();

    if (
        source &&
        typeof target === 'object' &&
        typeof source === 'object' &&
        !Array.isArray(target) &&
        !Array.isArray(source)
    ) {
        Object.keys(source).forEach((key) => {
            if (
                typeof source[key] === 'object' &&
                !Array.isArray(source[key])
            ) {
                if (!target[key]) Object.assign(target, { [key]: {} });
                deepMerge(target[key], source[key]);
            } else {
                Object.assign(target, { [key]: source[key] });
            }
        });
    }

    return deepMerge(target, ...sources);
};

// Deep merge all dictionaries
export const labels = {};
deepMerge(labels, landingLabels);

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
