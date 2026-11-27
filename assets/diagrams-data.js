// The diagrams' data, drawn from themetacrisismap (tools/make-diagrams-data.py).
var hexInteractions = {
    'ai-geo': {
        c1: ['Autonomous drone swarms and algorithmic targeting destabilise deterrence.', 'Deepfakes and synthetic media deliberately trigger diplomatic incidents.', 'AI-driven cyberattacks completely cripple critical national infrastructure.'],
        c2: ['State arms races bypass and erode baseline AI safety protocols.', 'Balkanisation of hardware and data limits global cooperation.', 'Nationalism drives the aggressive hoarding of compute resources.'],
        ch1: ['AI logistics optimise incredibly equitable global resource distribution.', 'Advanced modelling vastly improves real-time nuclear treaty verification.', 'Real-time contextual translation bridges international cultural diplomacy.'],
        ch2: ['International coalitions successfully form CERN-like AI alignment labs.', 'Global treaties definitively ban lethal autonomous weapons.', 'Collabourative regulation ensures deeply aligned, safe technological development.']
    },
    'ai-macro': {
        c1: ['Rapid automation creates sudden, structural mass unemployment.', 'High-frequency trading algorithms trigger catastrophic flash crashes.', 'Capital hyper-concentrates globally among the owners of AI systems.'],
        c2: ['Fiduciary profit motives push unsafe models to market prematurely.', 'Ad-based business models heavily incentivise addictive algorithms.', 'Monopoly power effectively stifles open-source safety research.'],
        ch1: ['AI exponentially accelerates baseline scientific and economic productivity.', 'Generative models seamlessly create entirely new classes of industries.', 'Smart resource allocation drastically eliminates global supply chain waste.'],
        ch2: ['Universal Basic Income elegantly buffers the transition to post-labour economies.', 'Aggressive wealth taxes fully fund robust public AI infrastructure.', 'Aligned market incentives structurally reward safety over speed.']
    },
    'ai-eco': {
        c1: ['Training massive models exponentially increases global energy consumption.', 'Unchecked data centre cooling severely depletes local freshwater reserves.', 'AI optimises and vastly accelerates destructive fossil fuel extraction.'],
        c2: ['Severe climate shocks physically destroy vulnerable semiconductor supply chains.', 'Total resource scarcity permanently limits hardware and compute availability.', 'Rolling energy grid failures completely disrupt AI infrastructure.'],
        ch1: ['AI accurately models and discovers highly efficient green materials.', 'Precision AI agriculture drastically reduces toxic fertiliser runoff.', 'Intelligent smart grids perfectly balance global renewable energy loads.'],
        ch2: ['Hard ecological limits force the evolution of low-compute, efficient AI.', 'Environmental crises decisively refocus AI research onto climate solutions.', 'Real-time biosphere modelling becomes humanity\'s primary use-case.']
    },
    'ai-cult': {
        c1: ['Algorithmic feeds systemically maximise engagement via moral outrage.', 'Synthetic media completely obliterates consensus reality and public trust.', 'Frictionless parasocial AI relationships deeply isolate individuals.'],
        c2: ['Deeply polarised culture wars completely infect model guardrails.', 'Epistemic nihilism dramatically reduces public demand for verifiable truth.', 'Widespread anti-tech luddism sparks continuous violent backlashes.'],
        ch1: ['AI democratisation allows hyper-personalised education for every human.', 'Generative tools unleash massive new waves of human creative expression.', 'Algorithmic curation effortlessly connects vastly different philosophical tribes.'],
        ch2: ['Global wisdom traditions deeply inform base-level AI ethical alignment.', 'A profound cultural shift towards stewardship overrides extractive tech models.', 'Widespread digital literacy effectively inoculates society against manipulation.']
    },
    'ai-bio': {
        c1: ['LLMs dramatically lower the barrier for engineering synthetic pathogens.', 'Hyper-optimised algorithmic addiction severely degrades the dopamine system.', 'Pervasive AI surveillance enables flawless biometric totalitarianism.'],
        c2: ['Declining population mental health impairs our capacity to safely govern AI.', 'Endocrine disruption significantly lowers societal cognitive resilience.', 'Global pandemics indefinitely delay international safety coordination.'],
        ch1: ['AlphaFold-like systems permanently cure complex protein-based diseases.', 'AI-assisted therapy provides incredibly scalable, universal mental health support.', 'Advanced neuro-technology seamlessly restores lost physical functions.'],
        ch2: ['Insights from human neurobiology inspire efficient, aligned neural architectures.', 'A psychologically healthy population demands structurally humane technology.', 'Enhanced baseline human cognition safely manages rapid AI integration.']
    },
    'macro-geo': {
        c1: ['Punitive tariffs and severe sanctions completely fragment the global economy.', 'Direct kinetic conflicts utterly destroy crucial international supply chains.', 'State hoarding of critical minerals creates extreme market shocks.'],
        c2: ['Systemic financial crises immediately create dangerous political power vacuums.', 'Cascading sovereign debt defaults trigger international military interventions.', 'Extreme wealth inequality directly drives aggressive, populist foreign policies.'],
        ch1: ['Stable international alliances easily secure free, equitable trade routes.', 'Coordinated, massive global investments stabilise historically developing economies.', 'Comprehensive diplomatic treaties completely prevent resource monopolies.'],
        ch2: ['Deep, systemic economic interdependence fundamentally disincentivises warfare.', 'Transnational wealth creation naturally fosters highly peaceful border relations.', 'Shared economic prosperity intrinsically aligns rival global superpowers.']
    },
    'geo-eco': {
        c1: ['Massive military operations generate unaccounted, extreme carbon emissions.', 'Nations purposefully defect from climate treaties to secure short-term power.', 'Armed conflicts directly and permanently destroy critical biomes.'],
        c2: ['Dwindling freshwater and arable land directly trigger violent border conflicts.', 'Extreme climate shocks create millions of heavily displaced refugees.', 'Melting Arctic ice drastically opens highly contested, militarised trade routes.'],
        ch1: ['International treaties successfully mandate very rapid global emissions reductions.', 'Rival superpowers successfully collabourate on massive geoengineering fail-safes.', 'Coordinated global funds heavily subsidise green transitions in the Global South.'],
        ch2: ['Shared existential climate threats force unprecedented global cooperation.', 'Transnational biospheres physically require borders to become functionally porous.', 'Long-term ecological stewardship completely replaces hard-power competition.']
    },
    'geo-cult': {
        c1: ['State-sponsored memetic warfare intentionally polarises rival populations.', 'Violent nationalism and xenophobia are weaponised for political cohesion.', 'Aggressive imperialist policies systemically suppress indigenous cultural identities.'],
        c2: ['Rising ethno-nationalist movements mandate deeply expansionist foreign policies.', 'The total collapse of shared international values prevents diplomatic consensus.', 'Entrenched religious extremism fuels deeply destructive, endless proxy wars.'],
        ch1: ['Highly peaceful open-border policies foster profound cultural exchange.', 'Unprecedented diplomatic transparency effectively rebuilds global trust.', 'Unified international institutions actively protect all endangered heritage.'],
        ch2: ['Grassroots global solidarity movements successfully pressure states into disarmament.', 'Cosmopolitan values completely dissolve historical ethno-centric borders.', 'A deeply shared planetary identity fully marginalises hyper-nationalism.']
    },
    'geo-bio': {
        c1: ['Covert state programs develop and accidentally leak engineered bioweapons.', 'Endless war trauma inflicts transgenerational epigenetic damage on populations.', 'Authoritarian regimes systemically weaponise healthcare access and delivery.'],
        c2: ['Widespread lethal pandemics completely destabilise global power dynamics.', 'Sharply declining fertility rates trigger extremely aggressive immigration policies.', 'Population-level cognitive decline deeply breeds susceptibility to totalitarianism.'],
        ch1: ['International health coalitions incredibly rapidly neutralise emerging pandemics.', 'Global treaties successfully and permanently ban all gain-of-function weaponisation.', 'Massively coordinated global aid successfully eradicates localised diseases.'],
        ch2: ['A physically and mentally robust population naturally resists authoritarian manipulation.', 'Universal healthcare access deeply stabilises fragile, developing democracies.', 'Baseline neurological flourishing raises the entire level of international diplomacy.']
    },
    'macro-eco': {
        c1: ['Embedded growth obligations relentlessly exceed Earth\'s finite carrying capacity.', 'Linear extraction economies entirely strip-mine non-renewable substrates.', 'Massive negative environmental externalities are systemically ignored by markets.'],
        c2: ['Severe substrate depletion physically and permanently halts industrial growth.', 'Extreme weather events permanently destroy trillions in infrastructure assets.', 'Collapsing agricultural yields directly trigger runaway hyper-inflation.'],
        ch1: ['Massive capital reallocation heavily subsidises the rapid green energy transition.', 'Post-growth economic models structurally reward circular material economies.', 'Universal carbon-pricing precisely internalises all ecological costs.'],
        ch2: ['Hard planetary boundaries physically force the adoption of steady-state economics.', 'Renewable energy abundance eventually drops marginal power costs to exactly zero.', 'Deep ecological regeneration becomes the sole primary metric of GDP.']
    },
    'macro-cult': {
        c1: ['Unchecked hyper-commodification completely erodes all sacred and traditional values.', 'Extreme wealth inequality breeds very deep societal resentment and nihilism.', 'Consumerist paradigms reduce deep human identity to simple market demographics.'],
        c2: ['The total erosion of institutional trust triggers devastating market panics.', 'Widespread, deeply alienated anti-work movements crash economic productivity.', 'Extreme cultural polarisation completely prevents the passage of rational fiscal policy.'],
        ch1: ['Widespread material abundance securely pushes populations toward self-actualisation.', 'Universal Basic Income completely frees human time for civic and artistic pursuits.', 'Massive wealth democratisation deeply revitalises local communities.'],
        ch2: ['A profound cultural shift toward minimalism collapses harmful hyper-consumption.', 'High-trust societies dramatically lower the friction of global economic exchange.', 'Values of deep stewardship entirely replace the dogma of infinite growth.']
    },
    'macro-bio': {
        c1: ['Precarious gig economies systemically induce chronic, population-level cortisol stress.', 'Profit-driven food systems prioritise highly addictive, metabolically destructive calories.', 'High-quality healthcare is structurally withheld from the massive working class.'],
        c2: ['Epidemics of chronic illness and metabolic syndrome severely drag down economic output.', 'Sharply declining mental health directly triggers mass workforce absenteeism.', 'An exponentially aging demographic physically collapses fragile pension systems.'],
        ch1: ['Deep wealth generation directly correlates with longer lifespans and superior nutrition.', 'Massive economic surpluses heavily fund breakthrough medical and genomic research.', 'Drastically shorter work weeks fundamentally improve global mental health.'],
        ch2: ['A deeply stable, healthy population drives incredibly sustained, aligned innovation.', 'High neuroplasticity allows very rapid adaptation to new economic paradigms.', 'The total eradication of disease frees immense capital for space and science.']
    },
    'eco-cult': {
        c1: ['Extreme resource scarcity triggers a total regression to zero-sum, survivalist tribalism.', 'The physical degradation of nature induces widespread, devastating \'solastalgia\'.', 'The reality of mass extinction fundamentally traumatises the human spirit.'],
        c2: ['Anthropocentric dominance narratives legitimise the endless rape of the biosphere.', 'Deep denialism and epistemic closure completely prevent necessary climate action.', 'Hyper-short-termism completely blinds society to deep-time ecological consequences.'],
        ch1: ['Total immersion in restored biomes directly fosters profound interconnectedness.', 'Hard ecological limits brilliantly force humanity to mature into a planetary steward.', 'Nature-based aesthetics deeply inspire entirely new movements in art and philosophy.'],
        ch2: ['Deep indigenous wisdom traditions teach symbiotic coexistence with local ecosystems.', 'A highly post-materialist culture radically and completely drops its carbon footprint.', 'Global spiritual movements powerfully and explicitly sacralise the Earth\'s biosphere.']
    },
    'eco-bio': {
        c1: ['Ubiquitous microplastics and chemicals deeply disrupt the human endocrine system.', 'Rapidly rising temperatures vastly expand the range of lethal vector-borne diseases.', 'Pervasive air pollution directly causes mass cognitive decline and neurodegeneration.'],
        c2: ['Deep neurological dopamine addictions drive the compulsive consumption of physical resources.', 'Trauma-induced short-term thinking completely prevents generational ecological planning.', 'Massive overpopulation physically strains all local carrying capacities.'],
        ch1: ['Intact, thriving biodiversity fundamentally supports human immunological health.', 'Absolutely clean air and water rapidly restore baseline human metabolic function.', 'High-density, deeply green urbanism dramatically lowers physiological stress.'],
        ch2: ['Profound psychological maturation increases human capacity for delayed gratification.', 'Enhanced cognitive processing accurately grasps extremely complex systems ecology.', 'A fully healed human psyche deeply, intrinsically identifies with the biosphere.']
    },
    'cult-bio': {
        c1: ['Hyper-individualistic cultures cause a devastating global epidemic of loneliness and suicide.', 'Pervasive digital vanity metrics trigger widespread, severe dysmorphia and anxiety.', 'Relentless hustle culture guarantees chronic sleep deprivation and adrenal burnout.'],
        c2: ['Chronic limbic system hijacking calcifies culture into incredibly reactive, fear-based states.', 'Widespread neuro-inflammation lowers the societal capacity for nuance and empathy.', 'Unhealed generational trauma directly passes down through rigid, violent traditions.'],
        ch1: ['Extremely strong community fabrics provide profound, widespread psychological resilience.', 'Deeply embedded cultures of care radically improve infant development and neurogenesis.', 'The total destigmatisation of mental health allows widespread, generational healing.'],
        ch2: ['High neuroplasticity and flexibility allow cultures to incredibly rapidly adapt without fracturing.', 'Baseline physiological health naturally and vastly reduces all in-group/out-group hostility.', 'Deep neurological wellbeing naturally emanates as highly compassionate cultural norms.']
    }
};
var attractorData = {
    'world-system': {
        title: 'The World-System',
        desc: 'The current dominant paradigm of human civilisation is not a neutral starting point equidistant from three future destinies, but a transitional condition already leaning into each attractor to varying extents. All three are present, in embryo or in earnest, within the world-system as it stands today.',
        points: [
            '<strong>Decentralised Destruction, already underway:</strong> Escalating geopolitical competition, accelerating arms races and the growing reach of malevolent rogue actors are already visible symptoms of this attractor, not merely a hypothetical future risk.',
            '<strong>Centralised Control, already underway:</strong> Pervasive surveillance capitalism, algorithmic governance and the steady concentration of corporate-state power already trace the contours of this attractor within existing institutions.',
            '<strong>Autopoietic Alignment, already underway:</strong> Nascent regenerative economics, collective sense-making movements and early civilisation-design experiments already show this attractor taking root, however unevenly, alongside the other two.'
        ]
    },
    'attr-1': {
        title: 'The First Attractor: Decentralised Destruction',
        desc: 'Global catastrophe and civilisational collapse, arrived at not by design but by default: escalating system-dynamics, state-actor conflict and empowered rogue actors compound unchecked. Decentralised destruction is what results when no one is steering.',
        points: [
            '<strong>Escalating System-Dynamics:</strong> Compounding externalities accumulate as civilisation pushes against the limits of growth on every front. Sociological pressures build alongside ecological strain, each amplifying the other in a self-reinforcing spiral. Left unaddressed, these escalating system-dynamics erode the stability any course-correction would need to take hold.',
            '<strong>Escalating Competition & Conflict between State Actors:</strong> Brinkmanship between rival powers escalates as zero-sum competition intensifies across every domain. Arms races accelerate in tandem, each side’s build-up justified by the other’s. Left unchecked, this trajectory of intensifying conflict culminates in wars that no single actor can unilaterally prevent.',
            '<strong>Escalating Power of Malevolent Rogue Actors:</strong> The democratisation of exponential technologies steadily lowers the barrier between destructive intent and destructive capability. Non-state actors, once constrained by resource and expertise, are increasingly empowered to act on a civilisational scale. What results is the growing capacity to inflict catastrophic, asymmetric damage from a single point of malicious will.'
        ]
    },
    'attr-2': {
        title: 'The Second Attractor: Centralised Control',
        desc: 'Dystopian lock-in, arriving as a counter-reaction to the first attractor’s chaos: centralised control imposes global stable totalitarianism and hyper-surveillance capitalism to arrest the descent, extinguishing human agency and diversity in the process.',
        points: [
            '<strong>Global Stable Totalitarianism:</strong> A permanent, inescapable planetary regime consolidates control over every dimension of human life. Advanced surveillance renders dissent visible before it can organise, while coercion enforces compliance where persuasion fails. The result is a strict order stabilised not by consent but by the impossibility of exit.',
            '<strong>Hyper-Surveillance Capitalism:</strong> A pervasive corporate-state architecture fuses commercial and governmental power into a single apparatus of observation. It continuously extracts behavioural data, predicts human behaviour before it fully forms, and manipulates it back toward profitable and compliant ends. The result is absolute control exercised so seamlessly it is barely felt as coercion at all.',
            '<strong>Despotic Drift & Closed Society:</strong> Centralised control does not arrive only through cold technocratic optimisation; it also crystallises through despotic drift, as crisis-management institutions harden into rule by a narrowing elite. Societies close in on themselves, treating openness and dissent as existential threats to be contained. What began as an emergency reactionary lock-down becomes the permanent order, its exceptional powers never relinquished.'
        ]
    },
    'attr-3': {
        title: 'The Third Attractor: Autopoietic Alignment',
        desc: 'Autopoietic alignment: a self-organising re-orientation achieved through agency, not collapse or control. Cultural enlightenment shifts collective values, while civilisation design re-architects institutions – stewarding exponential power wisely rather than being steered by it.',
        points: [
            '<strong>Civilisation Design:</strong> The conscious, intentional architecting of socio-economic systems replaces inherited structures with deliberately designed ones. Institutions are re-optimised around long-term outcomes rather than short-term extraction, treating the whole civilisational system as something to be designed rather than merely inherited. The aim throughout is planetary thriving, sustained across generations rather than borrowed against them.',
            '<strong>Cultural Enlightenment:</strong> A fundamental shift in collective consciousness reorients the values a civilisation organises itself around. Sense-making capacities mature enough to hold complexity and uncertainty without collapsing into denial or despair. This shift is necessary to steward exponential power wisely, rather than being outpaced and overwhelmed by it.',
            '<strong>Decentralised Coordination:</strong> Autopoietic alignment need not depend on a central authority; it can also emerge through decentralised coordination, as distributed networks of agents align around shared goals while retaining autonomy. Careful mechanism design – incentives and protocols engineered so individually rational action aggregates into collectively beneficial outcomes – makes this coordination robust rather than merely hopeful. The result is a resilient, polycentric order that can adapt and self-correct without centralisation\'s single points of failure.'
        ]
    }
};
var attrInterconnections = {
    'destruction-control': {
        a1: ['Escalating multipolar catastrophes create overwhelming public demand for decisive, centralised security responses.', 'Terrorist and rogue-actor attacks are used to justify emergency powers and mass surveillance.', 'Systemic collapse from uncoordinated competition drives populations to trade freedom for order.'],
        a2: ['Authoritarian overreach provokes resistance, black markets and clandestine parallel power structures.', 'Suppressed dissent fragments into decentralised insurgency and asymmetric conflict.', 'Concentrated power invites coups, defection and fracturing once central authority weakens.']
    },
    'destruction-alignment': {
        a1: ['Zero-sum competition and scarcity crowd out the trust genuine cooperation requires.', 'Crisis-driven short-termism makes long-horizon coordination politically impossible.', 'Trauma and tribalism from ongoing catastrophe entrench defensive, closed communities.'],
        a2: ['Widely shared sense-making replaces zero-sum framing with positive-sum coordination.', 'Transparent, trusted institutions make defection and rogue action unnecessary.', 'Distributed but coordinated governance closes the gaps rogue actors would otherwise exploit.']
    },
    'control-alignment': {
        a1: ['Centralised power structures suppress the autonomy and diversity real alignment requires.', 'Surveillance and censorship prevent the open sense-making alignment depends on.', 'Entrenched elites resist redistributing power even once coordination has genuinely improved.'],
        a2: ['Legitimate, trusted coordination mechanisms make top-down control structurally unnecessary.', 'Widespread civic capability and trust replace the need for centralised enforcement.', 'Transparent accountability structures make authoritarian consolidation unattractive and unstable.']
    }
};
var attrMatrixData = {
    'mutual-reinforcement': {
        title: 'Mutual Reinforcement: Catastrophes ↔ Dystopias',
        desc: 'The unstable zone between the first two attractors, where neither power concentration nor coordination failure has been resolved. Catastrophic multipolar breakdown and centralised control feed one another in an oscillating trap rather than settling into either as a stable resting state.',
        points: [
            '<strong>Catastrophes &rarr; Dystopias:</strong> Escalating multipolar catastrophes create overwhelming public demand for decisive, centralised security responses.',
            '<strong>Dystopias &rarr; Catastrophes:</strong> Authoritarian overreach provokes resistance and clandestine parallel power structures, fragmenting back into disorder.'
        ]
    },
    'catastrophes': {
        title: 'Catastrophes',
        desc: 'The quadrant where concentrated power is avoided, yet uni-polar control is never achieved: authority stays genuinely distributed, but no actor or mechanism succeeds in coordinating it. Left unresolved, this distributed disorder decays into the catastrophic breakdown of decentralised destruction.',
        points: [
            '<strong>Distributed but Uncoordinated:</strong> No actor holds enough power to unilaterally impose order, but none can compel the cooperation needed to avoid mutual harm either.',
            '<strong>Escalating Competitive Pressure:</strong> Arms races, resource competition and empowered rogue actors compound without a coordinating mechanism to contain them.'
        ]
    },
    'dystopias': {
        title: 'Dystopias',
        desc: 'The quadrant where coordination failure is resolved, but only by allowing power to concentrate: multi-polar competition never stabilises on its own, so a single centre of authority imposes the order the system could not otherwise reach – coordination purchased at the cost of centralised, totalitarian control.',
        points: [
            '<strong>Coordination Without Consent:</strong> A single centre of power succeeds in coordinating the system, but only by suppressing the autonomy a genuinely distributed alternative would require.',
            '<strong>Stability Through Control:</strong> Order is achieved and maintained through surveillance and enforcement rather than negotiated cooperation between distributed actors.'
        ]
    },
    'alignment': {
        title: 'Civilisation Alignment',
        desc: 'The quadrant where both failure modes are resolved at once: power stays meaningfully distributed and yet the system still coordinates effectively, without concentrating authority in any single actor. This synergistic order is genuinely stable, rather than a trade-off between the other two attractors.',
        points: [
            '<strong>Distributed Yet Coordinated:</strong> Power remains meaningfully decentralised, while shared sense-making and trusted institutions still allow the system to act coherently.',
            '<strong>A Genuine Third Way:</strong> Neither a trade-off nor a temporary truce between the other two attractors, but a qualitatively different, self-reinforcing equilibrium.'
        ]
    }
};
var genConcepts = [
    {id:'exp-tech-accel', title:'Exponential Technological Acceleration', group:'origin', catType:'techno-economic', desc:'The compounding acceleration of technological capabilities and economic throughput that acts as a planetary multiplier, emerging from and feeding back into the chains of structural traps below, continuously introducing novel, high-impact failure modes.'},
    {id:'abstraction-cycle', title:'Abstraction-Extraction-Accumulation Cycle', group:'origin', catType:'techno-economic', desc:'A systemic loop where complex realities are reduced to narrow metrics (abstraction), natural and social resources are rapidly harvested without accounting for externalities (extraction), and power is hyper-concentrated (accumulation).'},
    {id:'collective-alienation', title:'Collective Psychological Alienation', group:'origin', catType:'cultural-psychological', desc:"A profound, systemic disconnection from the Self, the Other, and the World (including society, the environment, and the future). Termed by Zak Stein as a 'global intimacy disorder', this dynamic fragments our shared sensemaking and relational capacities, leaving individuals isolated and societies unable to coordinate."},
    {id:'arms-races', title:'Arms Races &amp; Tragedies of the Commons', group:'chain', desc:'A game-theoretic dynamic where competing actors escalate investment in extractive or destructive capacity, since unilateral restraint only cedes advantage to rivals. With no binding coordination mechanism, individually rational choices aggregate into collective ruin.'},
    {id:'embedded-growth', title:'Embedded Growth Obligations', group:'chain', catType:'behavioural-economic', desc:'The structural requirement, hard-coded into compound interest, shareholder returns and GDP targets, for perpetual quantitative expansion. It persists regardless of ecological limits or diminishing returns to genuine wellbeing.'},
    {id:'left-hemispheric', title:'Ubiquitous Left-Hemispheric Conditioning', group:'chain', catType:'cultural-psychological', desc:"A civilisation-wide bias toward the brain's left-hemispheric mode of attention – narrow, decontextualised, control-seeking – at the expense of the right hemisphere's holistic grasp of a living world. (After Iain McGilchrist.)"},
    {id:'multipolar-traps', title:'Multi-Polar Traps &amp; Zero-Sum Games', group:'chain', catType:'game-theoretic', desc:'Many independent actors face zero-sum payoffs with no binding mechanism to coordinate between them, so each is structurally compelled to defect even when mutual restraint would serve everyone better. Individually rational choices aggregate into an outcome no single actor can unilaterally escape.'},
    {id:'narrow-metric-chain', title:'Narrow Metric Optimisation', group:'chain', desc:"A small set of legible proxy metrics – GDP, quarterly profit, engagement – is relentlessly maximised as a stand-in for genuine wellbeing, while everything the proxy fails to capture is blindly sacrificed. As Goodhart's Law predicts, once a measure becomes the target, it ceases to be a good measure."},
    {id:'life-blind-search', title:'Life-Blind Search Processes', group:'chain', catType:'systems-theoretic', desc:'Market competition, algorithmic training and selection under artificial pressure are search processes indifferent to life itself, optimising only for whatever narrow proxy they happen to be pointed at. Whatever the proxy does not reward is treated as though it does not exist.'},
    {id:'structural-separation', title:'Structural &amp; Superstructural Separation', group:'chain', catType:'ontological-phenomenological', desc:"The global political economy organises humanity into separated collective agents – nation-states and corporations – as its basic structural units, legitimised by the cultural 'superstructure' of nationalism and tribalism. These impermeable self/other boundaries hard-code the prisoner's dilemma into civilisation, so no moral appeal can reach across them."},
    {id:'isolated-problem-solving', title:'Isolated Problem-Solving', group:'chain', catType:'ontological-phenomenological', desc:"Each institution attacks its own local problem in a silo, with no shared model of the interconnected whole it is embedded in. Specialised 'solutions' routinely externalise costs into every other domain, becoming the generative source of new, worse crises elsewhere."},
    {id:'reductionist-modelling', title:'Reductionist World-Modelling', group:'chain', catType:'ontological-phenomenological', desc:'Reality is modelled as a set of separable, context-free components to be individually optimised, rather than as an irreducibly interconnected living system. Whatever this model omits becomes structurally invisible, so its costs go unaccounted for until they cascade into crisis.'},
    {id:'instrumental-convergence', title:'Instrumental Convergence &amp; Strategy Stealing', group:'category', catType:'game-theoretic', desc:"Sufficiently capable optimising agents converge on the same instrumental subgoals – self-preservation, resource acquisition, power-seeking – regardless of their ultimate objective, since these subgoals are useful for achieving almost any goal. This collapses the practical distinction between 'good' and merely competitive agents: any actor bound by ethical constraints must strategy-steal the same power-seeking behaviours as its least-constrained rivals just to remain competitive, or else be selected out."},
    {id:'narrow-metric-cat', title:'Narrow Metric Optimisation &amp; Negative Externalities', shortTitle:'Negative Externalities', group:'category', catType:'systems-theoretic', desc:"A small set of legible proxy metrics – GDP, quarterly profit, engagement – is relentlessly maximised as a stand-in for genuine wellbeing, since once a measure becomes the target it ceases to be a good one, as Goodhart's Law predicts. Whatever the proxy fails to capture is blindly sacrificed, degrading unmeasured dimensions of the system until those hidden costs accumulate silently and surface as catastrophic, systemic failures."},
    {id:'positive-feedback', title:'Positive Feedback Loops &amp; Power Asymmetries', group:'category', catType:'systems-theoretic', desc:"Early, often small advantages compound through self-reinforcing feedback loops – exponential finance, network effects, data and compute advantages – concentrating capital and capability into the hands of an ever-smaller set of hyper-agents (states, corporations, or individuals) whose scale then lets them further tilt the system's rules in their own favour."},
    {id:'perverse-incentives', title:'Perverse Incentive Structures', group:'category', catType:'behavioural-economic', desc:'Economic and structural frameworks systematically reward extractive and harmful behaviour over regenerative action, externalising the costs of degradation onto others while good-faith actors who refuse to defect are competitively disadvantaged and driven out.'},
    {id:'capital-optionality', title:'Capital as Universal Unit of Optionality', group:'category', catType:'behavioural-economic', desc:"Money functions not merely as a medium of exchange but as a fungible, storable claim on future optionality itself, convertible into almost any other form of power, resource or possibility. This makes its accumulation instrumentally rational regardless of one's ultimate goals, generating the same convergent, insatiable pressure toward endless accumulation that instrumental convergence produces in optimising agents more broadly."},
    {id:'modernist-paradigm', title:'Modernist Cultural Paradigm', group:'category', catType:'cultural-psychological', desc:"Secular modernity's dominant paradigm of scientism, mechanism, anthropocentrism, individualism and economism, which reduces reality to separable, measurable components and legitimises an instrumental, utilitarian relationship to the world and to other people."},
    {id:'scarcity-rivalry', title:'Scarcity-Rivalry Orientation', group:'category', catType:'cultural-psychological', desc:'Perceiving the world through a lens of fundamental scarcity, this orientation frames existence as zero-sum, generating and legitimising hierarchy, competition and conflict as natural, inevitable features of life rather than as contingent, changeable arrangements.'},
    {id:'psychopathic-selection', title:'Psychopathic Selection Hypothesis', group:'category', catType:'cultural-psychological', desc:'Systems structured around zero-sum competition and extractive incentives systematically reward ruthlessness, a lack of empathy, and a willingness to externalise harm over prosocial restraint, selecting those best adapted to exploit the system into its positions of greatest power.'},
    {id:'wisdom-gaps', title:'The Wisdom Gap(s)', group:'category', catType:'mytho-poetic', desc:"The widening gap between humanity's technological and economic power and its collective wisdom to wield that power well – expressed as parallel gaps in our moral, structural and epistemic capacities, long mythologised across cultures as the perennial warning against power outrunning wisdom."},
    {id:'moloch', title:'Moloch: God of Game-Theory', group:'category', catType:'mytho-poetic', desc:"Moloch is Scott Alexander's mythic personification of the meta-pattern underlying every multipolar trap and race-to-the-bottom dynamic in this map – the emergent, god-like entity to which competing agents sacrifice their own values, one by one, because no single agent can unilaterally refuse without simply losing to a rival who won't. Named after the god demanding child sacrifice in the Old Testament (and Allen Ginsberg's poem 'Howl'), Moloch names coordination failure itself as a force powerful enough to be worshipped."}
];
var genChainLanes = [
    {ids: ['arms-races', 'multipolar-traps', 'structural-separation']},
    {ids: ['embedded-growth', 'narrow-metric-chain', 'isolated-problem-solving']},
    {ids: ['left-hemispheric', 'life-blind-search', 'reductionist-modelling']}
];
var genChainEdges = [
    ['exp-tech-accel','arms-races'], ['exp-tech-accel','embedded-growth'], ['exp-tech-accel','left-hemispheric'],
    ['abstraction-cycle','arms-races'], ['abstraction-cycle','embedded-growth'], ['abstraction-cycle','left-hemispheric'],
    ['collective-alienation','arms-races'], ['collective-alienation','embedded-growth'], ['collective-alienation','left-hemispheric'],
    ['arms-races','multipolar-traps'], ['embedded-growth','narrow-metric-chain'], ['left-hemispheric','life-blind-search'],
    ['multipolar-traps','structural-separation'], ['narrow-metric-chain','isolated-problem-solving'], ['life-blind-search','reductionist-modelling']
];
var genInterconnections = {
    'exp-tech-accel-arms-races': "Compounding technological and economic acceleration raises the stakes and speed of competitive escalation, turning what were once slow-moving rivalries into high-velocity arms races no actor can afford to unilaterally exit.",
    'exp-tech-accel-embedded-growth': "Every increment of technological capability is immediately absorbed into the compounding growth targets of compound interest and GDP, so acceleration never slackens the underlying obligation to expand, it only raises the ceiling.",
    'exp-tech-accel-left-hemispheric': "The tools accelerating fastest are those that reward narrow, decontextualised, control-seeking cognition, so each new wave of technological power further entrenches the left-hemispheric mode of attention that built it.",
    'abstraction-cycle-arms-races': "Reducing complex realities to narrow, comparable metrics lets rival actors directly benchmark and escalate against one another, turning abstraction into the scoreboard that fuels competitive arms races.",
    'abstraction-cycle-embedded-growth': "Once extraction has been made legible as a single accumulating number, further extraction becomes an obligation the system must keep meeting, hard-coding perpetual growth into its own accounting.",
    'abstraction-cycle-left-hemispheric': "Abstraction, extraction and accumulation are themselves the signature moves of left-hemispheric attention, so the cycle both requires and continuously re-trains a civilisation-wide bias toward that narrow mode of perception.",
    'collective-alienation-arms-races': "A civilisation disconnected from Self, Other and World loses the relational trust that coordination requires, leaving competitive escalation as the only mode of interaction that still feels reliable.",
    'collective-alienation-embedded-growth': "Alienated from genuine relationship and meaning, individuals and institutions substitute quantitative growth for the qualitative wellbeing they can no longer sense or measure directly.",
    'collective-alienation-left-hemispheric': "A global intimacy disorder is itself a left-hemispheric disorder: disconnection from Self, Other and World is what happens when the brain's narrow, controlling mode of attention dominates the holistic, relational one.",
    'arms-races-multipolar-traps': "Escalating investment in extractive or destructive capacity is the concrete mechanism by which many independent actors find themselves locked into a zero-sum, structurally inescapable multi-polar trap.",
    'embedded-growth-narrow-metric-chain': "The obligation to keep expanding quantitatively channels every institution toward whichever proxy metric best demonstrates that expansion, collapsing genuine wellbeing into narrow, legible targets.",
    'left-hemispheric-life-blind-search': "A civilisation-wide bias toward narrow, decontextualised attention builds search and selection processes, markets, algorithms, competitive institutions, that inherit the same blindness to life itself.",
    'multipolar-traps-structural-separation': "Because no actor can unilaterally exit a multi-polar trap without ceding advantage, the trap itself legitimises and hardens the nation-state and corporate boundaries that keep rivals structurally separated.",
    'narrow-metric-chain-isolated-problem-solving': "Once a single proxy metric becomes each institution's target, every institution optimises its own metric in isolation, with no shared model of the interconnected whole its 'solution' is embedded in.",
    'life-blind-search-reductionist-modelling': "Search processes indifferent to life itself can only optimise what they can model, so they default to treating reality as a set of separable, context-free components rather than a living system.",
    'instrumental-convergence-multipolar-traps': "Because self-preservation, resource acquisition and power-seeking are useful for almost any goal, every sufficiently capable actor converges on the same subgoals, turning what could be diverse strategies into one more zero-sum, mutually-defeating race.",
    'narrow-metric-cat-narrow-metric-chain': "The same Goodhart's Law dynamic, a proxy ceasing to be a good measure once it becomes the target, plays out at both the civilisational and institutional scale, so the category-level pathology and the chain's own narrow-metric step are the same mechanism recurring at different resolutions.",
    'positive-feedback-structural-separation': "Self-reinforcing feedback loops concentrate capital and capability into an ever-smaller set of hyper-agents, and those hyper-agents then have every incentive to entrench the separated, sovereign boundaries that let them keep the advantage to themselves.",
    'perverse-incentives-embedded-growth': "Rewarding extractive behaviour over regenerative action gives every actor a competitive reason to keep expanding output regardless of ecological limits, reinforcing growth as a structural obligation rather than a choice.",
    'modernist-paradigm-left-hemispheric': "Scientism, mechanism and instrumentalism are the cultural expression of left-hemispheric attention at civilisational scale, so modernity's dominant paradigm both grows from and continuously re-legitimises that narrow mode of perceiving the world.",
    'scarcity-rivalry-arms-races': "Framing existence as fundamentally zero-sum makes competitive escalation look like the only rational response to a rival's move, turning a scarcity mindset directly into an arms race.",
    'psychopathic-selection-structural-separation': "Systems that reward ruthlessness over empathy select leadership and institutions least willing to dissolve the boundaries that let them externalise harm, entrenching rather than healing structural separation.",
    'wisdom-gaps-reductionist-modelling': "An epistemic capacity that lags behind the complexity of what must be understood defaults to modelling reality in whatever simplified, reductionist terms it can still manage, at the cost of everything that simplification omits."
};
var genCategoryGroups = [
    {label: 'Techno-Economic', ids: ['exp-tech-accel', 'abstraction-cycle']},
    {label: 'Game-Theoretic', ids: ['multipolar-traps', 'instrumental-convergence']},
    {label: 'Systems-Theoretic', ids: ['narrow-metric-cat', 'positive-feedback', 'life-blind-search']},
    {label: 'Behavioural-Economic', ids: ['embedded-growth', 'perverse-incentives', 'capital-optionality']},
    {label: 'Cultural-Psychological', ids: ['left-hemispheric', 'modernist-paradigm', 'scarcity-rivalry', 'psychopathic-selection', 'collective-alienation']},
    {label: 'Ontological-Phenomenological', ids: ['structural-separation', 'isolated-problem-solving', 'reductionist-modelling']},
    {label: 'Mytho-Poetic', ids: ['wisdom-gaps', 'moloch']}
];
var genConditionsDiagrams = {
    "existential-risk": [
        {label:"Self-Termination", boxes:[
            {title:"Existential Risk", desc:"Amplified by exponential technology, the zero-sum competitive structure below generates capabilities and incentives capable of imposing permanent, civilisation-scale damage."},
            {title:"Exterminism", desc:"In the limit, this trajectory culminates in the deliberate or incidental self-termination of civilisation, as competitive dynamics scaled by technological power overwhelm every mechanism for restraint."}
        ]},
        {label:"Emergent Escalation", boxes:[
            {title:"Exponential Technology", desc:"Within the zero-sum structure below, compounding technological and economic development acts as a force multiplier, continuously raising the stakes and destructive potential of the underlying competitive dynamics."}
        ]},
        {label:"Game-Theoretic Structure", boxes:[
            {title:"Zero-Sum Games", desc:"The adaptive pressures below crystallise into a formal game-theoretic structure in which no actor can unilaterally cooperate without being exploited by rivals who defect, mathematically foreclosing collectively optimal outcomes."}
        ]},
        {label:"Civilisational Evolutionary Process", boxes:[
            {title:"Military-Economic Adaptationism", desc:"Civilisations under sustained competitive pressure selectively favour institutions, technologies and strategies optimised for military and economic dominance, regardless of their broader costs to wellbeing or sustainability."},
            {title:"Cultural-Psychological Adaptationism", desc:"The same selection pressure operates on minds and cultures, favouring dispositions – tribalism, status-seeking, short-termism – that succeed at competition even when they degrade long-run collective welfare."}
        ]},
        {label:"Political-Economic Dynamics", boxes:[
            {title:"Hierarchy & Inequality (Power Asymmetries)", desc:"Material scarcity and cultural divergence crystallise into stratified structures where some actors accumulate disproportionate control over resources and decision-making, entrenching asymmetries that self-reinforce over time."},
            {title:"Competition & Conflict (Arms Races)", desc:"Power asymmetries incentivise rival actors to compete for relative advantage rather than absolute gain, locking parties into escalating investment in coercive or competitive capacity purely to avoid falling behind."}
        ]},
        {label:"Generative Conditions", boxes:[
            {title:"Material Scarcity", desc:"Finite resources relative to population and desire create zero-sum pressure at civilisation's most basic material level, since gains for one party structurally require losses for another under a fixed or shrinking overall pool."},
            {title:"Cultural Divergence", desc:"Populations separated by geography and history developed incompatible values, identities and worldviews, denying civilisation a shared frame within which competing claims over scarce resources could be resolved cooperatively."}
        ]}
    ],
    "existential-flourishing": [
        {label:"Self-Sustainability", boxes:[
            {title:"Existential Security & Flourishing", desc:"This trajectory culminates in a stable, self-reinforcing equilibrium in which civilisational security and flourishing perpetuate themselves indefinitely."}
        ]},
        {label:"Emergent Intentionality", boxes:[
            {title:"Appropriate-Axiological-Aligned Technology", desc:"Within the positive-sum structure below, technological development is deliberately steered by and aligned with genuine human and civilisational values, rather than compounding in a values-neutral or adversarial direction."}
        ]},
        {label:"Game-Theoretic Structure", boxes:[
            {title:"Positive-Sum Games", desc:"The conditions below crystallise into a game-theoretic structure in which actors can cooperate to mutual benefit without fear of exploitation, replacing the zero-sum logic of competitive rivalry."}
        ]},
        {label:"Civilisational Evolutionary Process", boxes:[
            {title:"Demilitarisation", desc:"Reduced incentives for relative advantage allow civilisation to systematically divest from coercive and competitive capacity, freeing resources and attention for cooperative ends."},
            {title:"Collective Actualisation", desc:"Freed from competitive pressure, institutions and cultures can select for genuinely beneficial outcomes, jointly cultivating the wellbeing and potential of the whole rather than surviving rivals."}
        ]},
        {label:"Political-Economic Dynamics", boxes:[
            {title:"Egalitarianism", desc:"Post-scarcity and cultural convergence together support the dissolution of entrenched hierarchies, distributing power and resources broadly enough that no single actor can capture disproportionate control."},
            {title:"Integralism", desc:"With power broadly distributed, previously separate actors and institutions integrate into more cohesive, mutually accountable wholes rather than remaining locked in adversarial competition."}
        ]},
        {label:"Generative Conditions", boxes:[
            {title:"Post-Scarcity", desc:"Advanced production and resource abundance remove the zero-sum material constraint underlying competitive conflict, making cooperative, positive-sum outcomes structurally available for the first time."},
            {title:"Cultural Convergence", desc:"Shared exposure, communication and mutual understanding across previously divergent populations produce overlapping values and a common frame within which cooperation over shared resources becomes tractable."}
        ]}
    ]
};
var genVerticals = {
 "mpt": [
  {
   "label": "Fourth-Order",
   "boxes": [
    {
     "title": "Exponential Techno-Economic Development",
     "desc": "The continuous, compounding acceleration of global economic throughput and technological power amplification acts as a planetary multiplier, drastically raising the stakes and speed of all underlying structural traps. It transforms historically localised failure modes into immediate, inescapable global catastrophic risks."
    }
   ]
  },
  {
   "label": "Third-Order",
   "boxes": [
    {
     "title": "The AI Arms Race",
     "desc": "Competing actors race to develop AGI to avoid losing global strategic dominance, structurally sidelining safety protocols and ethical guardrails in favour of rapid deployment. This accelerates existential risk trajectories as unaligned models saturate critical infrastructure."
    },
    {
     "title": "The Environmental Tragedy of the Commons",
     "desc": "Individual actors rationally maximise extraction and fossil-fuel combustion for short-term profit, while the cumulative ecological externalities are distributed globally, destabilising the Earth's biosphere. No single actor can unilaterally halt extraction without suffering immediate economic suicide."
    }
   ]
  },
  {
   "label": "Second-Order",
   "boxes": [
    {
     "title": "The Multi-polar Trap",
     "desc": "A game-theoretic dynamic where individual rational incentives directly conflict with collective wellbeing locks actors into a race to the bottom, compelling them to defect even when cooperation is globally optimal. This structural inevitability makes solving global-scale coordination problems mathematically hostile."
    }
   ]
  },
  {
   "label": "First-Order",
   "boxes": [
    {
     "title": "Super-Structural Separation",
     "desc": "The global political economy organises humanity into deeply separated collective agents—nation-states and corporations—as its fundamental structural units, legitimised by the cultural software of nationalism and tribalism that hijacks evolutionary dispositions like in/out-group bias. These impermeable self/other boundaries act as the structural and phenomenological \"walls\" that artificially divide agents, hard-coding the prisoner's dilemma into civilisation."
    }
   ]
  }
 ],
 "nmo": [
  {
   "label": "Cross-Cutting Dynamic & Effect",
   "boxes": [
    {
     "title": "Perverse Incentive Structures",
     "desc": "Economic and structural frameworks systematically reward extractive and harmful behaviours over regenerative action, entirely externalising the costs of ecological and social degradation so they fail to impact the optimising agent. Good actors are competitively disadvantaged and quickly driven out of the ecosystem by ruthless systemic forces."
    },
    {
     "title": "Negative Externalities",
     "desc": "The inevitable result of maximising a narrow proxy metric is the creation of unforeseen harm in the broader system, since the proxy cannot capture the full complexity of reality and optimised systems systematically degrade unmeasured dimensions. These consequences accumulate silently outside the system's awareness until they trigger catastrophic, systemic failures."
    }
   ]
  },
  {
   "label": "Instantiations",
   "boxes": [
    {
     "title": "National Growth (GDP)",
     "desc": "States ruthlessly optimise for Gross Domestic Product to maintain geopolitical power, aggressively incentivising environmental extraction and resource consumption. Steady-state or degrowth economics are rejected as total strategic suicide."
    },
    {
     "title": "Corporate Profit (MCAP)",
     "desc": "Fiduciary duty mandates the continuous maximisation of shareholder value, making monopolistic behaviour and aggressive market capture structurally necessary. Complex social value is collapsed into single-dimensional financial returns."
    },
    {
     "title": "Algorithmic Attention (TOS)",
     "desc": "Tech platforms optimise exclusively for Time-On-Site to maximise ad revenue, with content algorithms hijacking evolutionary psychology using outrage and tribalism. This inevitably degrades public sensemaking and drastically polarises populations."
    },
    {
     "title": "Technological Efficiency",
     "desc": "Tech platforms and engineering maximise for pure computational or energy efficiency, but rebound effects (Jevons paradox) completely offset efficiency gains with proportionally higher consumption. Broader systemic resilience and critical redundancy are sacrificed to maximise pure throughput."
    },
    {
     "title": "Non-profits & Charity Initiatives",
     "desc": "Organisations optimise for donor-pleasing KPIs like outcome achievement rates and raw beneficiary reach, so focus inevitably narrows to measurable, short-term interventions over complex, systemic paradigm change. Deep root causes of suffering are structurally ignored to maintain steady, attractive metric reporting."
    },
    {
     "title": "Educational Results (GPA)",
     "desc": "Educational systems optimise for standardised testing and measurable proxies, discarding holistic human development, civic wisdom, and ethical reasoning. Society produces highly competent technicians lacking broader systemic context."
    }
   ]
  },
  {
   "label": "Second-Order",
   "boxes": [
    {
     "title": "Narrow Metric Optimisation",
     "desc": "The systemic imperative to infinitely maximise singular proxies over holistic reality blindly sacrifices unmeasured parameters that are often essential for systemic health. This creates \"Goodhart's Law\" scenarios where the proxy completely destroys the original goal."
    }
   ]
  },
  {
   "label": "First-Order",
   "boxes": [
    {
     "title": "Isolated Problem-Solving",
     "desc": "Institutions attack singular problems without grasping the deeply interconnected whole, so specialised \"solutions\" routinely become the generative source of new, worse meta-crises. Ontological separation fully prevents the coordination required for systemic paradigm shifts."
    }
   ]
  }
 ]
};
