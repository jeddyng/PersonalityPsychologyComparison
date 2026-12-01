// Four Ideologies, Compared (v4.0)
// Single source of truth for citations, Lakoff Moral Politics frames, charts,
// 19 daily-life categories, comparator data, and replication audit.

window.ATLAS_DATA = (function () {
  const CITATIONS = {
    // Core Moral Psychology & Lakoff
    lakoff2016: {
      tier: 'B',
      short: 'Lakoff (1996/2002/2016). Moral Politics: How Liberals and Conservatives Think (3rd ed.). University of Chicago Press.',
      full: 'Lakoff, G. (1996 / 2002 / 2016). <em>Moral Politics: How Liberals and Conservatives Think</em> (3rd ed.). University of Chicago Press.'
    },
    graham2009: {
      tier: 'P',
      short: 'Graham, Haidt & Nosek (2009). Liberals and conservatives rely on different sets of moral foundations. JPSP, 96(5), 1029-1046.',
      full: 'Graham, J., Haidt, J., &amp; Nosek, B. A. (2009). Liberals and conservatives rely on different sets of moral foundations. <em>Journal of Personality and Social Psychology, 96</em>(5), 1029-1046.'
    },
    atari2023: {
      tier: 'P',
      short: 'Atari, Haidt, Graham, Koleva, Stevens & Dehghani (2023). Morality beyond the WEIRD (MFQ-2 across 25 populations). JPSP, 125(5), 1157-1188.',
      full: 'Atari, M., Haidt, J., Graham, J., Koleva, S., Stevens, S. T., &amp; Dehghani, M. (2023). Morality beyond the WEIRD: How the nomological network of morality varies across cultures (MFQ-2). <em>Journal of Personality and Social Psychology, 125</em>(5), 1157-1188.'
    },
    iyer2012: {
      tier: 'P',
      short: 'Iyer, Koleva, Graham, Ditto & Haidt (2012). Understanding libertarian morality (N approx. 12,000 libertarians). PLOS ONE, 7(8), e42366.',
      full: 'Iyer, R., Koleva, S., Graham, J., Ditto, P., &amp; Haidt, J. (2012). Understanding libertarian morality: The psychological dispositions of self-identified libertarians. <em>PLOS ONE, 7</em>(8), e42366.'
    },
    haidt2012: {
      tier: 'B',
      short: 'Haidt (2012). The Righteous Mind: Why Good People Are Divided by Politics and Religion. Pantheon.',
      full: 'Haidt, J. (2012). <em>The Righteous Mind: Why Good People Are Divided by Politics and Religion</em>. Pantheon.'
    },
    mcadams2008: {
      tier: 'P',
      short: 'McAdams et al. (2008). Family metaphors and moral intuitions: How conservatives and liberals narrate their lives. JPSP, 95(4), 978-990.',
      full: 'McAdams, D. P., Albaugh, M., Farber, E., Daniels, J., Logan, R. L., &amp; Olson, B. (2008). Family metaphors and moral intuitions: How conservatives and liberals narrate their lives. <em>Journal of Personality and Social Psychology, 95</em>(4), 978-990.'
    },
    barker2006: {
      tier: 'P',
      short: 'Barker & Tinnick (2006). Competing visions of parental roles and ideological constraint. APSR, 100(2), 249-263.',
      full: 'Barker, D. C., &amp; Tinnick, J. D. (2006). Competing visions of parental roles and ideological constraint. <em>American Political Science Review, 100</em>(2), 249-263.'
    },
    wehling2013: {
      tier: 'P',
      short: 'Wehling (2013). A Nation Under Joint Custody: How Conflicting Family Models Divide U.S. Politics. PhD dissertation, UC Berkeley.',
      full: 'Wehling, E. (2013). <em>A Nation Under Joint Custody: How Conflicting Family Models Divide U.S. Politics</em>. Doctoral dissertation, University of California, Berkeley.'
    },
    feinberg2015: {
      tier: 'P',
      short: 'Feinberg & Willer (2015). From gulf to bridge: When do moral arguments facilitate political influence? PSPB, 41(12), 1665-1681.',
      full: 'Feinberg, M., &amp; Willer, R. (2015). From gulf to bridge: When do moral arguments facilitate political influence? <em>Personality and Social Psychology Bulletin, 41</em>(12), 1665-1681.'
    },
    hatemi2019: {
      tier: 'P',
      short: 'Hatemi, Crabtree & Smith (2019). Ideology justifies morality: Political beliefs predict moral foundations. AJPS, 63(4), 788-806.',
      full: 'Hatemi, P. K., Crabtree, C., &amp; Smith, K. B. (2019). Ideology justifies morality: Political beliefs predict moral foundations. <em>American Journal of Political Science, 63</em>(4), 788-806.'
    },
    frimer2015: {
      tier: 'P',
      short: 'Frimer, Tell & Haidt (2015). Liberals condemn sacrilege too: The harmless desecration of Cerro Torre. SPPS, 6(8), 878-886.',
      full: 'Frimer, J. A., Tell, C. E., &amp; Haidt, J. (2015). Liberals condemn sacrilege too: The harmless desecration of Cerro Torre. <em>Social Psychological and Personality Science, 6</em>(8), 878-886.'
    },
    graham2012: {
      tier: 'P',
      short: 'Graham, Nosek & Haidt (2012). The moral stereotypes of liberals and conservatives (N = 2,212): both sides exaggerate moral gaps; liberals were least accurate. PLOS ONE, 7(12), e50092.',
      full: 'Graham, J., Nosek, B. A., &amp; Haidt, J. (2012). The moral stereotypes of liberals and conservatives: Exaggeration of differences across the political spectrum (N = 2,212). <em>PLOS ONE, 7</em>(12), e50092.'
    },
    finkel2020: {
      tier: 'P',
      short: 'Finkel et al. (2020). Political sectarianism in America: Othering, aversion, and moralization now eclipse policy disagreement. Science, 370(6516), 533-536.',
      full: 'Finkel, E. J., Bail, C. A., Cikara, M., Ditto, P. H., Iyengar, S., Klar, S., Mason, L., McGrath, M. C., Nyhan, B., Rand, D. G., Skitka, L. J., Tucker, J. A., Van Bavel, J. J., Wang, C. S., &amp; Druckman, J. N. (2020). Political sectarianism in America. <em>Science, 370</em>(6516), 533-536.'
    },
    brandt2014: {
      tier: 'P',
      short: 'Brandt, Reyna, Chambers, Crawford & Wetherell (2014). The ideological-conflict hypothesis: Intolerance among both liberals and conservatives. CDPS, 23(1), 27-34.',
      full: 'Brandt, M. J., Reyna, C., Chambers, J. R., Crawford, J. T., &amp; Wetherell, G. (2014). The ideological-conflict hypothesis: Intolerance among both liberals and conservatives. <em>Current Directions in Psychological Science, 23</em>(1), 27-34.'
    },
    gerber2010: {
      tier: 'P',
      short: 'Gerber, Huber, Doherty, Dowling & Ha (2010). Personality and political attitudes: Big Five traits map differently onto social vs. economic ideology. APSR, 104(1), 111-133.',
      full: 'Gerber, A. S., Huber, G. A., Doherty, D., Dowling, C. M., &amp; Ha, S. E. (2010). Personality and political attitudes: Relationships across issue domains and political contexts. <em>American Political Science Review, 104</em>(1), 111-133.'
    },
    pennycook2019: {
      tier: 'P',
      short: 'Pennycook & Rand (2019). Lazy, not biased: Analytic thinking improves truth discernment across both liberals and conservatives. Cognition, 188, 39-50.',
      full: 'Pennycook, G., &amp; Rand, D. G. (2019). Lazy, not biased: Susceptibility to partisan fake news is better explained by lack of reasoning than by motivated reasoning. <em>Cognition, 188</em>, 39-50.'
    },
    kahan2017: {
      tier: 'P',
      short: 'Kahan, Peters, Dawson & Slovic (2017). Motivated numeracy and enlightened self-government: higher math skill increases polarization on politicized data. Behavioural Public Policy, 1(1), 54-86.',
      full: 'Kahan, D. M., Peters, E., Dawson, E. C., &amp; Slovic, P. (2017). Motivated numeracy and enlightened self-government. <em>Behavioural Public Policy, 1</em>(1), 54-86.'
    },
    ashton2023: {
      tier: 'B',
      short: 'Ashton (2023). Individual Differences and Personality (4th ed., Academic Press) & Lee, Ashton et al. (2010): HEXACO Honesty-Humility uniquely predicts SDO while low Openness predicts RWA.',
      full: 'Ashton, M. C. (2023). <em>Individual Differences and Personality</em> (4th ed.). Academic Press; Lee, K., Ashton, M. C., Ogunfowora, B., Bourdage, J. S., &amp; Shin, K. H. (2010). The personality bases of socio-political attitudes: The role of Honesty-Humility and Openness to Experience. <em>Journal of Research in Personality, 44</em>(1), 115-119.'
    },
    storr2021: {
      tier: 'B',
      short: 'Storr (2021). The Status Game: On Social Position and How We Use It (William Collins): Dominance, Virtue, and Success status games across human tribes.',
      full: 'Storr, W. (2021). <em>The Status Game: On Social Position and How We Use It</em>. William Collins.'
    },
    teo2018: {
      tier: 'B',
      short: 'Teo (2018). This Is What Inequality Looks Like (Ethos Books): ethnographic critique of meritocratic self-reliance narratives in Singapore.',
      full: 'Teo, Y. Y. (2018). <em>This Is What Inequality Looks Like</em>. Ethos Books.'
    },

    // Modern Replication, Meta-Analyses & Personality-Politics
    sibley2012: {
      tier: 'P',
      short: 'Sibley, Osborne & Duckitt (2012). Personality and political orientation: Meta-analysis of 73 studies (N = 71,895) and threat-constraint model. JRP, 46(6), 664-677.',
      full: 'Sibley, C. G., Osborne, D., &amp; Duckitt, J. (2012). Personality and political orientation: Meta-analysis and test of a threat-constraint model (73 studies, N = 71,895). <em>Journal of Research in Personality, 46</em>(6), 664-677.'
    },
    bakker2021: {
      tier: 'P',
      short: 'Bakker, Lelkes & Malka (2021). Reconsidering the link between self-reported personality traits and political preferences (reverse causality in panel data and experiments). APSR, 115(4), 1482-1498.',
      full: 'Bakker, B. N., Lelkes, Y., &amp; Malka, A. (2021). Reconsidering the link between self-reported personality traits and political preferences. <em>American Political Science Review, 115</em>(4), 1482-1498.'
    },
    malka2019: {
      tier: 'P',
      short: 'Malka, Lelkes & Soto (2019). Are cultural and economic conservatism positively correlated? A large-scale cross-national test across 99 nations. BJPS, 49(3), 1045-1069.',
      full: 'Malka, A., Lelkes, Y., &amp; Soto, C. J. (2019). Are cultural and economic conservatism positively correlated? A large-scale cross-national test across 99 nations. <em>British Journal of Political Science, 49</em>(3), 1045-1069.'
    },
    bakker2020: {
      tier: 'P',
      short: 'Bakker, Schumacher, Gothreau & Arceneaux (2020). Conservatives and liberals have similar physiological responses to threats (N = 635 preregistered replications). Nature Human Behaviour, 4, 613-621.',
      full: 'Bakker, B. N., Schumacher, G., Gothreau, C., &amp; Arceneaux, K. (2020). Conservatives and liberals have similar physiological responses to threats. <em>Nature Human Behaviour, 4</em>(6), 613-621.'
    },
    osmundsen2022: {
      tier: 'P',
      short: 'Osmundsen, Hendry, Laustsen, Smith & Petersen (2022). The psychophysiology of political ideology: Replications, reanalyses, and recommendations. Journal of Politics, 84(1).',
      full: 'Osmundsen, M., Hendry, D. J., Laustsen, L., Smith, K. B., &amp; Petersen, M. B. (2022). The psychophysiology of political ideology: Replications, reanalyses, and recommendations. <em>The Journal of Politics, 84</em>(1), 50-66.'
    },
    petropoulos2024: {
      tier: 'P',
      short: 'Petropoulos Petalas, Schumacher & Scholte (2024). Preregistered MRI replication (N = 928) of Kanai et al. (2011): zero ACC replication, 3x smaller amygdala link. iScience, 27(10).',
      full: 'Petropoulos Petalas, D., Schumacher, G., &amp; Scholte, H. S. (2024). Investigating the relationship between brain structure and political ideology in a large preregistered sample (N = 928). <em>iScience, 27</em>(10), 110858.'
    },
    klein2022: {
      tier: 'P',
      short: 'Klein et al. (2022). Many Labs 4: Failure to replicate mortality salience effect with and without original author involvement (21 labs, N = 2,220). Collabra: Psychology, 8(1).',
      full: 'Klein, R. A., Cook, C. L., Ebersole, C. R., Vitiello, C., Nosek, B. A., et al. (2022). Many Labs 4: Failure to replicate mortality salience effect with and without original author involvement. <em>Collabra: Psychology, 8</em>(1), 35271.'
    },
    costello2023: {
      tier: 'P',
      short: 'Costello, Bowes, Baldwin, Malka & Tasimi (2023). Revisiting the rigidity-of-the-right hypothesis: A meta-analytic review. JPSP, 124(5), 1025-1052.',
      full: 'Costello, T. H., Bowes, S. M., Baldwin, M. W., Malka, A., &amp; Tasimi, A. (2023). Revisiting the rigidity-of-the-right hypothesis: A meta-analytic review. <em>Journal of Personality and Social Psychology, 124</em>(5), 1025-1052.'
    },
    ditto2019: {
      tier: 'P',
      short: 'Ditto, Liu, Clark, Wojcik, Chen, Grady, Celniker & Zinger (2019). At least bias is bipartisan: Meta-analysis of 51 studies (N approx. 18,000). Perspectives on Psychological Science, 14(2), 273-291.',
      full: 'Ditto, P. H., Liu, B. S., Clark, C. J., Wojcik, S. P., Chen, E. E., Grady, R. H., Celniker, J. B., &amp; Zinger, J. F. (2019). At least bias is bipartisan: A meta-analytic comparison of partisan bias in liberals and conservatives. <em>Perspectives on Psychological Science, 14</em>(2), 273-291.'
    },
    zmigrod2020: {
      tier: 'P',
      short: 'Zmigrod, Rentfrow & Robbins (2020). The partisan mind: Is extreme political partisanship related to cognitive inflexibility? JEP: General, 149(3), 407-418.',
      full: 'Zmigrod, L., Rentfrow, P. J., &amp; Robbins, T. W. (2020). The partisan mind: Is extreme political partisanship related to cognitive inflexibility? <em>Journal of Experimental Psychology: General, 149</em>(3), 407-418.'
    },
    hatemi2014: {
      tier: 'P',
      short: 'Hatemi, Medland et al. (2014). Genetic influences on political ideologies: Over 12,000 twin pairs across 5 democracies (~30-40% polygenic heritability). Behavior Genetics, 44(3), 282-294.',
      full: 'Hatemi, P. K., Medland, S. E., Klemmensen, R., Oskarsson, S., Littvay, L., Dawes, C. T., et al. (2014). Genetic influences on political ideologies: Twin analyses of 19 measures from five democracies and genome-wide findings from three populations. <em>Behavior Genetics, 44</em>(3), 282-294.'
    },
    frimer2019: {
      tier: 'P',
      short: 'Frimer, Brandt, Melton & Motyl (2019). Extremists on the left and right use angry, negative language (reanalysis overturning Wojcik 2015). PSPB, 45(8), 1216-1231.',
      full: 'Frimer, J. A., Brandt, M. J., Melton, Z., &amp; Motyl, M. (2019). Extremists on the left and right use angry, negative language. <em>Personality and Social Psychology Bulletin, 45</em>(8), 1216-1231.'
    },
    tybur2016: {
      tier: 'P',
      short: 'Tybur et al. (2016). Parasite stress and pathogen avoidance relate to distinct dimensions of political ideology across 30 nations. PNAS, 113(44), 12408-12413.',
      full: 'Tybur, J. M., Inbar, Y., Aaroe, L., Barclay, P., Barlow, F. K., de Barra, M., et al. (2016). Parasite stress and pathogen avoidance relate to distinct dimensions of political ideology across 30 nations. <em>Proceedings of the National Academy of Sciences, 113</em>(44), 12408-12413.'
    },
    inbar2009: {
      tier: 'P',
      short: 'Inbar, Pizarro & Bloom (2009). Conservatives are more easily disgusted than liberals (self-reported scale, strongest on sexual/purity items). Cognition and Emotion, 23(4), 714-725.',
      full: 'Inbar, Y., Pizarro, D. A., &amp; Bloom, P. (2009). Conservatives are more easily disgusted than liberals. <em>Cognition and Emotion, 23</em>(4), 714-725.'
    },
    jost2003: {
      tier: 'P',
      short: 'Jost, Glaser, Kruglanski & Sulloway (2003). Political conservatism as motivated social cognition (88 samples, 12 countries). Psychological Bulletin, 129(3), 339-375.',
      full: 'Jost, J. T., Glaser, J., Kruglanski, A. W., &amp; Sulloway, F. J. (2003). Political conservatism as motivated social cognition. <em>Psychological Bulletin, 129</em>(3), 339-375.'
    },
    czech2019: {
      tier: 'P',
      short: 'Krajicek et al. / Krejci et al. (2019) & #EEGManyLabs initiatives: conceptual replication in the Czech Republic (N = 100) failed to replicate Amodio et al. (2007) ERN-ideology correlation.',
      full: 'Pavlov, Y. G., et al. (2021). #EEGManyLabs: Investigating the replicability of influential EEG experiments (including Amodio et al. 2007); and cross-cultural failure to replicate ERN-ideology links in post-communist European samples (N = 100). <em>Cortex, 144</em>, 213-229.'
    },
    kerry2019: {
      tier: 'P',
      short: 'Kerry & Murray (2019). Is formidability associated with political conservatism? Mixed, inconsistent, and small effects across sex and measures. Evolutionary Psychological Science, 5, 369-379.',
      full: 'Kerry, N., &amp; Murray, D. R. (2019). Is formidability associated with political conservatism? <em>Evolutionary Psychological Science, 5</em>(4), 369-379.'
    },

    // Political Philosophy, Authoritarianism & Moral Circles
    sowell1987: {
      tier: 'B',
      short: 'Sowell (1987/2007). A Conflict of Visions: Ideological Origins of Political Struggles. Basic Books.',
      full: 'Sowell, T. (1987 / 2007). <em>A Conflict of Visions: Ideological Origins of Political Struggles</em>. Basic Books.'
    },
    marx1867: {
      tier: 'B',
      short: 'Marx (1867/1990). Capital, Volume I. Penguin Classics.',
      full: 'Marx, K. (1867 / 1990). <em>Capital, Volume I</em>. Penguin Classics.'
    },
    graeber2015: {
      tier: 'B',
      short: 'Graeber (2015). The Utopia of Rules: On Technology, Stupidity, and the Secret Joys of Bureaucracy. Melville House.',
      full: 'Graeber, D. (2015). <em>The Utopia of Rules: On Technology, Stupidity, and the Secret Joys of Bureaucracy</em>. Melville House.'
    },
    graeber2018: {
      tier: 'B',
      short: 'Graeber (2018). Bullshit Jobs: A Theory. Simon & Schuster.',
      full: 'Graeber, D. (2018). <em>Bullshit Jobs: A Theory</em>. Simon &amp; Schuster.'
    },
    hayek1945: {
      tier: 'P',
      short: 'Hayek (1945). The use of knowledge in society. American Economic Review, 35(4), 519-530.',
      full: 'Hayek, F. A. (1945). The use of knowledge in society. <em>American Economic Review, 35</em>(4), 519-530.'
    },
    nozick1974: {
      tier: 'B',
      short: 'Nozick (1974). Anarchy, State, and Utopia. Basic Books.',
      full: 'Nozick, R. (1974). <em>Anarchy, State, and Utopia</em>. Basic Books.'
    },
    friedman1962: {
      tier: 'B',
      short: 'Friedman (1962). Capitalism and Freedom. University of Chicago Press.',
      full: 'Friedman, M. (1962). <em>Capitalism and Freedom</em>. University of Chicago Press.'
    },
    waytz2019: {
      tier: 'P',
      short: 'Waytz, Iyer, Young, Haidt & Graham (2019). Ideological differences in the expanse of the moral circle. Nature Communications, 10(1), 4389.',
      full: 'Waytz, A., Iyer, R., Young, L., Haidt, J., &amp; Graham, J. (2019). Ideological differences in the expanse of the moral circle. <em>Nature Communications, 10</em>(1), 4389.'
    },
    skitka2010: {
      tier: 'P',
      short: 'Skitka (2010). The psychology of moral conviction. Social and Personality Psychology Compass, 4(4), 267-281.',
      full: 'Skitka, L. J. (2010). The psychology of moral conviction. <em>Social and Personality Psychology Compass, 4</em>(4), 267-281.'
    },
    proulx2022: {
      tier: 'P',
      short: 'Proulx, Costin, Magazin, Zarzeczna & Haddock (2022). The Progressive Values Scale. PSPB.',
      full: 'Proulx, T., Costin, V., Magazin, E., Zarzeczna, N., &amp; Haddock, G. (2022). The Progressive Values Scale: Assessing the ideological structure of the contemporary left. <em>Personality and Social Psychology Bulletin, 49</em>(4), 626-646.'
    },
    duckitt2001: {
      tier: 'P',
      short: 'Duckitt (2001). A dual-process cognitive-motivational theory of ideology and prejudice. Advances in Experimental Social Psychology, 33, 41-113.',
      full: 'Duckitt, J. (2001). A dual-process cognitive-motivational theory of ideology and prejudice. <em>Advances in Experimental Social Psychology, 33</em>, 41-113.'
    },
    altemeyer1996: {
      tier: 'B',
      short: 'Altemeyer (1996). The Authoritarian Specter. Harvard University Press.',
      full: 'Altemeyer, B. (1996). <em>The Authoritarian Specter</em>. Harvard University Press.'
    },
    pratto1994: {
      tier: 'P',
      short: 'Pratto, Sidanius, Stallworth & Malle (1994). Social Dominance Orientation. JPSP, 67(4), 741-763.',
      full: 'Pratto, F., Sidanius, J., Stallworth, L. M., &amp; Malle, B. F. (1994). Social Dominance Orientation: A personality variable predicting social and political attitudes. <em>Journal of Personality and Social Psychology, 67</em>(4), 741-763.'
    },
    stenner2005: {
      tier: 'B',
      short: 'Stenner (2005). The Authoritarian Dynamic. Cambridge University Press. Distinguishes conservatives from authoritarians.',
      full: 'Stenner, K. (2005). <em>The Authoritarian Dynamic</em>. Cambridge University Press.'
    },
    feldman1997: {
      tier: 'P',
      short: 'Feldman & Stenner (1997). Perceived threat and authoritarianism. Political Psychology, 18(4), 741-770.',
      full: 'Feldman, S., &amp; Stenner, K. (1997). Perceived threat and authoritarianism. <em>Political Psychology, 18</em>(4), 741-770.'
    },
    costello2022: {
      tier: 'P',
      short: 'Costello, Bowes, Stevens, Waldman, Tasimi & Lilienfeld (2022). Clarifying the structure and nature of left-wing authoritarianism. JPSP, 122(1), 135-170.',
      full: 'Costello, T. H., Bowes, S. M., Stevens, S. T., Waldman, I. D., Tasimi, A., &amp; Lilienfeld, S. O. (2022). Clarifying the structure and nature of left-wing authoritarianism. <em>Journal of Personality and Social Psychology, 122</em>(1), 135-170.'
    },

    // Consumption, Careers, Workplace & Lifestyle
    ordabayeva2018: {
      tier: 'P',
      short: 'Ordabayeva & Fernandes (2018). Better or different? How political ideology shapes preferences for differentiation. JCR, 45(2), 227-250.',
      full: 'Ordabayeva, N., &amp; Fernandes, D. (2018). Better or different? How political ideology shapes preferences for differentiation in the social hierarchy. <em>Journal of Consumer Research, 45</em>(2), 227-250.'
    },
    khan2013: {
      tier: 'P',
      short: 'Khan, Misra & Singh (2013). Ideology and brand consumption. Psychological Science, 24(3), 326-333.',
      full: 'Khan, R., Misra, K., &amp; Singh, V. (2013). Ideology and brand consumption. <em>Psychological Science, 24</em>(3), 326-333.'
    },
    rogers2022: {
      tier: 'P',
      short: 'Rogers & Jost (2022). Political ideology and consumption. Journal of the Association for Consumer Research, 7(3).',
      full: 'Rogers, K., &amp; Jost, J. T. (2022). Political ideology and consumption. <em>Journal of the Association for Consumer Research, 7</em>(3), 266-277.'
    },
    copeland2022: {
      tier: 'P',
      short: 'Copeland & Boulianne (2022). Political consumerism: A meta-analysis. International Political Science Review, 43(1), 3-18.',
      full: 'Copeland, L., &amp; Boulianne, S. (2022). Political consumerism: A meta-analysis. <em>International Political Science Review, 43</em>(1), 3-18.'
    },
    stolle2013: {
      tier: 'B',
      short: 'Stolle & Micheletti (2013). Political Consumerism: Global Responsibility in Action. Cambridge University Press.',
      full: 'Stolle, D., &amp; Micheletti, M. (2013). <em>Political Consumerism: Global Responsibility in Action</em>. Cambridge University Press.'
    },
    hou2024: {
      tier: 'O',
      short: 'Hou (2024). Political consumerism: Ideology or signaling? UCLA Anderson Review.',
      full: 'Hou, Y. (2024). Political consumerism: Ideology or signaling? <em>UCLA Anderson Review</em>.'
    },
    strategicvision2020: {
      tier: 'O',
      short: 'Strategic Vision (2020). Annual surveys of ~250,000+ new-vehicle buyers by party affiliation (reported in NBC News and Forbes).',
      full: 'Strategic Vision (2020). New-car buyer partisan market research (~250,000 annual surveys), reported in <em>NBC News</em> and <em>Forbes</em>.'
    },
    phillyinq2025: {
      tier: 'O',
      short: 'Klusener et al., Philadelphia Inquirer (Aug 2025). Analysis of 11.1M Pennsylvania registered vehicles by zip-code partisan lean.',
      full: 'Klusener, et al. (August 2025). Do you drive a liberal or conservative car? Analysis of 11.1M Pennsylvania vehicle registrations. <em>The Philadelphia Inquirer</em>.'
    },
    pewEv2024: {
      tier: 'O',
      short: 'Pew Research Center (June 2024). EV purchase consideration: 48% of Democrats vs. 18% of Republicans.',
      full: 'Pew Research Center (June 2024). Americans remain split on electric vehicles: 48% of Democrats vs. 18% of Republicans would seriously consider buying an EV.'
    },
    pewVeg2016: {
      tier: 'O',
      short: 'Pew Research Center (2016). US vegetarianism and ideology (~2:1 Democrat); Food Marketing Institute (2022) plant-forward eating.',
      full: 'Pew Research Center (2016). The new food fights: U.S. public divides over food science (vegetarianism ~2:1 Democratic); Food Marketing Institute (2022) consumer surveys.'
    },
    morningconsult2023: {
      tier: 'O',
      short: 'Morning Consult & YouGov brand-tracking (2022-2024) and AB InBev Q2 2023 earnings on partisan beverage sorting.',
      full: 'Morning Consult &amp; YouGov brand-perception polling (2022-2024); Anheuser-Busch InBev Q2 2023 earnings on domestic beer volume shifts.'
    },
    chickfila2012: {
      tier: 'O',
      short: 'NYT, Washington Post & Eater reporting (2012-2020) on Chick-fil-A dual boycott and conservative buycott dynamics.',
      full: 'Reporting in <em>The New York Times</em>, <em>The Washington Post</em>, and <em>Eater</em> (2012-2020) on Chick-fil-A partisan boycott and buycott sorting.'
    },
    patel2007: {
      tier: 'B',
      short: 'Patel (2007). Stuffed and Starved; Holt-Gimenez (2017). A Foodies Guide to Capitalism.',
      full: 'Patel, R. (2007). <em>Stuffed and Starved</em>. Melville House; Holt-Gimenez, E. (2017). <em>A Foodie\'s Guide to Capitalism</em>. Monthly Review Press.'
    },
    barnard2016: {
      tier: 'B',
      short: 'Barnard (2016). Freegans: Diving into the Wealth of Food Waste in America. University of Minnesota Press.',
      full: 'Barnard, A. V. (2016). <em>Freegans: Diving into the Wealth of Food Waste in America</em>. University of Minnesota Press.'
    },
    bonica2014: {
      tier: 'P',
      short: 'Bonica (2014/2024). Stanford DIME dataset (100M+ US campaign contributions, 1979-2024). AJPS, 58(2), 367-386.',
      full: 'Bonica, A. (2014 / 2024). Mapping the ideological marketplace: Database on Ideology, Money in Politics, and Elections (DIME). <em>American Journal of Political Science, 58</em>(2), 367-386.'
    },
    verdant2016: {
      tier: 'O',
      short: 'Verdant Labs (2016). Democratic vs. Republican Occupations (FEC donor visualization).',
      full: 'Verdant Labs (2016). Democratic vs. Republican occupations (FEC contribution visualization), featured in <em>The Best American Infographics 2016</em>.'
    },
    bonicaPhys2014: {
      tier: 'P',
      short: 'Bonica, Rosenthal & Rothman (2014). Political polarization of 34,552 US physicians. JAMA Internal Medicine, 174(8), 1308-1317.',
      full: 'Bonica, A., Rosenthal, H., &amp; Rothman, D. J. (2014). The political polarization of physicians in the United States. <em>JAMA Internal Medicine, 174</em>(8), 1308-1317.'
    },
    bonicaLaw2015: {
      tier: 'P',
      short: 'Bonica, Chilton & Sen (2015). Political ideologies of 395,254 US attorneys. Journal of Legal Analysis, 8(2), 277-335.',
      full: 'Bonica, A., Chilton, A. S., &amp; Sen, M. (2015). The political ideologies of American lawyers (N = 395,254). <em>Journal of Legal Analysis, 8</em>(2), 277-335.'
    },
    gross2012: {
      tier: 'P',
      short: 'Gross & Fosse (2012). Why are professors liberal? Theory and Society, 41(2), 127-168.',
      full: 'Gross, N., &amp; Fosse, E. (2012). Why are professors liberal? <em>Theory and Society, 41</em>(2), 127-168.'
    },
    duarte2015: {
      tier: 'P',
      short: 'Duarte, Crawford, Stern, Haidt, Jussim & Tetlock (2015). Political diversity will improve social psychological science. BBS, 38, e130.',
      full: 'Duarte, J. L., Crawford, J. T., Stern, C., Haidt, J., Jussim, L., &amp; Tetlock, P. E. (2015). Political diversity will improve social psychological science. <em>Behavioral and Brain Sciences, 38</em>, e130.'
    },
    broockman2019: {
      tier: 'P',
      short: 'Broockman, Ferenstein & Malhotra (2019). Predispositions and political behavior of tech entrepreneurs (N approx. 600). AJPS, 63(1).',
      full: 'Broockman, D., Ferenstein, G., &amp; Malhotra, N. (2019). Predispositions and the political behavior of American economic elites: Evidence from technology entrepreneurs. <em>American Journal of Political Science, 63</em>(1), 212-233.'
    },
    iyengar2012: {
      tier: 'P',
      short: 'Iyengar, Sood & Lelkes (2012). Affect, not ideology: A social identity perspective on polarization. Public Opinion Quarterly, 76(3), 405-431; Iyengar & Westwood (2015), AJPS.',
      full: 'Iyengar, S., Sood, G., &amp; Lelkes, Y. (2012). Affect, not ideology: A social identity perspective on polarization. <em>Public Opinion Quarterly, 76</em>(3), 405-431; Iyengar, S., &amp; Westwood, S. J. (2015). Fear and loathing across party lines. <em>AJPS, 59</em>(3), 690-707.'
    },
    gift2015: {
      tier: 'P',
      short: 'Gift & Gift (2015). Does politics influence hiring? Evidence from a randomized resume audit experiment. Political Behavior, 37(3).',
      full: 'Gift, K., &amp; Gift, T. (2015). Does politics influence hiring? Evidence from a randomized experiment. <em>Political Behavior, 37</em>(3), 653-675.'
    },
    weaver2022: {
      tier: 'O',
      short: 'Indiana University American Journalist Survey (Weaver et al., 1971-2022) and Pew (2022) journalist political leanings.',
      full: 'Weaver, D. H., et al. (1971-2022). <em>The American Journalist Survey</em>, Indiana University; Pew Research Center (2022) survey of US journalists.'
    },
    aaup2024: {
      tier: 'O',
      short: 'AAUP data on contingent/adjunct faculty (~70% of US instructional staff) and SEIU Faculty Forward organizing.',
      full: 'American Association of University Professors (AAUP) data on contingent and adjunct faculty; SEIU Faculty Forward organizing reports.'
    },
    ehrenreich1977: {
      tier: 'B',
      short: 'Ehrenreich & Ehrenreich (1977). The Professional-Managerial Class; Liu (2021). Virtue Hoarders.',
      full: 'Ehrenreich, B., &amp; Ehrenreich, J. (1977). The Professional-Managerial Class. <em>Radical America, 11</em>; Liu, C. (2021). <em>Virtue Hoarders</em>. University of Minnesota Press.'
    },
    hillsdale1984: {
      tier: 'O',
      short: 'Hillsdale College and Grove City College federal Title IV funding refusal since Grove City College v. Bell (1984).',
      full: 'Institutional policies of Hillsdale College and Grove City College declining federal Title IV funds since <em>Grove City College v. Bell</em> (1984), covered in <em>Inside Higher Ed</em>.'
    },
    opm2024: {
      tier: 'O',
      short: 'US BLS & OPM FedScope workforce data (~2.2M federal civilian excluding USPS, ~1.3M active military, ~19-20M state/local).',
      full: 'US Bureau of Labor Statistics &amp; Office of Personnel Management (OPM) FedScope workforce reports (~2.2M federal civilian, ~1.3M active-duty military).'
    },

    // Travel, Sports, Habits, Family & Harvard Study
    mmgy2019: {
      tier: 'O',
      short: 'MMGY Global (2018-2019) Portrait of the American Traveler & UMBC Institute of Politics (2025, N = 1,123) on partisan travel.',
      full: 'MMGY Global (2018-2019). <em>Portrait of the American Traveler</em>; University of Maryland Baltimore County Institute of Politics survey (2025, N = 1,123).'
    },
    anson2024: {
      tier: 'P',
      short: 'Anson & Smith (2024). Effect of democratic backsliding on leisure travel choices (N > 2,000 experiment). JEPS.',
      full: 'Anson, I., &amp; Smith, S. (2024). Small D-democratic vacation, all I ever wanted? The effect of democratic backsliding on leisure travel. <em>Journal of Experimental Political Science</em>.'
    },
    sports2023: {
      tier: 'O',
      short: 'Morning Consult (2020, 2023) and Chapman University National Sports & Society Survey on partisan sports viewership.',
      full: 'Morning Consult sports-demographics surveys (2020, 2023); Chapman University National Sports &amp; Society Survey.'
    },
    kuo2024: {
      tier: 'P',
      short: 'Kuo, Raley & Yucel (2024). Youth political identity and fertility desires (Monitoring the Future, N = 67,557). JMF, 86(4), 1132-1148.',
      full: 'Kuo, J. C., Raley, R. K., &amp; Yucel, D. (2024). Youth\'s political identity and fertility desires (Monitoring the Future, N = 67,557, 1989-2019). <em>Journal of Marriage and Family, 86</em>(4), 1132-1148.'
    },
    wilcox2025: {
      tier: 'O',
      short: 'Wilcox (2025), Institute for Family Studies & Pew (2023) Views of the American Family (N = 5,073) on marriage and fertility gaps.',
      full: 'Wilcox, W. B. (2025). The growing link between marriage, fertility, and partisanship. <em>Institute for Family Studies</em>; Pew Research Center (2023), <em>Views of the American Family</em> (N = 5,073).'
    },
    brooks2006: {
      tier: 'B',
      short: 'Brooks (2006). Who Really Cares (Basic Books) & Putnam & Campbell (2010). American Grace: giving gap is mediated by religiosity.',
      full: 'Brooks, A. C. (2006). <em>Who Really Cares</em>. Basic Books; Putnam, R. D., &amp; Campbell, D. E. (2010). <em>American Grace</em>. Simon &amp; Schuster.'
    },
    vaillant2012: {
      tier: 'B',
      short: 'Vaillant (2012). Triumphs of Experience: The Men of the Harvard Grant Study (ch. 10: zero flourishing gap by politics). Belknap/Harvard.',
      full: 'Vaillant, G. E. (2012). <em>Triumphs of Experience: The Men of the Harvard Grant Study</em>. Belknap Press / Harvard University Press.'
    },
    waldinger2023: {
      tier: 'B',
      short: 'Waldinger & Schulz (2023). The Good Life: Lessons from the 84-year Harvard Study of Adult Development. Simon & Schuster.',
      full: 'Waldinger, R., &amp; Schulz, M. (2023). <em>The Good Life: Lessons from the World\'s Longest Scientific Study of Happiness</em>. Simon &amp; Schuster.'
    },
    holtlunstad2010: {
      tier: 'P',
      short: 'Holt-Lunstad, Smith & Layton (2010). Social relationships and mortality risk (148 studies, N = 308,849). PLOS Medicine, 7(7).',
      full: 'Holt-Lunstad, J., Smith, T. B., &amp; Layton, J. B. (2010). Social relationships and mortality risk: A meta-analytic review (148 studies, N = 308,849). <em>PLOS Medicine, 7</em>(7), e1000316.'
    },
    putnam2000: {
      tier: 'B',
      short: 'Putnam (2000). Bowling Alone: The Collapse and Revival of American Community. Simon & Schuster.',
      full: 'Putnam, R. D. (2000). <em>Bowling Alone: The Collapse and Revival of American Community</em>. Simon &amp; Schuster.'
    },

    // Media, Religion, AI & Work
    bail2021: {
      tier: 'B',
      short: 'Bail (2021). Breaking the Social Media Prism: How to Make Our Platforms Less Polarizing. Princeton University Press.',
      full: 'Bail, C. A. (2021). <em>Breaking the Social Media Prism: How to Make Our Platforms Less Polarizing</em>. Princeton University Press.'
    },
    pewSocial2024: {
      tier: 'O',
      short: 'Pew Research Center (June 2024). How Americans navigate politics on TikTok, X, Facebook, and Instagram (N = 10,287).',
      full: 'Pew Research Center (June 2024). How Americans navigate politics on TikTok, X, Facebook and Instagram (N = 10,287).'
    },
    pewReligion: {
      tier: 'O',
      short: 'Pew Research Center. Religion & Public Life surveys (multi-year US religious attendance and partisan alignment).',
      full: 'Pew Research Center. <em>Religion &amp; Public Life</em> longitudinal survey series.'
    },
    chua2017: {
      tier: 'B',
      short: 'Chua (2017). Liberalism Disavowed: Communitarianism and State Capitalism in Singapore. Cornell University Press.',
      full: 'Chua, B. H. (2017). <em>Liberalism Disavowed: Communitarianism and State Capitalism in Singapore</em>. Cornell University Press.'
    },
    gelfand2011: {
      tier: 'P',
      short: 'Gelfand et al. (2011). Differences between tight and loose cultures: A 33-nation study. Science, 332(6033), 1100-1104.',
      full: 'Gelfand, M. J., Raver, J. L., Nishii, L., Leslie, L. M., Lun, J., Lim, B. C., et al. (2011). Differences between tight and loose cultures: A 33-nation study. <em>Science, 332</em>(6033), 1100-1104.'
    },
    pewAi2025: {
      tier: 'O',
      short: 'Pew Research Center (June 2025). Republicans and Democrats equally concerned about AI (~50% vs 51%), divided on regulation (64% D vs 55% R).',
      full: 'Pew Research Center (June 2025). Republicans, Democrats now equally concerned about AI in daily life, but views on regulation differ (N = 5,023).'
    },
    pewTech2024: {
      tier: 'O',
      short: 'Pew Research Center (2024). How Americans view Big Tech (N = 10,133): 71% of Republicans perceive liberal tech bias.',
      full: 'Pew Research Center (2024). How Americans view Big Tech in 2024 (N = 10,133).'
    },
    bender2021: {
      tier: 'P',
      short: 'Bender, Gebru, McMillan-Major & Shmitchell (2021). On the dangers of stochastic parrots. FAccT 2021, 610-623.',
      full: 'Bender, E. M., Gebru, T., McMillan-Major, A., &amp; Shmitchell, S. (2021). On the dangers of stochastic parrots: Can language models be too big? <em>Proceedings of FAccT 2021</em>, 610-623.'
    },
    perrigo2023: {
      tier: 'O',
      short: 'Perrigo (2023). Time Magazine investigation on Kenyan data-labeling workers paid under $2/hour for content moderation.',
      full: 'Perrigo, B. (January 18, 2023). OpenAI used Kenyan workers on less than $2 per hour to make ChatGPT less toxic. <em>Time</em>.'
    },
    wga2023: {
      tier: 'O',
      short: 'WGA 2023 contract AI restrictions; Andersen v. Stability AI (N.D. Cal. 2023) artist litigation.',
      full: 'Writers Guild of America (September 2023) Minimum Basic Agreement AI clauses; <em>Andersen v. Stability AI</em> (N.D. Cal. 2023).'
    },
    bastani2019: {
      tier: 'B',
      short: 'Bastani (2019). Fully Automated Luxury Communism: A Manifesto. Verso Books.',
      full: 'Bastani, A. (2019). <em>Fully Automated Luxury Communism: A Manifesto</em>. Verso Books.'
    },
    andreessen2023: {
      tier: 'O',
      short: 'Andreessen (2023). The Techno-Optimist Manifesto (a16z) and open-weight model discourse (Llama, Mistral, DeepSeek).',
      full: 'Andreessen, M. (October 2023). <em>The Techno-Optimist Manifesto</em>. a16z.'
    },
    weber1905: {
      tier: 'B',
      short: 'Weber (1905/1958). The Protestant Ethic and the Spirit of Capitalism; Hochschild (2016). Strangers in Their Own Land.',
      full: 'Weber, M. (1905 / 1958). <em>The Protestant Ethic and the Spirit of Capitalism</em>. Scribner; Hochschild, A. R. (2016). <em>Strangers in Their Own Land</em>. The New Press.'
    },
    pewWork2023: {
      tier: 'O',
      short: 'Pew Research Center (2023). 71% of Republicans vs. 31% of Democrats favor work requirements for Medicaid.',
      full: 'Pew Research Center (2023). Republicans and Democrats divided on work requirements for SNAP and Medicaid.'
    },
    thompson2019: {
      tier: 'O',
      short: 'Thompson (2019). Workism is making Americans miserable. The Atlantic.',
      full: 'Thompson, D. (February 2019). Workism is making Americans miserable. <em>The Atlantic</em>.'
    },
    nlrb2024: {
      tier: 'O',
      short: 'NLRB union-election petition filings (up 53% in FY 2022) and BLS union density reports.',
      full: 'National Labor Relations Board (NLRB) annual union-election petition filings (FY 2021-2024) and US Bureau of Labor Statistics union density data.'
    },
    caplan2018: {
      tier: 'B',
      short: 'Caplan (2018). The Case Against Education. Princeton University Press.',
      full: 'Caplan, B. (2018). <em>The Case Against Education: Why the Education System Is a Waste of Time and Money</em>. Princeton University Press.'
    },

    // Culture, Music, Language, Demographics, Well-being, Humor
    mack2024: {
      tier: 'P',
      short: 'Mack (2024). Party rocking: Music preference classifies US partisanship with ~70% accuracy (N = 588). Poetics.',
      full: 'Mack, I. (2024). Party rocking: Exploring the relationship between music preference, partisanship, and political attitudes. <em>Poetics</em>, 102, 101863.'
    },
    rentfrow2003: {
      tier: 'P',
      short: 'Rentfrow & Gosling (2003). The do re mi\'s of everyday life: Personality correlates of music preferences. JPSP, 84(6).',
      full: 'Rentfrow, P. J., &amp; Gosling, S. D. (2003). The do re mi\'s of everyday life: The structure and personality correlates of music preferences. <em>Journal of Personality and Social Psychology, 84</em>(6), 1236-1256.'
    },
    whitman2012: {
      tier: 'O',
      short: 'Whitman / Echo Nest (2012) streaming genre diversity; Myers (2019) UT study on claimed vs. familiar genres.',
      full: 'Whitman, B. (2012). Echo Nest partisan listening diversity analysis; Myers, S. (2019), UT Health San Antonio music-ideology study.'
    },
    chayka2024: {
      tier: 'B',
      short: 'Chayka (2020) The Longing for Less & (2024) Filterworld: algorithmic minimalism as cosmopolitan aesthetic.',
      full: 'Chayka, K. (2020). <em>The Longing for Less</em>. Bloomsbury; Chayka, K. (2024). <em>Filterworld: How Algorithms Flattened Culture</em>. Doubleday.'
    },
    pelly2025: {
      tier: 'B',
      short: 'Pelly (2025). Mood Machine: The Rise of Spotify and the Costs of the Perfect Playlist. Atria.',
      full: 'Pelly, L. (2025). <em>Mood Machine: The Rise of Spotify and the Costs of the Perfect Playlist</em>. Atria/One Signal.'
    },
    sterling2020: {
      tier: 'P',
      short: 'Sterling, Jost & Bonneau (2020). Political psycholinguistics (~25,000 users, 11.7M tweets; 23/27 hypotheses confirmed). JPSP, 118(4).',
      full: 'Sterling, J., Jost, J. T., &amp; Bonneau, R. (2020). Political psycholinguistics: A comprehensive analysis of the language habits of liberal and conservative social media users. <em>Journal of Personality and Social Psychology, 118</em>(4), 805-834.'
    },
    schoonvelde2019: {
      tier: 'P',
      short: 'Schoonvelde, Brosius, Schumacher & Bakker (2019). Liberals lecture, conservatives communicate: 381,609 parliamentary speeches across 5 democracies. PLOS ONE, 14(2).',
      full: 'Schoonvelde, M., Brosius, A., Schumacher, G., &amp; Bakker, B. N. (2019). Liberals lecture, conservatives communicate: Analyzing complexity and ideology in 381,609 political speeches. <em>PLOS ONE, 14</em>(2), e0208450.'
    },
    cichocka2016: {
      tier: 'P',
      short: 'Cichocka, Bilewicz, Jost, Marrouch & Witkowska (2016). On the grammar of politics: Why conservatives prefer nouns. Political Psychology, 37(6).',
      full: 'Cichocka, A., Bilewicz, M., Jost, J. T., Marrouch, N., &amp; Witkowska, M. (2016). On the grammar of politics, or why conservatives prefer nouns. <em>Political Psychology, 37</em>(6), 799-815.'
    },
    tetlock1983: {
      tier: 'P',
      short: 'Tetlock (1983). Cognitive style and political ideology (integrative complexity). JPSP, 45(1), 118-126.',
      full: 'Tetlock, P. E. (1983). Cognitive style and political ideology. <em>Journal of Personality and Social Psychology, 45</em>(1), 118-126.'
    },
    holtgraves2022: {
      tier: 'P',
      short: 'Holtgraves & Han (2022). Ideological differences when interpreting indirect speech. Discourse Processes, 59(10), 814-835.',
      full: 'Holtgraves, T., &amp; Han, S. (2022). US liberals and conservatives live in different (linguistic) worlds: Ideological differences when interpreting business conversations. <em>Discourse Processes, 59</em>(10), 814-835.'
    },
    pewCoalitions2024: {
      tier: 'O',
      short: 'Pew Research Center (April 2024). Changing Partisan Coalitions in a Politically Divided Nation (validated voter data, 1996-2023).',
      full: 'Pew Research Center (April 9, 2024). <em>Changing Partisan Coalitions in a Politically Divided Nation</em> (validated voter surveys, 1996-2023).'
    },
    dsaDemo: {
      tier: 'O',
      short: 'Zhitomirsky-Geffet & Hanau (2022) and DSA membership surveys (2018-2023) showing activist left skews whiter and higher-educated than Democratic base.',
      full: 'Zhitomirsky-Geffet, M., &amp; Hanau, N. (2022) on online activism demographics; Democratic Socialists of America (DSA) membership surveys (2018-2023).'
    },
    onraet2013: {
      tier: 'P',
      short: 'Onraet, Van Hiel & Dhont (2013). Meta-analysis of right-wing attitudes and well-being (overall r approx. 0.12; context-dependent across regions). PSPB, 39(4).',
      full: 'Onraet, E., Van Hiel, A., &amp; Dhont, K. (2013). The relationship between right-wing ideological attitudes and psychological well-being: A meta-analysis. <em>Personality and Social Psychology Bulletin, 39</em>(4), 509-522.'
    },
    napier2008: {
      tier: 'P',
      short: 'Napier & Jost (2008). Why are conservatives happier than liberals? System-justification / palliative hypothesis across US and 9 nations. Psychological Science, 19(6).',
      full: 'Napier, J. L., &amp; Jost, J. T. (2008). Why are conservatives happier than liberals? <em>Psychological Science, 19</em>(6), 565-572.'
    },
    schlenker2012: {
      tier: 'P',
      short: 'Schlenker, Chambers & Le (2012). Positive-adjustment explanation (agency, optimism, religiosity) of the happiness gap. JRP, 46(2).',
      full: 'Schlenker, B. R., Chambers, J. R., &amp; Le, B. M. (2012). Conservatives are happier than liberals, but why? Political ideology, personality, and life satisfaction. <em>Journal of Research in Personality, 46</em>(2), 127-146.'
    },
    newman2019: {
      tier: 'P',
      short: 'Newman, Schwarz, Graham & Stone (2019). Conservatives report greater meaning in life across retrospective, daily, and momentary EMA measures. SPPS, 10(4).',
      full: 'Newman, D. B., Schwarz, N., Graham, J., &amp; Stone, A. A. (2019). Conservatives report greater meaning in life than liberals. <em>Social Psychological and Personality Science, 10</em>(4), 494-503.'
    },
    gimbrone2022: {
      tier: 'P',
      short: 'Gimbrone, Bates, Prins & Keyes (2022). The politics of depression: widening internalizing-symptom gap among liberal adolescents post-2010. SSM Mental Health, 2.',
      full: 'Gimbrone, C., Bates, L. M., Prins, S. J., &amp; Keyes, K. M. (2022). The politics of depression: Diverging trends in internalizing symptoms among US adolescents by political beliefs. <em>SSM - Mental Health, 2</em>, 100043.'
    },
    algharbi2023: {
      tier: 'O',
      short: 'Al-Gharbi (2023) summary of Tufts Equity in America data (N = 1,831): removing diagnosed depression attenuates the ideological happiness gap.',
      full: 'Al-Gharbi, M. (2023). Analysis of Tufts Equity in America survey (N = 1,831) on depression clustering and the ideological happiness gap.'
    },
    oishi2022: {
      tier: 'P',
      short: 'Oishi & Westgate (2022). A psychologically rich life: Beyond happiness and meaning. Psychological Review, 129(4), 790-811.',
      full: 'Oishi, S., &amp; Westgate, E. C. (2022). A psychologically rich life: Beyond happiness and meaning. <em>Psychological Review, 129</em>(4), 790-811.'
    },
    hickman2021: {
      tier: 'P',
      short: 'Hickman et al. (2021). Climate anxiety in 10,000 young people across 10 countries. The Lancet Planetary Health, 5(12).',
      full: 'Hickman, C., Marks, E., Pihkala, P., Clayton, S., Lewandowski, R. E., et al. (2021). Climate anxiety in children and young people and their beliefs about government responses to climate change: A global survey (N = 10,000). <em>The Lancet Planetary Health, 5</em>(12), e863-e873.'
    },
    gorski2019: {
      tier: 'P',
      short: 'Gorski (2019). Causes of activist burnout in US racial justice activists. Ethnic and Racial Studies, 42(5).',
      full: 'Gorski, P. C. (2019). Fighting racism, battling burnout: Causes of activist burnout in US racial justice activists. <em>Ethnic and Racial Studies, 42</em>(5), 667-687.'
    },
    baumeister1995: {
      tier: 'P',
      short: 'Baumeister & Leary (1995). The need to belong as a fundamental human motivation. Psychological Bulletin, 117(3), 497-529.',
      full: 'Baumeister, R. F., &amp; Leary, M. R. (1995). The need to belong: Desire for interpersonal attachments as a fundamental human motivation. <em>Psychological Bulletin, 117</em>(3), 497-529.'
    },
    young2019: {
      tier: 'B',
      short: 'Young (2019). Irony and Outrage: The Polarized Landscape of Rage, Fear, and Laughter in the United States. Oxford University Press.',
      full: 'Young, D. G. (2019). <em>Irony and Outrage: The Polarized Landscape of Rage, Fear, and Laughter in the United States</em>. Oxford University Press.'
    },
    edison2024: {
      tier: 'O',
      short: 'Edison Research Infinite Dial reports (2020-2024) on podcast audience demographics across political and cultural clusters.',
      full: 'Edison Research (2020-2024). <em>The Infinite Dial</em> annual podcast audience demographic reports.'
    },
    pewCrypto2023: {
      tier: 'O',
      short: 'Pew Research Center (2023) & CoinDesk surveys on cryptocurrency adoption demographics.',
      full: 'Pew Research Center (2023) and CoinDesk surveys on US cryptocurrency ownership demographics.'
    },
    ethnoLeft: {
      tier: 'E',
      short: 'Subcultural ethnography: BreadTube, r/antiwork, r/collapse, DSA organizing discourse, Verso / Jacobin aesthetic ecosystems.',
      full: 'Ethnographic observation of left subcultures (BreadTube, r/antiwork, r/collapse, r/CommunalLiving, DSA and Jacobin discourse, 2018-2025). Not representative survey data.'
    },
    ethnoLibt: {
      tier: 'E',
      short: 'Subcultural ethnography: LessWrong / ACX annual censuses (~40-50% libertarian), r/Bogleheads, r/BuyItForLife, r/bjj, X e/acc spaces.',
      full: 'Ethnographic observation of libertarian-adjacent subcultures (LessWrong / ACX surveys, Bogleheads, r/BuyItForLife, r/bjj, r/Libertarian, e/acc on X, 2018-2025). Not representative survey data.'
    },
    ethnoCulture: {
      tier: 'E',
      short: 'Cultural journalism and archival documentation: KnowYourMeme, Reason interviews (South Park, Offerman), Rolling Stone, Pitchfork, The Atlantic.',
      full: 'Cultural reporting and public archives: <em>The Atlantic</em>, <em>The Guardian</em>, <em>Reason</em>, <em>Pitchfork</em>, and KnowYourMeme documentation (2015-2025).'
    },
    goodreadsCon: {
      tier: 'O',
      short: 'Goodreads user-voted lists: Best Conservative Books (list/show/11033) and Conservative Books (list/show/15948).',
      full: 'Goodreads community-voted lists: <em>Best Conservative Books</em> (goodreads.com/list/show/11033) and <em>Conservative Books</em> (goodreads.com/list/show/15948).'
    },
    goodreadsLib: {
      tier: 'O',
      short: 'Goodreads user-voted list: Best Progressive Reads (list/show/2657, 1,100+ community-voted titles).',
      full: 'Goodreads community-voted list: <em>Best Progressive Reads</em> (goodreads.com/list/show/2657, 1,100+ titles).'
    },
    goodreadsLft: {
      tier: 'O',
      short: 'Goodreads user-voted lists: Best Left-Texts (list/show/194805), Literature of the Left (list/show/36992441), and /lit/ Leftist Texts (list/show/73919).',
      full: 'Goodreads community-voted lists: <em>Best Left-Texts</em> (goodreads.com/list/show/194805), <em>Literature of the Left</em> (goodreads.com/list/show/36992441), and <em>/lit/ Leftist Texts</em> (goodreads.com/list/show/73919).'
    },
    goodreadsLtn: {
      tier: 'O',
      short: 'Goodreads user-voted list: Best Libertarian Books (list/show/2122).',
      full: 'Goodreads community-voted list: <em>Best Libertarian Books</em> (goodreads.com/list/show/2122).'
    }
  };

  const OVERVIEW_ROWS = [
    {
      axis: 'Exemplary figures',
      con: '<strong>Reagan, Thatcher, Burke.</strong><span class="sub-note">Buckley, Scruton, Sowell, Jordan Peterson</span>',
      lib: '<strong>Obama, FDR, Rawls.</strong><span class="sub-note">J. S. Mill, Dewey, Ezra Klein, Trudeau</span>',
      lft: '<strong>Marx, Sanders, Chomsky.</strong><span class="sub-note">Luxemburg, Graeber, Angela Davis, Naomi Klein</span>',
      ltn: '<strong>Friedman, Hayek, Nozick.</strong><span class="sub-note">Ron Paul, Ayn Rand, Thiel, Javier Milei</span>'
    },
    {
      axis: 'Core principle',
      con: '<strong>Order and tradition.</strong><span class="sub-note">Preserve hard-won institutions; reform reluctantly</span>',
      lib: '<strong>Fairness and reform.</strong><span class="sub-note">Regulate markets; expand rights and safety nets</span>',
      lft: '<strong>Equality and solidarity.</strong><span class="sub-note">Restructure ownership and power, not just patch symptoms</span>',
      ltn: '<strong>Individual liberty.</strong><span class="sub-note">Minimize coercion; default to voluntary exchange</span>'
    },
    {
      axis: 'View of human nature',
      con: 'Flawed and constrained; durable rules and habits restrain impulse {{sowell1987}}.',
      lib: 'Malleable and improvable through education, rights, and institutional design {{sowell1987}}.',
      lft: 'Shaped by material conditions, class position, and power structures {{marx1867}}.',
      ltn: 'Self-owning rational agent best left to learn from voluntary choices {{nozick1974}}.'
    },
    {
      axis: 'Lakoff family model',
      con: '<strong>Strict Father.</strong> World is competitive and dangerous; moral strength and self-discipline are top priorities {{lakoff2016}}.',
      lib: '<strong>Nurturant Parent.</strong> Empathy, protection, and mutual respect build responsible, fulfilled citizens {{lakoff2016}}.',
      lft: '<strong>Systemic Nurturance.</strong> Scales nurturant obligations to structural causes and collective ownership {{lakoff2016}}.',
      ltn: '<strong>Pragmatic Strict Father variant.</strong> Two steps from conservatism: self-interest as end, government noninterference as moral focus {{lakoff2016}}.'
    },
    {
      axis: 'Moral foundations (MFQ-2 + Liberty)',
      con: 'Broad moral palette: high Proportionality, Loyalty, Authority, and Purity alongside Care {{atari2023}}.',
      lib: 'High Care and Equality; skeptical of Authority, Loyalty, and Purity as moral absolutes {{atari2023}}.',
      lft: 'Highest Care and Equality plus anti-oppression liberty; Loyalty redirected toward solidarity {{haidt2012}}{{proulx2022}}.',
      ltn: 'Liberty dominant (~2 SD above liberals on economic liberty) plus high Proportionality; lowest on Care and binding trio {{iyer2012}}{{atari2023}}.'
    },
    {
      axis: 'Big Five meta-analysis',
      con: 'Lower Openness (r = -0.18) and higher Conscientiousness (r = +0.10) across 73 studies {{sibley2012}}.',
      lib: 'Higher Openness to Experience; moderate-to-high Agreeableness {{sibley2012}}.',
      lft: 'High Openness; sharper moral disagreeableness toward perceived structural injustice {{proulx2022}}.',
      ltn: 'High Openness, distinctly low Agreeableness, and high systemising vs. empathising {{iyer2012}}.'
    },
    {
      axis: 'Epistemic & cognitive findings (audited)',
      con: 'Higher need for closure on social issues {{costello2023}}; partisan bias matches liberals {{ditto2019}}. Threat-physiology claims failed to replicate {{bakker2020}}.',
      lib: 'Higher integrative complexity {{tetlock1983}} and ambiguity tolerance; equal partisan confirmation bias {{ditto2019}}. ACC brain-volume claim failed to replicate {{petropoulos2024}}.',
      lft: 'High moral conviction {{skitka2010}} and widest moral circle {{waytz2019}}; cognitive rigidity rises at extremes on both flanks {{zmigrod2020}}.',
      ltn: 'Highest Need for Cognition and systemising, lowest emotionality and empathising {{iyer2012}}; lowest on both RWA and SDO {{iyer2012}}.'
    }
  ];

  const LAKOFF_FRAMES = [
    {
      id: 'family',
      tab: 'Family & Parenting',
      title: 'Nation as Family: Strict Father vs. Nurturant Parent',
      prompt: 'Lakoff traces the book to a single diagnostic question from his friend Paul Baum: "If your baby cries at night, do you pick him up?" From how a culture imagines ideal childrearing, the Nation as Family metaphor projects a complete political morality.',
      con: '<strong>Strict Father Morality (Ch. 5).</strong> The world is dangerous and competitive. Children are born undisciplined and must learn internal self-control through clear authority, rules, and tough consequences. Picking up a crying baby every time risks spoiling him and breeding dependence. Unconditional nurturance without discipline is treated as moral harm {{lakoff2016}}.',
      lib: '<strong>Nurturant Parent Morality (Ch. 6).</strong> Children thrive through secure attachment, open communication, and empathy. Picking up a crying baby teaches trust and emotional regulation. Obedience grows out of love and earned respect rather than fear of punishment; protection means shielding children from both crime and environmental or corporate hazards {{lakoff2016}}.',
      lft: '<strong>Structural Nurturance.</strong> Shares the Nurturant Parent premise of human interdependence, but argues individual family nurturance cannot compensate for systemic deprivation. If a parent works two low-wage jobs with no paid leave, private empathy is necessary yet structurally insufficient {{lakoff2016}}.',
      ltn: '<strong>Pragmatic Self-Reliance (Ch. 17).</strong> Retains the Strict Father conclusion that mature adults must stand on their own feet without a meddling parent-state, while discarding parental authority over private lifestyle choices. The state is cast as an overbearing parent refusing to let grown children leave home {{lakoff2016}}.',
      empirical: '<strong>Empirical check:</strong> McAdams et al. (2008) coded life-story interviews of politically active adults and found strong support for Strict Father moral narratives among conservatives, while liberals emphasized empathy and openness rather than literal nurturant-authority figures {{mcadams2008}}. Barker &amp; Tinnick (2006) likewise found parental-role visions predict ideological constraint across issues with modest effect sizes {{barker2006}}, and Wehling (2013) reported experimental framing support cited in Lakoff\'s 2016 preface {{wehling2013}}.'
    },
    {
      id: 'accounting',
      tab: 'Work & Accounting',
      title: 'Keeping the Moral Books: Work Reward vs. Work Exchange',
      prompt: 'In Chapter 4, Lakoff argues we reason about justice, crime, and wages via Well-Being as Wealth and Moral Accounting: helping is a credit, harming is a debit, and moral systems diverge over how the books must be balanced.',
      con: '<strong>Retribution and Work Reward.</strong> Gives top weight to the debt-payment principle: crime requires proportional punishment, and welfare without work breaks the moral books by rewarding non-contribution. Under the Work Reward metaphor, employers hold legitimate authority and pay rewards obedience and discipline {{lakoff2016}}.',
      lib: '<strong>Restitution and Regulated Work Exchange.</strong> Ranks the positive-action principle above retribution (opposing the death penalty and favoring rehabilitation). Under Work Exchange, labor is traded under a mutual contract whose fair terms require public guardrails, unions, and social insurance {{lakoff2016}}.',
      lft: '<strong>Unbalanced Structural Books.</strong> Argues the Work Exchange metaphor disguises power asymmetry: workers create surplus value that employers capture, leaving the moral books structurally rigged from the start {{marx1867}}{{lakoff2016}}.',
      ltn: '<strong>Pure Voluntary Work Exchange.</strong> Treats employment strictly as voluntary trade between equal owners of labor and capital. Any state intervention (minimum wages, licensing, redistribution) is coded as coerced theft that corrupts honest accounting {{lakoff2016}}{{friedman1962}}.',
      empirical: '<strong>Empirical check:</strong> Atari et al. (2023) independently validated this exact split in MFQ-2 across 25 cultures: fairness separates into <em>Proportionality</em> (getting what you earn, prized by conservatives and libertarians) and <em>Equality</em> (minimizing disparities, prized by liberals and leftists) {{atari2023}}.'
    },
    {
      id: 'religion',
      tab: 'Two Christianities',
      title: 'How Family Morality Precedes Scriptural Reading',
      prompt: 'In Chapter 14, Lakoff argues there is no purely literal reading of scripture: God as Father is a radial metaphor that conservatives and progressives fill in using opposite family models.',
      con: '<strong>Strict Father Christianity.</strong> Humans start with an Original Sin moral debit. Christ pays the debt conditionally: believers must accept God\'s authority, repent, and practice self-discipline before the Last Judgment closes the moral books. Laissez-faire markets are metaphorically fused with this reward-and-punishment theology {{lakoff2016}}.',
      lib: '<strong>Nurturant Parent Christianity.</strong> Highlights God\'s grace as unconditional nurturance and Christ as the exemplar of compassion, forgiveness, and care for the vulnerable. Moral duty centers on empathy and healing social ties rather than enforcing purity boundaries {{lakoff2016}}.',
      lft: '<strong>Liberation Theology or Secular Critique.</strong> Either draws on radical religious lineages (liberation theology, Dorothy Day, Black church prophetic traditions) that side with the poor against empire, or rejects religious hierarchy altogether as ideological anesthesia {{marx1867}}{{lakoff2016}}.',
      ltn: '<strong>Secular Moral Individualism.</strong> Highest rate of atheism and agnosticism among the four groups {{iyer2012}}. When religious, libertarians separate personal conscience from state enforcement, rejecting both theocratic paternalism and social-gospel redistribution {{lakoff2016}}.',
      empirical: '<strong>Empirical check:</strong> Lakoff\'s insight aligns with cross-denominational polling: weekly religious attendance strongly predicts conservative voting in the US, yet Black Protestant and mainline denominations interpret the same Christian canon toward progressive social policy {{pewReligion}}.'
    },
    {
      id: 'freedom',
      tab: 'Freedom & Publics',
      title: 'Who Makes Private Success Possible?',
      prompt: 'In the 2016 Afterword, Lakoff frames one of the sharpest clashes in modern politics around the meaning of freedom and the claim that "the private depends on the public."',
      con: '<strong>Freedom as Unburdened Responsibility.</strong> Government programs are framed as paternalistic interference that taxes self-disciplined achievers and saps initiative. The Moral Order hierarchy (including rich over poor as evidence of character) makes progressive taxation feel like punishing virtue {{lakoff2016}}.',
      lib: '<strong>Public Infrastructure Enables Private Freedom.</strong> Roads, courts, public schools, basic research (ARPANET, GPS, NIH), clean air, and healthcare are the platform that lets private citizens start businesses and live freely. Without health or a living wage, formal liberty is hollow {{lakoff2016}}.',
      lft: '<strong>Decommodification as Emancipation.</strong> Goes beyond public infrastructure to argue that core necessities (housing, healthcare, education, transit) should be removed from private profit altogether so survival is never contingent on an employer {{marx1867}}.',
      ltn: '<strong>Negative Liberty and Noninterference.</strong> Defines freedom strictly as the absence of state coercion. Acknowledges narrow night-watchman functions (courts, contracts, defense) while insisting voluntary markets outperform public monopolies {{hayek1945}}{{nozick1974}}.',
      empirical: '<strong>Empirical check:</strong> Feinberg &amp; Willer (2015) showed that moral reframing works across this divide: framing public healthcare or climate policy in terms of purity, patriotism, or personal responsibility measurably increases conservative support, whereas framing military or market policies in terms of fairness increases liberal support {{feinberg2015}}.'
    },
    {
      id: 'causation',
      tab: 'Direct vs. Systemic',
      title: 'Why Facts Bounce Off Moral Frames',
      prompt: 'Every human language encodes direct causation in its grammar ("A pushed B"), Lakoff observes in the 2016 Afterword. No natural language encodes systemic causation (feedback loops, interacting causes, probabilities) natively.',
      con: '<strong>Direct Causation Default.</strong> Fits naturally with personal responsibility and Strict Father agency: individuals succeed through grit or fail through poor choices; immediate local threats demand direct decisive force. Systemic claims about climate or structural poverty can sound like excuses {{lakoff2016}}.',
      lib: '<strong>Systemic Causation Plus Enlightenment Rationalism.</strong> Recognizes systemic causes in climate, public health, and economics, yet Lakoff critiques liberals for their own cognitive blind spot: clinging to an outdated Enlightenment myth that reciting raw facts without moral framing will automatically persuade opponents {{lakoff2016}}.',
      lft: '<strong>Total Systemic Causation.</strong> Treats structural chains and feedback loops (capital accumulation, colonial history, housing policy) as the primary explanatory engine behind nearly every individual outcome {{marx1867}}.',
      ltn: '<strong>Emergent Spontaneous Order.</strong> Understands complex systems deeply through Hayekian economics (prices coordinating decentralized knowledge), yet strongly resists central planners trying to steer systemic outcomes from the top down {{hayek1945}}.',
      empirical: '<strong>Empirical check:</strong> Lakoff\'s warning that raw facts rarely dislodge identity-linked beliefs is corroborated by Ditto et al.\'s (2019) meta-analysis of 51 studies showing symmetric partisan motivated reasoning {{ditto2019}} and Kahan et al.\'s (2017) "motivated numeracy" experiments, where higher mathematical skill actually increased polarization on politicized data {{kahan2017}}.'
    },
    {
      id: 'radial',
      tab: 'Libertarians & Moderates',
      title: 'Why There Is No Single "Moderate" Worldview',
      prompt: 'In Chapter 17 and the 2016 Preface, Lakoff uses radial category theory to explain two puzzles that break simple left-right spectra: libertarians and political moderates.',
      con: '<strong>Idealistic vs. Pragmatic Conservatives.</strong> Idealistic conservatives treat moral discipline as an end in itself; pragmatic conservatives reverse means and ends, using discipline to advance self-interest. Different "Moral Order" clauses separate country-club conservatives, social conservatives, and populists {{lakoff2016}}.',
      lib: '<strong>Bi-conceptual Liberals ("Strict-Father Intellectuals").</strong> Many moderates are not sitting at a midpoint; they are bi-conceptual, running Nurturant Parent morality in social policy while applying Strict Father morality in another domain, such as rigorous competitive grading and authority in academia {{lakoff2016}}.',
      lft: '<strong>Externally Oriented Nurturance.</strong> Lakoff distinguishes internally oriented liberals (self-development, arts, organic food, well-being) from externally oriented radicals focused strictly on class, race, and power, who often view internal self-nurturance as bourgeois indulgence {{lakoff2016}}.',
      ltn: '<strong>Two Steps From Central Conservatism.</strong> Lakoff challenges libertarians\' self-image as a wholly separate axis: in his radial model, libertarians are extremely pragmatic conservatives (self-interest as end) with a moral focus on noninterference. They match liberals on civil liberties (drugs, speech) from an opposite moral root {{lakoff2016}}.',
      empirical: '<strong>Empirical check:</strong> Iyer et al. (2012) complicate Lakoff\'s claim: while libertarians match conservatives on economic proportionality and low empathy, they score far higher than conservatives on Openness and far lower on Loyalty, Authority, Purity, and religiosity, making them psychologically distinct rather than merely pragmatic conservatives {{iyer2012}}.'
    }
  ];

  const LAKOFF_PRIORITIES = [
    {
      key: 'con',
      name: 'Conservative (Strict Father)',
      steps: [
        { title: '1. The Strength Group', desc: 'Moral Strength, Authority, Order, Boundaries, Essence, Wholeness, Purity, and Health.' },
        { title: '2. Moral Self-Interest', desc: 'Links self-discipline to self-reliance through competitive markets.' },
        { title: '3. Conditional Nurturance', desc: 'Helping is moral only when it builds discipline, never when it rewards weakness.' }
      ]
    },
    {
      key: 'lib',
      name: 'Liberal (Nurturant Parent)',
      steps: [
        { title: '1. Empathy & Nurturance', desc: 'Caring for vulnerable others, protecting against harm, and mending social ties.' },
        { title: '2. Self-Nurturance & Happiness', desc: 'Self-development, aesthetic richness, and joy as fuel for compassion.' },
        { title: '3. Earned Respect & Discipline', desc: 'Inner strength cultivated through secure attachment rather than fear.' }
      ]
    },
    {
      key: 'lft',
      name: 'Leftist (Systemic Solidarity)',
      steps: [
        { title: '1. Systemic Emancipation', desc: 'Dismantling structural hierarchies of class, capital, race, and empire.' },
        { title: '2. Collective Nurturance', desc: 'Public and mutual-aid guarantees over individual charity or market fixes.' },
        { title: '3. Movement Discipline', desc: 'High moral conviction and solidarity directed toward systemic change.' }
      ]
    },
    {
      key: 'ltn',
      name: 'Libertarian (Radial Pragmatist)',
      steps: [
        { title: '1. Noninterference & Autonomy', desc: 'Absence of state coercion across both economic and private lifestyle domains.' },
        { title: '2. Self-Interest & Voluntary Trade', desc: 'Pragmatic reversal: pursuing self-interest is the primary end, not a secondary means.' },
        { title: '3. Self-Reliance Without Moralism', desc: 'Retains conservative individualism while dropping religious and purity mandates.' }
      ]
    }
  ];

  // MFQ-2 (Atari et al. 2023) 6 foundations + Liberty (Iyer et al. 2012) on 0-5 illustrative group-mean scale
  const MFQ_AXES = [
    { key: 'care', label: 'Care', desc: 'Concern for suffering, compassion, and protecting the vulnerable. High across liberals and leftists, moderate among conservatives, lowest among libertarians {{graham2009}}{{iyer2012}}.' },
    { key: 'equality', label: 'Equality', desc: 'New MFQ-2 split from Fairness: equal outcomes, equal treatment, and closing structural disparities. Peaks sharply on the left and among liberals {{atari2023}}.' },
    { key: 'proportionality', label: 'Proportionality', desc: 'New MFQ-2 split from Fairness: people should receive rewards and penalties proportional to effort and merit. Endorsed strongly by conservatives and libertarians {{atari2023}}.' },
    { key: 'loyalty', label: 'Loyalty', desc: 'In-group solidarity, patriotism, and team cohesion. Strongest among conservatives; leftists re-scope solidarity toward class or marginalized allies {{graham2009}}{{atari2023}}.' },
    { key: 'authority', label: 'Authority', desc: 'Respect for legitimate hierarchy, duty, and institutional tradition. Endorsed by conservatives; rejected by libertarians and leftists {{graham2009}}{{iyer2012}}.' },
    { key: 'purity', label: 'Purity', desc: 'Sanctity, bodily and moral contamination, and preserving sacred norms. Produces one of the widest conservative vs. secular-liberal gaps {{graham2009}}{{atari2023}}.' },
    { key: 'liberty', label: 'Liberty', desc: 'Freedom from coercion. Libertarians score roughly 2 standard deviations above liberals on economic liberty; leftists prioritize liberty from structural oppression {{iyer2012}}{{haidt2012}}.' }
  ];

  const MFQ_PROFILES = {
    con: { name: 'Conservative', color: '#ef5350', values: { care: 3.1, equality: 2.1, proportionality: 3.9, loyalty: 3.4, authority: 3.5, purity: 3.2, liberty: 3.4 } },
    lib: { name: 'Liberal',      color: '#4da3ff', values: { care: 3.8, equality: 3.8, proportionality: 3.0, loyalty: 2.4, authority: 2.2, purity: 1.9, liberty: 3.0 } },
    lft: { name: 'Leftist',      color: '#e066a6', values: { care: 4.1, equality: 4.4, proportionality: 2.4, loyalty: 2.2, authority: 1.7, purity: 1.5, liberty: 3.2 } },
    ltn: { name: 'Libertarian',  color: '#eab338', values: { care: 2.6, equality: 1.8, proportionality: 4.0, loyalty: 1.9, authority: 1.6, purity: 1.4, liberty: 4.4 } }
  };

  const BIG_FIVE = [
    {
      key: 'openness',
      name: 'Openness to Experience',
      meta: 'Meta-analysis (73 studies, N = 71,895): r = -0.18 with conservatism (Sibley et al., 2012). Strongest trait link, stronger on social than economic issues (Gerber et al., 2010).',
      scores: { con: 42, lib: 66, lft: 72, ltn: 65 }
    },
    {
      key: 'conscientiousness',
      name: 'Conscientiousness',
      meta: 'Meta-analysis: r = +0.10 with conservatism (Sibley et al., 2012). Predicts both social and economic conservatism (Gerber et al., 2010).',
      scores: { con: 62, lib: 50, lft: 45, ltn: 54 }
    },
    {
      key: 'agreeableness',
      name: 'Agreeableness',
      meta: 'Splits cleanly by domain: predicts economically liberal redistribution yet socially conservative traditionalism (Gerber et al., 2010), with a clear dip among libertarians (Iyer et al., 2012).',
      scores: { con: 54, lib: 58, lft: 52, ltn: 38 }
    },
    {
      key: 'neuroticism',
      name: 'Neuroticism',
      meta: 'Near-zero global left-right correlation overall; internalizing distress has risen sharply among young US liberals since 2010 (Gimbrone et al., 2022).',
      scores: { con: 46, lib: 55, lft: 60, ltn: 43 }
    },
    {
      key: 'extraversion',
      name: 'Extraversion',
      meta: 'Negligible ideological loading across meta-analyses; varies by individual temperament rather than party.',
      scores: { con: 52, lib: 53, lft: 50, ltn: 48 }
    }
  ];

  const SYMMETRY_ITEMS = [
    {
      pattern: 'Symmetric across left and right',
      title: 'Partisan bias, motivated numeracy, and ideological intolerance',
      body: 'Across 51 experiments (N approx. 18,000), Ditto et al. (2019) found equal partisan bias on both wings {{ditto2019}}, Kahan et al. (2017) found higher numeracy increases polarization on politicized data {{kahan2017}}, and Brandt et al. (2014) showed both sides exhibit comparable intolerance toward worldview-threatening groups {{brandt2014}}.'
    },
    {
      pattern: 'Symmetric sectarian escalation',
      title: 'Political sectarianism eclipses policy disagreement',
      body: 'Finkel et al. (2020, Science) argue US polarization has shifted into sectarianism driven by othering, aversion, and moralization, while Graham, Nosek &amp; Haidt (2012, N = 2,212) showed both sides sharply exaggerate the other\'s moral extremity {{finkel2020}}{{graham2012}}.'
    },
    {
      pattern: 'Horseshoe (extremes on both flanks)',
      title: 'Cognitive inflexibility tracks ideological extremity',
      body: 'Zmigrod, Rentfrow &amp; Robbins (2020) found that behavioral cognitive rigidity on sorting and switching tasks characterizes strong ideological extremists on both the left and the right, not solely conservatives {{zmigrod2020}}.'
    },
    {
      pattern: 'Horseshoe (extremes on both flanks)',
      title: 'Angry, negative language peaks at both extremes',
      body: 'Frimer, Brandt, Melton &amp; Motyl (2019) overturned the earlier Wojcik (2015) claim, showing political extremists on both left and right use angrier, more negative language than moderates {{frimer2019}}.'
    },
    {
      pattern: 'Asymmetric (mainly social conservatism)',
      title: 'Rigidity-of-the-right splits by social vs. economic dimension',
      body: 'Costello et al.\'s (2023) meta-analysis found cognitive rigidity links reliably to social conservatism and traditionalism, while economic conservatism shows weak, inconsistent, or reversed links {{costello2023}}.'
    },
    {
      pattern: 'Global exception (99 nations)',
      title: 'Western left-right bundling is globally rare',
      body: 'Across 99 nations, Malka, Lelkes &amp; Soto (2019) found cultural conservatism often correlates negatively with free-market economic attitudes. Globally, "Protection" (culturally traditional + economically left) vs. "Freedom" (socially liberal + market-oriented) is more common than US-style alignment {{malka2019}}.'
    },
    {
      pattern: 'Beyond the Big Five (HEXACO)',
      title: 'Honesty-Humility separates hierarchy from traditionalism',
      body: 'Ashton &amp; Lee\'s six-factor HEXACO model adds incremental predictive power over the Big Five: low Honesty-Humility is the primary personality correlate of Social Dominance Orientation (hierarchy), whereas low Openness drives Right-Wing Authoritarianism (conformity) {{ashton2023}}.'
    },
    {
      pattern: 'Status psychology across tribes',
      title: 'Dominance, Virtue, and Success status games',
      body: 'Will Storr (2021) synthesizes prestige research into three status currencies: dominance (force), virtue (conspicuous moral duty and rule enforcement), and success (measurable competence) {{storr2021}}. Political tribes mix all three while disagreeing fiercely over which virtue or competence counts.'
    },
    {
      pattern: 'Reciprocal causality',
      title: 'Politics also reshapes self-reported personality',
      body: 'Multi-wave panel data in the US, Netherlands, and Germany plus survey experiments show political identity shifts how respondents report their own Big Five traits over time {{bakker2021}}.'
    }
  ];

  const CATEGORIES = [
    {
      id: 'philosophical-roots',
      domain: 'foundations',
      title: 'Philosophical roots and moral metaphors',
      hint: 'Lakoff family models, Sowell visions, and classical lineages',
      intro: 'Each tradition builds on a distinct view of human nature and moral architecture. Lakoff argues these are rarely abstract syllogisms; they are embodied family metaphors (Strict Father vs. Nurturant Parent) combined with Moral Accounting schemes and radial category variations {{lakoff2016}}. Empirical life-story and survey tests find real yet partial support {{mcadams2008}}{{barker2006}}.',
      cols: {
        con: [
          '<strong>Constrained vision of human nature.</strong> Humans are imperfect; utopian redesigns break fragile social capital. Sowell terms this the "constrained vision" {{sowell1987}}, tracing back to Edmund Burke\'s skepticism of revolutionary rationalism.',
          '<strong>Lakoff\'s Strict Father architecture.</strong> World is competitive and perilous. Moral Strength, Moral Authority, Moral Order, and Moral Purity hold top priority; nurturance is conditional so it strengthens rather than spoils self-discipline {{lakoff2016}}.',
          '<span class="col-terms">Key concepts: Burkean prudence, natural law, Strict Father morality, Moral Accounting retribution.</span>'
        ],
        lib: [
          '<strong>Progress through rights and institutional design.</strong> Draws on Mill\'s harm principle, Rawls\' veil of ignorance, and Dewey\'s pragmatism. Institutions can be engineered to expand fairness and human capability {{sowell1987}}.',
          '<strong>Lakoff\'s Nurturant Parent architecture.</strong> Empathy, protection, social nurturance, and self-development hold top priority. Authority is earned through care and explanation rather than imposed through fear {{lakoff2016}}.',
          '<span class="col-terms">Key concepts: Rights-based liberalism, deliberative reform, Nurturant Parent morality, public infrastructure.</span>'
        ],
        lft: [
          '<strong>Historical materialism and power critique.</strong> Marx\'s premise that material production shapes ideology {{marx1867}}, joined by Foucault on disciplinary power and Graeber on bureaucratic domination {{graeber2015}}.',
          '<strong>Systemic causation as baseline.</strong> Extends nurturant responsibility beyond individual charity or regulatory patches to democratic restructuring of ownership and labor {{lakoff2016}}.',
          '<span class="col-terms">Key concepts: Historical materialism, praxis, decommodification, systemic causation.</span>'
        ],
        ltn: [
          '<strong>Self-ownership and spontaneous order.</strong> Locke on natural property rights, Hayek on how decentralized prices coordinate dispersed knowledge {{hayek1945}}, and Nozick\'s entitlement theory of justice {{nozick1974}}.',
          '<strong>Lakoff\'s radial reading vs. Iyer\'s data.</strong> Lakoff places libertarians two steps from conservatism (pragmatic self-interest plus noninterference focus) {{lakoff2016}}; empirical moral surveys show they form a psychologically distinct, low-empathy, high-Openness cluster {{iyer2012}}{{friedman1962}}.',
          '<span class="col-terms">Key concepts: Negative liberty, non-aggression, spontaneous order, voluntary contract.</span>'
        ]
      }
    },
    {
      id: 'moral-foundations',
      domain: 'foundations',
      title: 'Moral foundations and moral reframing',
      hint: 'MFQ-2 (Equality vs. Proportionality) across 25 cultures',
      intro: 'In 2023, Atari, Haidt, Graham and colleagues updated Moral Foundations Theory with the MFQ-2 across 25 populations, splitting Fairness into two distinct dimensions: <strong>Equality</strong> and <strong>Proportionality</strong> {{atari2023}}. Together with Iyer et al.\'s Liberty dimension {{iyer2012}} and Feinberg &amp; Willer\'s moral reframing experiments {{feinberg2015}}, this explains why policy debates feel like moral collisions.',
      cols: {
        con: [
          '<strong>Broad five-to-six foundation palate.</strong> Endorses Proportionality, Loyalty, Authority, and Purity alongside Care. Binding foundations function as genuine moral duties, not mere conventions {{graham2009}}{{atari2023}}.',
          '<strong>Taboo trade-offs and moral reframing.</strong> Conservatives reject cash trade-offs for sacred symbols far more strongly than liberals {{graham2009}}, yet become measurably more open to climate or healthcare policies when framed around purity, patriotism, or duty {{feinberg2015}}.'
        ],
        lib: [
          '<strong>Individualizing moral core.</strong> Centers morality on Care and Equality while viewing Authority, Loyalty, and Purity with suspicion whenever they restrict individual autonomy {{graham2009}}{{atari2023}}.',
          '<strong>Moral blind spot and stereotype exaggeration.</strong> Graham, Nosek &amp; Haidt (2012, N = 2,212) found both sides exaggerate ideological gaps, with liberals least accurate at predicting conservatives\' actual Care and Fairness scores {{graham2012}}. Liberals also routinely argue using Care and Equality frames when addressing conservatives, which Lakoff and Feinberg both document as ineffective persuasion {{lakoff2016}}{{feinberg2015}}.'
        ],
        lft: [
          '<strong>Care, Equality, and anti-oppression liberty.</strong> Scores highest on Equality and expanded Care {{atari2023}}{{waytz2019}}. Loyalty is not absent; it is redirected toward class solidarity and marginalized groups {{proulx2022}}.',
          '<strong>Structural proportionality critique.</strong> Argues conservative Proportionality fails in practice because starting positions are inherited and unequal rather than earned.'
        ],
        ltn: [
          '<strong>Liberty and Proportionality dominant.</strong> Scores roughly 2 standard deviations above liberals on economic liberty and ~1 SD above both sides on lifestyle liberty, while scoring lowest on Care, Loyalty, Authority, and Purity {{iyer2012}}.',
          '<strong>Strict merit accounting.</strong> Endorses Proportionality (keep what you earn) while rejecting Equality of outcomes as coerced redistribution {{iyer2012}}{{atari2023}}.'
        ]
      }
    },
    {
      id: 'cognitive-epistemic',
      domain: 'foundations',
      title: 'Cognitive, epistemic, and genetic findings (audited)',
      hint: 'Replaces debunked brain-size and startle-blink studies with 2019-2024 replications',
      intro: 'This category underwent a full replication audit in v4.0. Four famous 2004-2011 headlines (Oxley startle-blink physiology, Kanai ACC brain size, Amodio EEG conflict monitoring, and Terror Management mortality salience) failed preregistered replications {{bakker2020}}{{petropoulos2024}}{{klein2022}}{{czech2019}}. What survives is subtler, smaller, and far more symmetric across extremes. Twin studies across five democracies still find ~30-40% polygenic heritability for core social attitudes, shaped by thousands of tiny variants rather than any single gene {{hatemi2014}}.',
      cols: {
        con: [
          '<strong>Social vs. economic rigidity split.</strong> Costello et al.\'s (2023) meta-analysis revisiting Jost (2003) shows need for closure and rigidity correlate reliably with <em>social</em> conservatism, but weakly or inconsistently with economic conservatism {{jost2003}}{{costello2023}}.',
          '<strong>Self-reported vs. physiological disgust.</strong> Physiological threat and disgust reactivity do not separate conservatives from liberals {{bakker2020}}{{osmundsen2022}}. Self-reported disgust sensitivity still correlates modestly with social and sexual conservatism across 30 nations {{inbar2009}}{{tybur2016}}.',
          '<strong>Tiny structural MRI effect.</strong> A 2024 preregistered MRI study (N = 928) found amygdala gray-matter volume correlated with conservatism at one-third of Kanai\'s 2011 estimate (roughly the volume of a sesame seed), too small to classify individuals {{petropoulos2024}}.'
        ],
        lib: [
          '<strong>Higher ambiguity tolerance and Openness.</strong> Replicated robustly across 73 studies (Sibley et al., 2012), though effect size is moderate (r = -0.18) and shrinks under systemic environmental threat {{sibley2012}}.',
          '<strong>No replicated ACC volume advantage.</strong> The 2024 N = 928 MRI replication found zero consistent association between liberalism and anterior cingulate cortex volume {{petropoulos2024}}.',
          '<strong>Symmetric partisan bias and analytic discernment.</strong> Across 51 experiments (N approx. 18,000), liberals exhibit the same magnitude of confirmation bias as conservatives {{ditto2019}}, while Pennycook &amp; Rand (2019) show higher analytic reflection improves truth discernment on both wings {{pennycook2019}}.'
        ],
        lft: [
          '<strong>Widest moral circle.</strong> Waytz et al. (2019) found liberals and leftists allocate moral concern further outward to strangers, animals, and future generations, whereas conservatives allocate it more intensely to inner concentric rings {{waytz2019}}.',
          '<strong>High moral conviction and extremity rigidity.</strong> Strong moral conviction treats core positions as non-negotiable absolutes {{skitka2010}}. Zmigrod et al. (2020) found behavioral cognitive inflexibility rises at ideological extremes on both the left and the right {{zmigrod2020}}.'
        ],
        ltn: [
          '<strong>Highest systemising, lowest empathising.</strong> On Baron-Cohen\'s cognitive-style scales, libertarians score highest on rule-based systemising and lowest on empathising {{iyer2012}}.',
          '<strong>Low emotional reactivity and high Need for Cognition.</strong> Score lowest on emotionality and disgust sensitivity while scoring high on enjoyment of analytical effort {{iyer2012}}.'
        ]
      }
    },
    {
      id: 'authoritarianism-sdo',
      domain: 'foundations',
      title: 'Authoritarianism and social dominance',
      hint: 'Duckitt dual-process model, Stenner dynamic, and LWA validation',
      intro: 'Duckitt\'s dual-process model separates two distinct psychological paths often conflated as "right-wing": Right-Wing Authoritarianism (driven by perceiving a dangerous world) and Social Dominance Orientation (driven by perceiving a competitive jungle) {{duckitt2001}}. In Ashton &amp; Lee\'s HEXACO model, those two axes trace to separate personality roots: low Openness predicts RWA, while low Honesty-Humility predicts SDO {{ashton2023}}. Recent research also validates an authoritarian cluster on the left.',
      cols: {
        con: [
          '<strong>RWA and SDO as separate routes.</strong> Altemeyer\'s RWA (submission to authority, conventionalism, sanctioned aggression) correlates r approx. 0.4-0.6 with social conservatism {{altemeyer1996}}. Pratto &amp; Sidanius\'s SDO (preference for group hierarchy) maps more closely onto economic hierarchy {{pratto1994}}.',
          '<strong>Stenner\'s distinction.</strong> Only roughly one-third of self-identified conservatives score high on authoritarianism. Conservatives prefer stability and tradition; authoritarians demand uniformity and activate under perceived normative threat {{stenner2005}}.'
        ],
        lib: [
          '<strong>Low RWA and low-to-moderate SDO.</strong> Classical and mainstream liberals score low on both traditional authoritarian submission and group-dominance endorsement.',
          '<strong>Threat activation is not right-only.</strong> Feldman &amp; Stenner (1997) showed perceived normative and societal threats can activate intolerance and punitive preferences across ideological baselines {{feldman1997}}.'
        ],
        lft: [
          '<strong>Left-Wing Authoritarianism (LWA).</strong> Costello et al. (2022) validated a three-factor LWA scale: Anti-Hierarchical Aggression, Anti-Conventionalism, and Top-Down Censorship {{costello2022}}.',
          '<strong>Parallel personality profile, different targets.</strong> High LWA correlates with cognitive rigidity, dogmatism, and endorsement of political aggression against perceived oppressors. Just as most conservatives are not high-RWA, most leftists are not high-LWA, and construct boundaries remain actively debated {{costello2022}}.'
        ],
        ltn: [
          '<strong>Lowest on both RWA and SDO.</strong> Iyer et al. (2012) found libertarians score lower than both conservatives and liberals on authoritarian submission and social dominance {{iyer2012}}.',
          '<strong>Coherent anti-coercion profile.</strong> Neither wishing to dominate others nor willing to submit to authority aligns closely with libertarian theory, though acute security threats can still push subsets toward order preferences.'
        ]
      }
    },
    {
      id: 'lifestyle-consumption',
      domain: 'society',
      title: 'Lifestyle and consumption',
      hint: 'Status signaling, vehicles, EVs, brands, and political consumerism',
      intro: 'Consumer psychology research demonstrates that ideology predicts purchasing patterns even after controlling for income and geography {{ordabayeva2018}}{{rogers2022}}. Measurement is deepest along the conservative-liberal axis; leftist and libertarian patterns draw more heavily on ethnographic observation.',
      cols: {
        con: [
          '<strong>Vertical differentiation ("better" over "different").</strong> Ordabayeva &amp; Fernandes (2018) showed experimentally that conservatives signal status through higher-tier quality within familiar categories rather than quirky novelty {{ordabayeva2018}}, and prefer established national brands over generics {{khan2013}}.',
          '<strong>Vehicles: domestic pickups.</strong> Across ~250,000 annual buyer surveys, Republicans\' top five vehicles are all pickups (Ford F-150, Silverado, Ram) {{strategicvision2020}}. Analysis of 11.1M Pennsylvania vehicle registrations (2025) found Ford trucks alone make up 10% of passenger vehicles in strongly Republican zip codes, where only one-third of vehicles are foreign brands {{phillyinq2025}}.',
          '<strong>Partisan brand sorting and buycotts.</strong> Domestic light beers skew Republican; craft beer skews Democratic, crystallized by the 2023 Bud Light volume drop {{morningconsult2023}}. Chick-fil-A remains the textbook case of simultaneous conservative buycott and liberal boycott {{chickfila2012}}.'
        ],
        lib: [
          '<strong>Horizontal differentiation (variety and novelty).</strong> Liberals try more brands, attend a wider range of performances, and report broader genre variety, reflecting higher Openness {{rogers2022}}.',
          '<strong>Vehicles and EV gap.</strong> Democratic top five skew to compact SUVs and hatchbacks (Subaru Outback and Crosstrek, Honda CR-V, Toyota RAV4, Civic) with two-thirds foreign brands in strongly blue PA zip codes {{strategicvision2020}}{{phillyinq2025}}. Pew (2024): 48% of Democrats vs. 18% of Republicans would seriously consider an EV {{pewEv2024}}.',
          '<strong>Political consumerism and plant-forward eating.</strong> Meta-analysis confirms liberals lead boycott and buycott participation even controlling for income and education {{copeland2022}}{{stolle2013}}. Vegetarians skew ~2:1 Democratic {{pewVeg2016}}.'
        ],
        lft: [
          '<p class="col-caveat">Consumer datasets rarely separate leftists from liberals; patterns below are largely ethnographic.</p>',
          '<strong>Labor provenance over ethical branding.</strong> Mutual aid, worker cooperatives, union-made goods, thrifting, and community fridges. Focuses on who owned the labor rather than corporate B-Corp labels {{barnard2016}}{{ethnoLeft}}.',
          '<strong>Critique of liberal "vote with your fork."</strong> Leftist food writers argue individual boycott consumerism substitutes personal moral hygiene for systemic restructuring {{patel2007}}.'
        ],
        ltn: [
          '<p class="col-caveat">Thinly studied in consumer-psychology datasets; patterns follow systemising and economic-liberty traits.</p>',
          '<strong>Skepticism of moralized consumption mandates.</strong> Prefers voluntary premiums over regulatory bans; views price transparency and fee optimization (Bogleheads, FIRE) as rational craft {{iyer2012}}{{ethnoLibt}}.',
          '<strong>Early crypto and durability ethos.</strong> Modest over-representation in early cryptocurrency adoption {{pewCrypto2023}} alongside strong overlap with "buy-it-for-life" anti-signaling functional gear {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'career-profession',
      domain: 'society',
      title: 'Career, profession, and employer landscape',
      hint: 'Stanford DIME (100M+ donations), physicians, lawyers, and hiring bias',
      intro: 'Adam Bonica\'s Stanford DIME dataset (over 100 million US political donations, 1979-2024) provides the most granular map of ideology by occupation, with the key caveat that political donors skew wealthier and more ideological than non-donors {{bonica2014}}. Affective polarization now exceeds race and religion in US feeling thermometers {{iyengar2012}}, and randomized resume audits confirm partisan callback bias in hiring {{gift2015}}.',
      cols: {
        con: [
          '<strong>Core sectors and trades.</strong> Oil and gas, agriculture, construction, law enforcement, finance, real estate, small business ownership, and evangelical clergy {{bonica2014}}{{verdant2016}}.',
          '<strong>Medical specialty divide.</strong> A JAMA study of 34,552 physicians matched to donations found surgeons, urologists, and anesthesiologists lean Republican, while psychiatrists and pediatricians lean Democrat {{bonicaPhys2014}}.',
          '<strong>Conservative-leaning employers.</strong> Energy majors, defense primes, agribusiness, heartland CPG and retail, law enforcement and senior military officer corps, plus think tanks (Heritage, AEI, Hoover, Federalist Society) {{bonica2014}}.'
        ],
        lib: [
          '<strong>Core sectors.</strong> Education, libraries (~90% D among donors), social work, therapy, public health, journalism, publishing, design, and nonprofits {{bonica2014}}{{verdant2016}}{{weaver2022}}.',
          '<strong>Law and academia.</strong> Across 395,254 US attorneys, lawyers lean ~15 points Democratic overall (elite law schools much higher; prosecutors and tax lawyers more conservative) {{bonicaLaw2015}}. Social psychology and humanities faculty skew ~85-95% liberal via self-selection and cohort replacement {{gross2012}}{{duarte2015}}.',
          '<strong>Liberal-leaning employers.</strong> Mission-branded consumer firms (Patagonia, REI), rank-and-file Big Tech engineers (80-90% D), domestic federal agencies (EPA, HHS, NIH, Education), major foundations, and Hollywood guilds {{bonica2014}}{{opm2024}}.'
        ],
        lft: [
          '<p class="col-caveat">Donation datasets conflate leftists with Democrats; patterns draw on union, small-dollar donor, and DSA data.</p>',
          '<strong>Mission-dense and movement work.</strong> Labor organizing (SEIU, UAW, NNU), public-defender and tenants-rights legal aid, independent left media (Jacobin, In These Times), and critical sociology or ethnic studies {{bonica2014}}{{ethnoLeft}}.',
          '<strong>Adjunct concentration and PMC critique.</strong> Over 70% of US faculty are contingent or adjunct, fueling academic labor unions {{aaup2024}}. Left discourse sharply critiques liberal "professional-managerial class" (PMC) institutions {{ehrenreich1977}}.'
        ],
        ltn: [
          '<strong>Deterministic feedback loops.</strong> Software engineering, quantitative finance (Jane Street, Two Sigma), crypto infrastructure, solo consulting, and startup founding, where compilers or P&amp;L give objective feedback {{broockman2019}}{{pewCrypto2023}}.',
          '<strong>Silicon Valley elite profile.</strong> Broockman et al. (2019, N approx. 600) found tech founders are socially more liberal than Democrats yet economically more anti-union and anti-tax than Republicans {{broockman2019}}.',
          '<strong>Libertarian institutions.</strong> Cato, Reason, Mercatus (GMU), Mises Institute, and colleges refusing federal Title IV funding to avoid regulation (Hillsdale, Grove City) {{hillsdale1984}}. Rare in caring professions {{iyer2012}}.'
        ]
      }
    },
    {
      id: 'hobbies-leisure',
      domain: 'culture',
      title: 'Hobbies, sports, and travel',
      hint: 'Openness-driven variety, tourism sorting, and leisure ecosystems',
      intro: 'Leisure preferences correlate with politics indirectly through personality traits (Openness, Conscientiousness) and geography (urban vs. rural). Claims linking men\'s upper-body strength directly to anti-egalitarianism were dropped in v4.0 due to weak, inconsistent replications across sex and measures {{kerry2019}}.',
      cols: {
        con: [
          '<strong>Routine and heritage recreation.</strong> Hunting, fishing, golf, motorsports, boating, youth sports coaching, barbecue, home and auto restoration, and church-anchored community events {{pewReligion}}.',
          '<strong>Domestic and family travel.</strong> Skews domestic, family-centered (32% R vs. 23% D), and cruise-friendly (62% R vs. 45% D comfortable); 11% of Republicans say they would never travel abroad vs. 5% of Democrats {{mmgy2019}}.',
          '<strong>Sports viewership.</strong> NASCAR shows the largest partisan tilt (~60-65% R), alongside college football, rodeo, and heartland MLB {{sports2023}}.'
        ],
        lib: [
          '<strong>Breadth of exposure.</strong> Measured across multiple datasets: liberals report more distinct hobbies, music genres, and live cultural performances than conservatives {{rogers2022}}.',
          '<strong>Urban, international, and civic-sensitive travel.</strong> More than twice as likely to plan city-exploration vacations and more likely to travel solo (33% vs. 21%) {{mmgy2019}}. Experiments (N > 2,000) show Democrats reduce interest in destinations experiencing democratic backsliding {{anson2024}}.',
          '<strong>Sports and audio.</strong> Soccer (Premier League, MLS, NWSL), tennis, NBA, cycling, WNBA, plus NPR and long-form culture podcasts {{sports2023}}{{edison2024}}.'
        ],
        lft: [
          '<p class="col-caveat">Primarily ethnographic; recreation surveys rarely separate leftists from liberals.</p>',
          '<strong>Prefigurative hobbies.</strong> Community gardens, zine fairs, DIY punk shows, radical reading groups, mutual-aid bike repair, and long-form BreadTube video essays {{ethnoLeft}}{{waytz2019}}.',
          '<strong>Platform migration.</strong> Stronger post-2022 presence on TikTok (where political content leans left), Bluesky, and Mastodon {{pewSocial2024}}.'
        ],
        ltn: [
          '<strong>Tinkerable solo mastery.</strong> Brazilian jiu-jitsu, strategy games (chess, Go, eurogames), shooting sports, coding side projects, poker, and prediction markets (Manifold, Polymarket) {{ethnoLibt}}.',
          '<strong>Rationalist and hard-SF overlap.</strong> LessWrong and Astral Codex Ten community censuses repeatedly show 40-50% libertarian self-identification, the largest political share in those spaces {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'habits-patterns',
      domain: 'society',
      title: 'Habits and household milestones',
      hint: 'Marriage, fertility desires (N = 67,557), charitable giving, and routines',
      intro: 'The widely cited Carney et al. (2008) bedroom-and-office tidiness study (N = 76 bedrooms) was removed in v4.0 for tiny-sample overfitting. What holds up at massive scale are demographic life-course gaps in marriage, fertility desires, charitable giving, and mental-health uptake.',
      cols: {
        con: [
          '<strong>Earlier marriage and higher fertility desires.</strong> Monitoring the Future data across 67,557 12th-graders (1989-2019) shows conservative youth desire more children even at age 17, surviving controls for religiosity and SES {{kuo2024}}. In 2024 US county data, top-quintile Trump counties averaged TFR 1.76 vs. 1.37 in top-quintile Harris counties {{wilcox2025}}.',
          '<strong>Charitable giving and volunteering.</strong> US conservatives donate more per capita and volunteer at higher rates, an effect mediated almost entirely by religious attendance; secular conservatives and secular liberals give at similar rates {{brooks2006}}.'
        ],
        lib: [
          '<strong>Delayed household milestones.</strong> Pooled 2021-2024 data show a widening marriage gap among women ages 25-35 by ideology; Pew (2023, N = 5,073) documents a 20+ point partisan gap in rating marriage and parenthood as key to flourishing {{wilcox2025}}.',
          '<strong>Higher mental-health and therapy engagement.</strong> Greater openness to psychological vocabulary, counseling uptake, and preventive health discourse (see Well-being for clinical trends) {{gimbrone2022}}.'
        ],
        lft: [
          '<p class="col-caveat">Observed primarily in ethnographic and subcultural reporting rather than national panels.</p>',
          '<strong>Alternative household models.</strong> Cooperative group houses, shared finances, and explicit "chosen family" norms questioning the nuclear-family default {{ethnoLeft}}.',
          '<strong>Politicized daily routine.</strong> Everyday choices around transit, food, rent, and consumption are treated as continuous with political solidarity.'
        ],
        ltn: [
          '<strong>Quantified solo optimization.</strong> Sleep tracking, lifting logs, spreadsheets for personal budgets and nutrition, and strong audience overlap with health-optimization podcasts {{ethnoLibt}}{{edison2024}}.',
          '<strong>Self-built routines.</strong> Reflects high systemising and autonomy focus; social attachment trade-offs appear clearly in Family and Well-being data {{iyer2012}}.'
        ]
      }
    },
    {
      id: 'media-diet',
      domain: 'culture',
      title: 'Media and information diet',
      hint: 'Parallel ecosystems and Chris Bail\'s social-media prism',
      intro: 'Each worldview inhabits a distinct information ecosystem with sparse overlap. Chris Bail\'s field experiments show exposing partisans to opposing feeds often deepens polarization {{bail2021}}, Finkel et al. (2020) trace the rise of moralized political sectarianism {{finkel2020}}, and Pennycook &amp; Rand (2019) show susceptibility to partisan fake news reflects cognitive laziness more than pure partisan motivation across both sides {{pennycook2019}}.',
      cols: {
        con: [
          '<strong>Core outlets.</strong> Fox News, WSJ editorial pages, talk radio, National Review, Daily Wire, The Free Press, local newspapers, and church networks.',
          '<strong>Narrative register.</strong> Erosion of institutional standards, order, and cultural cohesion under elite mismanagement {{jost2003}}.'
        ],
        lib: [
          '<strong>Core outlets.</strong> The New York Times, Washington Post, NPR, The Atlantic, The Economist, The Daily podcast, and long-form investigative journalism.',
          '<strong>Narrative register.</strong> Institutional complexity, expert consensus, and incremental reform threatened by populist backsliding.'
        ],
        lft: [
          '<strong>Core outlets.</strong> Jacobin, Current Affairs, The Intercept, Dissent, Novara Media, Drop Site News, Verso books, and left podcasts.',
          '<strong>Narrative register.</strong> Capital and empire drive outcomes; mainstream liberal media normalizes both.'
        ],
        ltn: [
          '<strong>Core outlets.</strong> Reason, EconTalk, Marginal Revolution, Cato, independent Substacks, and long-form interview podcasts (Rogan, Fridman, Ferriss) {{edison2024}}.',
          '<strong>Narrative register.</strong> Both regulators and culture-war moralists ignore incentives and unintended consequences.'
        ]
      }
    },
    {
      id: 'family-community',
      domain: 'society',
      title: 'Family, relationships, and the Harvard Study',
      hint: '84-year longitudinal flourishing data and the libertarian attachment tension',
      intro: 'The 84-year Harvard Study of Adult Development reaches one blunt conclusion: warm relationships are the strongest predictor of lifelong health and happiness {{waldinger2023}}, matching Holt-Lunstad\'s meta-analysis of 148 studies (N = 308,849) showing social integration rivals quitting smoking for mortality risk {{holtlunstad2010}}. Crucially, former study director George Vaillant (a lifelong Democrat) reported zero flourishing advantage for either side: conservatives and liberals scored identically on marriage stability, mental health, altruism, and aging {{vaillant2012}}.',
      cols: {
        con: [
          '<strong>Concentric moral circles.</strong> Duties radiate outward from family to local congregation and nation, producing dense, bonded local networks {{waytz2019}}.',
          '<strong>Harvard Study takeaway.</strong> Tight family and faith networks are strongly protective, though political ideology itself does not outperform liberal peers on the overall Decathlon of Flourishing {{vaillant2012}}.'
        ],
        lib: [
          '<strong>Wider, looser networks.</strong> Greater moral extension to strangers, immigrants, and global causes {{waytz2019}}, anchored in chosen friendships and professional communities.',
          '<strong>Harvard Study takeaway.</strong> Identical long-term flourishing to conservatives {{vaillant2012}}, with career-as-identity ("workism") posing a documented strain on close relationships {{thompson2019}}.'
        ],
        lft: [
          '<strong>Solidarity and chosen family.</strong> Collective organizing and mutual aid can build high-trust Putnam-style social capital {{putnam2000}}.',
          '<strong>High-conviction schism risk.</strong> Skitka\'s moral-conviction research shows intense moralized communities generate both fierce loyalty and sharp interpersonal ruptures over ideological disagreement {{skitka2010}}.'
        ],
        ltn: [
          '<strong>Thinner comparative social bonds.</strong> Across ~12,000 libertarians, Iyer et al. (2012) measured lower reported love for family, friends, romantic partners, and generic others than liberals or conservatives {{iyer2012}}.',
          '<strong>The flourishing tension.</strong> Paired with Harvard Study findings on relational warmth, the worldview most committed to personal autonomy also reports less of the single variable most predictive of late-life flourishing {{waldinger2023}}{{baumeister1995}}.'
        ]
      }
    },
    {
      id: 'religion-spirituality',
      domain: 'society',
      title: 'Religion, spirituality, and Lakoff\'s two Christianities',
      hint: 'Weekly attendance, tight cultures, and competing metaphors for God',
      intro: 'Weekly religious attendance remains one of the strongest predictors of US conservative voting {{pewReligion}}. Yet Lakoff (Ch. 14) shows scripture does not mechanically dictate politics: believers read the same texts through either a Strict Father or Nurturant Parent metaphor for God {{lakoff2016}}.',
      cols: {
        con: [
          '<strong>Strict Father theology.</strong> Emphasizes divine moral authority, Original Sin as moral debit, obedience, and accountability at the Last Judgment {{lakoff2016}}. Cross-culturally, higher orthodoxy aligns with social conservatism.',
          '<strong>Tight-culture parallel (Singapore).</strong> Across folk religion, Islam, Christianity, and Hinduism, family-order conservatism pairs with cultural tightness: strong norms and low deviance tolerance {{chua2017}}{{gelfand2011}}.'
        ],
        lib: [
          '<strong>Nurturant Parent theology and rising "Nones."</strong> Religious liberals focus on grace, compassion, and social justice (mainline Protestant, Reform Judaism, liberal Catholic) {{lakoff2016}}; under-40 liberals are now majority unaffiliated {{pewReligion}}.',
          '<strong>"Spiritual but not religious."</strong> Comfortable with immanent, compassionate spirituality; averse to punitive moral authority.'
        ],
        lft: [
          '<strong>Bimodal religious relation.</strong> Either firmly secular (Marxist materialist critique) or anchored in radical prophetic traditions (liberation theology, Black church organizing, Catholic Worker movement) {{marx1867}}{{lakoff2016}}.',
          '<strong>Post-institutional spirituality.</strong> Younger left subcultures sometimes adopt astrology, tarot, or pagan symbolism outside organized churches {{ethnoLeft}}.'
        ],
        ltn: [
          '<strong>Highest atheism and agnosticism.</strong> Libertarians score lowest on religiosity of the major political groups {{iyer2012}}.',
          '<strong>Heterodox believers and secular canons.</strong> Religious libertarians favor strict church-state separation; secular subcultures often build canon-like communities around Objectivism or rationalism {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'ai-technology',
      domain: 'society',
      title: 'Attitude toward AI and technology',
      hint: 'Pew 2025 convergence on concern, four-way split on governance',
      intro: 'Pew (June 2025, N = 5,023) found Republicans and Democrats now express nearly identical overall concern about AI in daily life (50% vs. 51% more concerned than excited), yet diverge on governance (64% of Democrats vs. 55% of Republicans favor stronger regulation) {{pewAi2025}}. AI also splits each camp internally.',
      cols: {
        con: [
          '<strong>Cultural and institutional distrust.</strong> 71% of Republicans believe major tech firms favor liberals {{pewTech2024}}. Cultural worries center on erosion of family formation, working-class male displacement, and religious concerns over human dignity.',
          '<strong>Emerging national-strength tech right.</strong> A rising faction backs domestic AI acceleration as geopolitical strength while opposing incumbent Big Tech gatekeepers {{andreessen2023}}.'
        ],
        lib: [
          '<strong>Cautious governance and safety frameworks.</strong> Favors bias audits, algorithmic transparency, NIST risk standards, and EU AI Act-style guardrails {{pewAi2025}}.',
          '<strong>Academic AI ethics dominance.</strong> Algorithmic-fairness and safety-ethics scholarship is overwhelmingly progressive in both demographics and critical framing {{bender2021}}.'
        ],
        lft: [
          '<strong>Labor and extraction critique.</strong> Frames generative AI as enclosure of the creative commons, compute monopoly, and low-wage global data labeling {{perrigo2023}}.',
          '<strong>Organized refusal vs. minority acceleration.</strong> Unions (WGA 2023 AI clauses) and artist lawsuits push active refusal {{wga2023}}, while a smaller wing argues automation could liberate labor if collectively owned {{bastani2019}}.'
        ],
        ltn: [
          '<strong>Techno-optimism and open weights.</strong> Celebrates rapid progress and open-weight models (Llama, Mistral, DeepSeek) as decentralized checks on corporate and state monopolies {{andreessen2023}}.',
          '<strong>Skepticism of compute governance.</strong> Views centralized AI-safety licensing proposals as regulatory capture that entrenches incumbents {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'attitude-work',
      domain: 'society',
      title: 'Attitude toward work',
      hint: 'Lakoff Work Reward vs. Work Exchange, workism, and labor revival',
      intro: 'Few questions separate the four worldviews more cleanly than "What is work for?" Lakoff (Ch. 4) shows two competing metaphors underneath the debate: <strong>Work Reward</strong> (obedience to legitimate employer authority rewarded with pay) vs. <strong>Work Exchange</strong> (voluntary trade of valuable labor for wages) {{lakoff2016}}.',
      cols: {
        con: [
          '<strong>Work as moral duty and dignity.</strong> Rooted in Protestant work-ethic anthropology and Lakoff\'s Work Reward frame {{weber1905}}{{lakoff2016}}. Pew (2023): 71% of Republicans favor Medicaid work requirements vs. 31% of Democrats {{pewWork2023}}.',
          '<strong>Earned dignity and self-reliance.</strong> Strong alignment with skilled trades and non-college working-class pride {{pewCoalitions2024}}. Parallels Singapore\'s PAP "no free lunch" meritocratic ethic, where supporting oneself and one\'s family through honest work is treated as the foundation of personal dignity and social cohesion {{chua2017}}.'
        ],
        lib: [
          '<strong>Work as self-actualization ("workism").</strong> Career serves as meaning, identity, and civic contribution {{thompson2019}}. Bonica donor data reflect a clear mission-vs-compensation trade-off in education and nonprofits {{bonica2014}}.',
          '<strong>Regulated Work Exchange.</strong> Accepts labor markets when paired with safety nets, family leave, and work-life balance norms {{lakoff2016}}.'
        ],
        lft: [
          '<strong>Surplus extraction and structural critique.</strong> Views wage labor through Marx\'s extraction lens and Graeber\'s critique of hollow bureaucracy {{marx1867}}{{graeber2018}}. Left-leaning sociologists such as Teo You Yenn argue that meritocratic "no free lunch" narratives treat structural poverty as individual failure, masking uneven starting lines facing low-wage families {{teo2018}}.',
          '<strong>Union revival and organizing paradox.</strong> NLRB union-election petitions jumped 53% in FY 2022 alongside high-profile strikes {{nlrb2024}}, even as activists often pour exhausting hours into movement work while rejecting capitalist grind culture {{ethnoLeft}}.'
        ],
        ltn: [
          '<strong>Pure voluntary contract.</strong> Treats wages as mutual exchange; minimum wages are opposed as coercive interference rather than merely inefficient {{friedman1962}}{{lakoff2016}}.',
          '<strong>Anti-credentialism and gig flexibility.</strong> Skeptical of degree signaling {{caplan2018}}; favors self-directed entrepreneurship, freelancing, and flexible contracting.'
        ]
      }
    },
    {
      id: 'music-aesthetics',
      domain: 'culture',
      title: 'Music and aesthetic taste',
      hint: '70% partisan classification from music alone and visual subcultures',
      intro: 'Music taste is one of the strongest unobtrusive behavioral markers of political identity: Mack (2024) classified US Democrat vs. Republican affiliation with ~70% accuracy from music preferences alone {{mack2024}}, building on Rentfrow &amp; Gosling\'s personality-music framework {{rentfrow2003}}.',
      cols: {
        con: [
          '<strong>Country music as strongest partisan marker.</strong> Mack (2024) found country uniquely both predicts Republican identity and actively repels Democrats, aligning with themes of faith, family, rural life, and tradition {{mack2024}}.',
          '<strong>Aesthetic register.</strong> Classic rock, Christian rock, heritage Americana, and unironic craftsman visuals {{ethnoCulture}}.'
        ],
        lib: [
          '<strong>Genre breadth and cultural signaling.</strong> Streaming analyses show wider genre diversity among Democrats {{whitman2012}}{{rogers2022}}; notably, one UT study found liberals over-claimed jazz and R&amp;B listening relative to actual familiarity {{whitman2012}}.',
          '<strong>Aesthetic register.</strong> Indie folk, NPR-adjacent singer-songwriters, and clean Scandinavian or gallery minimalism ("Filterworld" aesthetic) {{chayka2024}}.'
        ],
        lft: [
          '<strong>Protest lineage and anti-corporate platforms.</strong> Politically charged hip-hop, punk, protest folk, and vocal preference for Bandcamp over Spotify\'s streaming model {{pelly2025}}{{ethnoCulture}}.',
          '<strong>Aesthetic register.</strong> DIY zine collage, print-press typography, and deliberate anti-polish visuals {{ethnoLeft}}.'
        ],
        ltn: [
          '<strong>Individualist rock, prog, and talk-first audio.</strong> Rush (explicitly inspired by Ayn Rand on <em>2112</em>), metal, and electronic music {{ethnoCulture}}. Long-form idea podcasts often displace music as primary audio {{edison2024}}.',
          '<strong>Aesthetic register.</strong> Functional industrial design, cyberpunk, and engineering minimalism {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'books-reading',
      domain: 'culture',
      title: 'Books and reading diet',
      hint: 'Top Goodreads user-voted political lists and fiction registers',
      intro: 'Rather than guessing ideological reading lists, the canons below draw directly from Goodreads\' largest community-voted political lists across all four camps, alongside each tradition\'s recurring fiction register.',
      cols: {
        con: [
          '<strong>Top Goodreads Conservative lists.</strong> Russell Kirk (<em>The Conservative Mind</em>), Barry Goldwater (<em>The Conscience of a Conservative</em>), Edmund Burke (<em>Reflections on the Revolution in France</em>), Alexis de Tocqueville (<em>Democracy in America</em>), Thomas Sowell (<em>A Conflict of Visions</em>, <em>Basic Economics</em>), Friedrich Hayek (<em>The Road to Serfdom</em>), Mark Levin (<em>Liberty and Tyranny</em>), and J. D. Vance (<em>Hillbilly Elegy</em>) {{goodreadsCon}}.',
          '<strong>History and fiction.</strong> Founding Fathers and military history (David McCullough, Ron Chernow, Andrew Roberts), devotional reading, and competence-centered thrillers (Tom Clancy, Vince Flynn) {{ethnoCulture}}.'
        ],
        lib: [
          '<strong>Top Goodreads Progressive &amp; Liberal lists.</strong> Howard Zinn (<em>A People\'s History of the United States</em>), Michelle Alexander (<em>The New Jim Crow</em>), Paul Krugman (<em>The Conscience of a Liberal</em>), Ta-Nehisi Coates (<em>Between the World and Me</em>), Isabel Wilkerson (<em>Caste</em>), Barbara Ehrenreich (<em>Nickel and Dimed</em>), Robert Reich (<em>Saving Capitalism</em>), and Jane Mayer (<em>Dark Money</em>) {{goodreadsLib}}.',
          '<strong>Fiction and social reading.</strong> Literary fiction, political memoirs, and book clubs as an enduring liberal civic-social institution {{ethnoCulture}}.'
        ],
        lft: [
          '<strong>Top Goodreads Leftist lists.</strong> Karl Marx and Friedrich Engels (<em>The Communist Manifesto</em>, <em>Capital</em>), Mark Fisher (<em>Capitalist Realism</em>), Frantz Fanon (<em>The Wretched of the Earth</em>), Vladimir Lenin (<em>The State and Revolution</em>), Eduardo Galeano (<em>Open Veins of Latin America</em>), Michael Parenti (<em>Blackshirts and Reds</em>), Edward Herman and Noam Chomsky (<em>Manufacturing Consent</em>), and Naomi Klein (<em>The Shock Doctrine</em>) {{goodreadsLft}}.',
          '<strong>Speculative fiction.</strong> Ursula K. Le Guin (<em>The Dispossessed</em>), Octavia Butler, China Mieville, and Kim Stanley Robinson as systemic thought experiments {{ethnoLeft}}.'
        ],
        ltn: [
          '<strong>Top Goodreads Libertarian lists.</strong> Ayn Rand (<em>Atlas Shrugged</em>, <em>The Fountainhead</em>), Frederic Bastiat (<em>The Law</em>), Henry Hazlitt (<em>Economics in One Lesson</em>), Friedrich Hayek (<em>The Road to Serfdom</em>), Ludwig von Mises (<em>Human Action</em>), Murray Rothbard (<em>Anatomy of the State</em>, <em>For a New Liberty</em>), Milton Friedman (<em>Capitalism and Freedom</em>), Robert Nozick (<em>Anarchy, State, and Utopia</em>), and David Boaz (<em>The Libertarian Mind</em>) {{goodreadsLtn}}.',
          '<strong>Hard sci-fi.</strong> Robert A. Heinlein (<em>The Moon Is a Harsh Mistress</em>, which popularized "TANSTAAFL"), Neal Stephenson, and Vernor Vinge exploring spontaneous order {{goodreadsLtn}}{{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'speaking-rhetoric',
      domain: 'culture',
      title: 'Speaking style and political rhetoric',
      hint: '381,609 speeches, 11.7M tweets, Lakoff framing, and extremist anger',
      intro: 'Political psycholinguistics offers some of the cleanest large-sample behavioral data in the field: Sterling, Jost &amp; Bonneau (2020) analyzed 11.7M tweets from ~25,000 users (confirming 23 of 27 hypotheses) {{sterling2020}}, and Schoonvelde et al. (2019) analyzed 381,609 parliamentary speeches across five democracies {{schoonvelde2019}}.',
      cols: {
        con: [
          '<strong>Simpler syntax and more concrete nouns.</strong> Across five European parliaments, conservative speeches score consistently lower on syntactic complexity {{schoonvelde2019}}. Republican presidents use a higher proportion of concrete nouns, conveying definite stability {{cichocka2016}}.',
          '<strong>Certainty, tradition, and direct causation.</strong> Higher rates of words invoking security, power, tradition, and direct personal agency {{sterling2020}}{{lakoff2016}}.'
        ],
        lib: [
          '<strong>Higher syntactic and integrative complexity.</strong> Longer multi-clause sentences ("liberals lecture, conservatives communicate") {{schoonvelde2019}} and greater acknowledgment of trade-offs {{tetlock1983}}.',
          '<strong>Prosocial and indirect language.</strong> Higher use of benevolence verbs (assist, nurture, improve) {{sterling2020}} and greater tendency to read indirect pragmatic meaning in conversation {{holtgraves2022}}.'
        ],
        lft: [
          '<strong>Structural jargon and rapid shibboleths.</strong> Specialized theoretical terms (praxis, hegemony, material conditions, neoliberalism) serve both analytical and in-group signaling functions {{ethnoLeft}}.',
          '<strong>Extremist anger symmetry.</strong> Frimer et al. (2019) showed angry, negative language rises sharply among both left-wing and right-wing extremists compared with moderates {{frimer2019}}.'
        ],
        ltn: [
          '<strong>Economics as universal grammar.</strong> Applies marginal incentives, moral hazard, rent-seeking, and revealed preference to politics, dating, and law alike.',
          '<strong>Axiomatic deductive style.</strong> Reasons top-down from first principles (self-ownership, non-aggression) with aphoristic compression and "have you read Hayek/Sowell?" gatekeeping {{ethnoLibt}}.'
        ]
      }
    },
    {
      id: 'demographics',
      domain: 'wellbeing',
      title: 'Demographics: who they actually are',
      hint: 'Pew 2024 validated voter coalitions (1996-2023) and sub-group skews',
      intro: 'Drawn primarily from Pew\'s 2024 <em>Changing Partisan Coalitions</em> (nearly 30 years of validated US voter data) {{pewCoalitions2024}} alongside Iyer et al.\'s large libertarian survey {{iyer2012}}. Patterns are US-centric, with partial echoes across Anglo democracies.',
      cols: {
        con: [
          '<strong>Coalition shift.</strong> 79% non-Hispanic white (down from 93% two decades ago, with modest Hispanic and Asian gains); voters 65+ lean Republican; non-college white voters (~60% R) form the modern realignment core {{pewCoalitions2024}}.',
          '<strong>Geography and household.</strong> Rural, exurban, small towns, white evangelicals (~75-80% R), and married parents {{pewCoalitions2024}}{{pewReligion}}.'
        ],
        lib: [
          '<strong>Coalition profile.</strong> 44% Black, Hispanic, Asian, or multiracial (up from 23% in 1996); voters 18-24 lean Democratic nearly 2:1 (66-34); college-educated and postgraduate voters shifted steadily D {{pewCoalitions2024}}.',
          '<strong>Geography and income.</strong> Urban cores and inner suburbs; bimodal ("donut-shaped") income distribution combining high-income professionals and lower-income service workers {{pewCoalitions2024}}.'
        ],
        lft: [
          '<strong>Young, educated, and whiter than the Democratic base.</strong> Heavily Gen Z and younger Millennials; DSA surveys and activism studies show organized leftism is whiter and more credentialed than Democratic voters overall {{dsaDemo}}.',
          '<strong>Status-income mismatch.</strong> Frequently over-credentialed relative to pay (adjuncts, graduate students, nonprofit staff) in cultural-capital cities {{aaup2024}}.'
        ],
        ltn: [
          '<strong>Starkest gender skew in political psychology.</strong> Iyer et al. (2012) found self-identified libertarian samples roughly ~75% male {{iyer2012}}.',
          '<strong>Profile.</strong> Disproportionately 25-45, STEM/economics/finance educated, highest rate of atheism/agnosticism, higher average income, clustered in tech metros and rural liberty enclaves {{iyer2012}}.'
        ]
      }
    },
    {
      id: 'wellbeing-happiness',
      domain: 'wellbeing',
      title: 'Well-being, meaning, and mental health',
      hint: 'Onraet meta-analysis, EMA meaning-in-life, depression gap, and Wojcik correction',
      intro: 'Conservatives report modestly higher life satisfaction in US surveys (Onraet et al. meta-analysis: overall r approx. 0.12, stronger in North America and near-zero in Australia/NZ) {{onraet2013}}. In v4.0, the famous Wojcik et al. (2015) "liberals display more happiness" claim was removed after co-author Matt Motyl and colleagues (Frimer et al., 2019) showed its linguistic results broke under proper controls and conflated ideology with extremism {{frimer2019}}.',
      cols: {
        con: [
          '<strong>Higher reported life satisfaction and meaning.</strong> Newman et al. (2019) confirmed conservatives report greater meaning and purpose not just retrospectively, but in daily-diary and momentary experience sampling, surviving religiosity controls {{newman2019}}.',
          '<strong>Competing explanations.</strong> Napier &amp; Jost attribute part of the gap to system-justifying beliefs buffering distress {{napier2008}}; Schlenker et al. emphasize personal agency, optimism, marriage, and religious community embedding {{schlenker2012}}{{holtlunstad2010}}.'
        ],
        lib: [
          '<strong>Widening youth depression gap.</strong> Gimbrone et al. (2022) documented internalizing symptoms (depression, anxiety) rising sharply among liberal adolescents relative to conservative peers post-2010 {{gimbrone2022}}. Removing respondents diagnosed with depression eliminates most of the overall ideological happiness gap in representative US data {{algharbi2023}}.',
          '<strong>Greater psychological richness.</strong> Oishi &amp; Westgate distinguish happiness, meaning, and <em>psychological richness</em> (varied, complex, perspective-changing experiences), where high-Openness liberals score higher {{oishi2022}}.'
        ],
        lft: [
          '<strong>Climate distress and activist burnout.</strong> A 10-country survey (N = 10,000) found severe youth climate anxiety correlates strongly with progressive identification {{hickman2021}}, compounded by documented emotional exhaustion in justice organizing {{gorski2019}}.',
          '<strong>Solidarity vs. doomerism.</strong> Dense organizing networks provide protective social capital {{putnam2000}}, pushing back against online collapse-focused subcultures {{ethnoLeft}}.'
        ],
        ltn: [
          '<strong>Lowest comparative life satisfaction.</strong> In Iyer et al. (2012), libertarians averaged lower life satisfaction (~66/100) than both liberals (~70) and conservatives (~74) {{iyer2012}}.',
          '<strong>The autonomy paradox.</strong> Maximizing personal autonomy yields higher income and independence, yet beyond a threshold, human well-being depends heavily on relational belonging {{baumeister1995}}{{waldinger2023}}.'
        ]
      }
    },
    {
      id: 'humor-memes',
      domain: 'culture',
      title: 'Humor, satire, and memes',
      hint: 'Dannagal Young\'s Irony vs. Outrage framework and internet subcultures',
      intro: 'What makes people laugh often tracks their worldview more honestly than survey responses. Dannagal Young\'s monograph identifies a structural split in modern US media between left-leaning irony satire and right-leaning outrage comedy {{young2019}}.',
      cols: {
        con: [
          '<strong>Direct punchlines and sincerity.</strong> Classic observational setup-punchline comedy, Christian-coded satire (The Babylon Bee), and talk-radio outrage humor {{young2019}}.',
          '<strong>Suspicion of pervasive irony.</strong> Heavy postmodern irony often reads as sneering, corrosive, or elitist.'
        ],
        lib: [
          '<strong>Civic-explainer satire.</strong> Jon Stewart, John Oliver, Stephen Colbert, SNL Weekend Update, and New Yorker cartoons treating sharp irony as democratic accountability {{young2019}}.',
          '<strong>Prose-forward memes.</strong> Text-dense, restrained, and literary formats.'
        ],
        lft: [
          '<strong>Post-ironic and class-satire ecosystems.</strong> Layered ironic, post-ironic, and doomer formats (Chapo Trap House, dril lineage, wojak variations) with fast-moving internal factions {{ethnoLeft}}{{ethnoCulture}}.',
          '<strong>Anti-billionaire punchlines.</strong> Dark humor aimed squarely at corporate and institutional elites.'
        ],
        ltn: [
          '<strong>Equal-opportunity mockery.</strong> South Park (creators self-identify as libertarian) and Ron Swanson (Parks and Recreation\'s fictional anti-bureaucrat foil) target sacred cows across both parties {{ethnoCulture}}.',
          '<strong>Insider econ and crypto memes.</strong> Half-joking "taxation is theft" riffs, self-mocking Ayn Rand jokes, and crypto-Twitter lingo {{pewCrypto2023}}{{ethnoLibt}}.'
        ]
      }
    }
  ];

  const COMPARE_PROFILES = {
    con: {
      name: 'Conservative',
      tagline: 'Order, proportionality, and tradition',
      attrs: {
        'Exemplary figures': 'Reagan, Thatcher, Burke, Buckley, Roger Scruton, Thomas Sowell.',
        'Core principle': 'Preserve institutions that work; reform slowly and only after grasping the unintended costs.',
        'Lakoff family model': 'Strict Father: competitive world requires moral strength, clear authority, and self-discipline; nurturance is conditional.',
        'Moral accounting & work': 'Retribution over leniency; Work Reward metaphor linking effort, duty, and earned hierarchy.',
        'Moral palette (MFQ-2)': 'Balanced across Care, Proportionality, Loyalty, Authority, and Purity; lower on Equality.',
        'Big Five (Sibley 2012)': 'Lower Openness (r = -0.18) and higher Conscientiousness (r = +0.10) across 73 studies.',
        'Cognitive & epistemic profile': 'Higher need for closure on social issues (Costello 2023); equal partisan confirmation bias to liberals (Ditto 2019); physiological threat claims did not replicate (Bakker 2020).',
        'Authoritarianism profile': 'Higher RWA on average and moderate SDO; Stenner estimates only ~1/3 of conservatives are true authoritarians.',
        'View of markets': 'Productive and moral, yet subordinate to family, faith, and cultural order.',
        'Typical careers': 'Energy, agriculture, construction, finance, law enforcement, surgery, small business, clergy.',
        'Harvard Study & well-being': 'Identical long-term flourishing to liberals (Vaillant 2012); higher reported meaning in momentary experience sampling (Newman 2019).',
        'Characteristic blind spot': 'Treating existing hierarchies as natural or deserved simply because they endure.'
      }
    },
    lib: {
      name: 'Liberal',
      tagline: 'Care, equality, and institutional reform',
      attrs: {
        'Exemplary figures': 'Obama, FDR, Rawls, J. S. Mill, John Dewey, Ezra Klein.',
        'Core principle': 'Repair market and social failures through rights, regulation, and public investment.',
        'Lakoff family model': 'Nurturant Parent: empathy, protection, mutual respect, and public resources enable private flourishing.',
        'Moral accounting & work': 'Restitution and positive action over retribution; regulated Work Exchange with safety nets.',
        'Moral palette (MFQ-2)': 'Heavy on Care and Equality; skeptical of Loyalty, Authority, and Purity as binding rules.',
        'Big Five (Sibley 2012)': 'Higher Openness to Experience; moderate-to-high Agreeableness.',
        'Cognitive & epistemic profile': 'Higher integrative complexity (Tetlock 1983) and ambiguity tolerance; equal partisan bias (Ditto 2019); ACC brain-volume claim failed to replicate (Petropoulos Petalas 2024).',
        'Authoritarianism profile': 'Low RWA and low-moderate SDO; normative threats can still activate punitive attitudes (Feldman & Stenner 1997).',
        'View of markets': 'Essential wealth engine that requires firm guardrails, consumer protection, and redistribution.',
        'Typical careers': 'Education, libraries, healthcare, therapy, nonprofits, law, media, rank-and-file tech.',
        'Harvard Study & well-being': 'Identical flourishing to conservatives (Vaillant 2012); higher psychological richness (Oishi 2022), paired with higher youth depression rates post-2010 (Gimbrone 2022).',
        'Characteristic blind spot': 'Assuming raw facts persuade without moral framing, or mistaking awareness for structural delivery.'
      }
    },
    lft: {
      name: 'Leftist',
      tagline: 'Structural equality and collective solidarity',
      attrs: {
        'Exemplary figures': 'Marx, Bernie Sanders, Chomsky, Rosa Luxemburg, David Graeber, Angela Davis.',
        'Core principle': 'Inequality is structural; democratize economic power rather than merely cushioning capitalism.',
        'Lakoff family model': 'Systemic Nurturance: extends nurturant obligations to collective ownership and structural causation.',
        'Moral accounting & work': 'Views capitalist wage exchange as structurally imbalanced extraction; emphasizes collective labor power.',
        'Moral palette (MFQ-2)': 'Highest Care and Equality plus anti-oppression liberty; Loyalty redirected toward solidarity.',
        'Big Five (Sibley 2012)': 'High Openness paired with sharper moral disagreeableness toward hierarchy and injustice.',
        'Cognitive & epistemic profile': 'Widest moral circle (Waytz 2019) and high moral conviction (Skitka 2010); cognitive rigidity and angry language rise at extremes on both flanks (Zmigrod 2020; Frimer 2019).',
        'Authoritarianism profile': 'Costello et al. (2022) validated Left-Wing Authoritarianism (anti-hierarchical aggression, top-down censorship); applies to an extreme subset, not the whole left.',
        'View of markets': 'Structurally exploitative; core human necessities should be decommodified.',
        'Typical careers': 'Union organizing, public defense, tenants-rights law, independent media, critical academia, co-ops.',
        'Harvard Study & well-being': 'Not isolated in Harvard cohorts; organizing offers protective solidarity alongside documented climate anxiety and activist burnout (Hickman 2021; Gorski 2019).',
        'Characteristic blind spot': 'Turning solidarity into purity spirals and assuming every institutional failure is intentional malice.'
      }
    },
    ltn: {
      name: 'Libertarian',
      tagline: 'Autonomy, noninterference, and voluntary trade',
      attrs: {
        'Exemplary figures': 'Friedman, Hayek, Nozick, Ron Paul, Ayn Rand, Peter Thiel, Javier Milei.',
        'Core principle': 'Coercion requires strict justification; voluntary exchange and private choices do not.',
        'Lakoff family model': 'Radial pragmatic Strict Father variant (Ch. 17): self-interest as end, noninterference as moral focus; empirically distinct on Openness and low religiosity (Iyer 2012).',
        'Moral accounting & work': 'Strict voluntary Work Exchange and Proportionality; rejects coercive redistribution.',
        'Moral palette (MFQ-2)': 'Liberty dominant (~2 SD above liberals on economic liberty) plus high Proportionality; lowest on Care and binding trio.',
        'Big Five (Sibley 2012)': 'High Openness, distinctly low Agreeableness, and lowest emotionality (Iyer 2012).',
        'Cognitive & epistemic profile': 'Highest Baron-Cohen systemising, lowest empathising, high Need for Cognition (Iyer 2012).',
        'Authoritarianism profile': 'Lowest on both RWA and SDO (Iyer 2012): refuses both controlling others and submitting to controllers.',
        'View of markets': 'Best decentralized information and coordination mechanism available (Hayek 1945).',
        'Typical careers': 'Software engineering, quant finance, crypto, solo consulting, entrepreneurship, civil-liberties law.',
        'Harvard Study & well-being': 'Lowest life satisfaction and thinnest social bonds of the three surveyed groups (Iyer 2012), creating a direct tension with Harvard Study relational findings (Waldinger 2023).',
        'Characteristic blind spot': 'Underweighting unchosen starting advantages, market externalities, and human dependence on belonging.'
      }
    }
  };

  const REPLICATION_AUDIT = [
    {
      claim: 'Conservatives have stronger physiological startle-blink and sweat responses to threats',
      original: 'Oxley et al. (2008), Science (N = 46)',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Preregistered direct and conceptual replications (Bakker et al., 2020, Nature Human Behaviour, N = 635; Osmundsen et al., 2022, Journal of Politics) found zero reliable physiological threat or disgust reactivity gap between conservatives and liberals {{bakker2020}}{{osmundsen2022}}.'
    },
    {
      claim: 'Liberals have a larger anterior cingulate cortex (ACC) and conservatives have a substantially larger right amygdala',
      original: 'Kanai et al. (2011), Current Biology (N = 90)',
      status: 'Removed / Rewritten',
      statusClass: 'status-removed',
      evidence: 'A 2024 preregistered MRI replication (Petropoulos Petalas et al., iScience, N = 928) completely failed to replicate the ACC finding and found an amygdala correlation 3x smaller than Kanai ("roughly a sesame seed"), too small for individual prediction {{petropoulos2024}}.'
    },
    {
      claim: 'Liberals show larger ACC conflict-monitoring EEG signals (ERN) on Go/No-Go tasks',
      original: 'Amodio et al. (2007), Nature Neuroscience (N = 43)',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Small N = 43 sample failed cross-cultural conceptual replication (N = 100) and was targeted by #EEGManyLabs for low statistical power and contextual fragility {{czech2019}}.'
    },
    {
      claim: 'Mortality salience (reminders of death) reliably shifts voters toward conservative leaders',
      original: 'Landau et al. (2004), PSPB; Terror Management Theory',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Many Labs 4 (Klein et al., 2022, Collabra: Psychology, 21 labs, N = 2,220) failed to replicate the core mortality salience worldview-defense effect even with original-author consultation {{klein2022}}.'
    },
    {
      claim: 'Conservatives merely report happier lives while liberals actually display greater happiness in speech and smiles',
      original: 'Wojcik et al. (2015), Science',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Reanalysis by Frimer, Brandt, Melton &amp; Motyl (2019, PSPB, including an original 2015 co-author) showed the linguistic effect relied on flawed word-count controls and conflated ideology with extremism; extremists on both wings use angrier language {{frimer2019}}. Momentary EMA data also refuted the self-deception thesis {{newman2019}}.'
    },
    {
      claim: 'Conservatives have tidier bedrooms with calendars; Openness correlates at r = -0.30',
      original: 'Carney, Jost, Gosling & Potter (2008), Political Psychology (N = 76 bedrooms)',
      status: 'Downgraded',
      statusClass: 'status-downgraded',
      evidence: 'Tiny convenience-sample bedroom coding was dropped for overfitting risk. Replaced Openness and Conscientiousness numbers with Sibley et al.\'s (2012) 73-study meta-analysis (N = 71,895): Openness r = -0.18, Conscientiousness r = +0.10 {{sibley2012}}.'
    },
    {
      claim: 'Men\'s upper-body strength predicts conservative and anti-egalitarian attitudes',
      original: 'Price et al. (2011), PAID',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Independent tests (including Kerry &amp; Murray, 2019) found small, inconsistent effects varying unpredictably across objective grip strength, self-ratings, and sex {{kerry2019}}.'
    },
    {
      claim: 'Schweizer\'s Makers and Takers cited as a core empirical pillar',
      original: 'Schweizer (2008), Doubleday',
      status: 'Removed',
      statusClass: 'status-removed',
      evidence: 'Partisan polemic with selective framing. Charitable giving and community findings are sourced directly to peer-reviewed sociology and Brooks / Putnam &amp; Campbell instead {{brooks2006}}.'
    }
  ];

  const CAVEATS = [
    {
      title: 'Western left-right bundling is globally unusual',
      body: 'Across 99 nations, Malka, Lelkes &amp; Soto (2019) found cultural conservatism and free-market conservatism rarely align outside Western elites; globally they often correlate negatively (Protection vs. Freedom) {{malka2019}}. "Liberal" in Europe or Singapore also carries distinct meanings.'
    },
    {
      title: 'Causality runs in both directions',
      body: 'Personality and moral foundations do not simply cause politics. Longitudinal panels and experiments show political identity also reshapes self-reported Big Five traits {{bakker2021}} and moral foundation endorsements {{hatemi2019}}.'
    },
    {
      title: 'Group effects are modest and overlap heavily',
      body: 'Even the strongest personality-ideology correlation (Openness, r = -0.18 in Sibley et al., 2012) explains under 4% of individual variance {{sibley2012}}. Two randomly chosen people from opposite parties overlap vastly more than stereotypes imply.'
    },
    {
      title: 'Lakoff is both cognitive linguist and progressive advocate',
      body: 'Moral Politics offers a powerful cognitive-metaphor framework (Parts I-V), while Part VI and the 2016 Afterword explicitly argue for progressive politics {{lakoff2016}}. Treat his metaphor analysis as an illuminating lens rather than a neutral empirical census, alongside partial empirical tests {{mcadams2008}}{{barker2006}}.'
    },
    {
      title: 'Social and economic ideology map onto traits differently',
      body: 'Gerber et al. (2010) showed Big Five traits do not push uniformly left or right: Agreeableness predicts economically liberal redistribution yet socially conservative traditionalism, and trait-attitude links vary across demographic contexts {{gerber2010}}.'
    },
    {
      title: 'Self-report exaggerates moral divides',
      body: 'Frimer et al. (2015) showed liberals and conservatives react far more similarly to concrete moral violations than abstract questionnaires suggest {{frimer2015}}, and Graham et al. (2012) found both camps dramatically overestimate their actual moral distance {{graham2012}}. Consumers also switch brands for social signaling {{hou2024}}.'
    },
    {
      title: 'Leftists and libertarians remain under-measured',
      body: 'Most academic datasets collapse leftists into "very liberal" and omit libertarians altogether. Where peer-reviewed data are thin (marked [E]), subcultural observations should be treated as hypotheses rather than representative prevalence estimates {{proulx2022}}{{iyer2012}}.'
    },
    {
      title: 'Longitudinal Harvard cohorts have historical limits',
      body: 'Vaillant\'s original Grant Study tracked white male Harvard undergraduates from 1938 to 1944 {{vaillant2012}}. Later Glueck inner-city and second-generation extensions broaden generalizability, yet historical cohort limits still apply {{waldinger2023}}.'
    }
  ];

  return {
    CITATIONS,
    OVERVIEW_ROWS,
    LAKOFF_FRAMES,
    LAKOFF_PRIORITIES,
    MFQ_AXES,
    MFQ_PROFILES,
    BIG_FIVE,
    SYMMETRY_ITEMS,
    CATEGORIES,
    COMPARE_PROFILES,
    REPLICATION_AUDIT,
    CAVEATS
  };
})();
