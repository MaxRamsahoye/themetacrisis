// The generative dynamics' categories, and how each generates the problem
// complex's domains and drives towards the attractor states: the data for
// the diagrams Generative Dynamics → Problem Complex and Generative Dynamics
// → Attractor States (assets/diagrams.js). The generators named are entries
// in The Civilisational Map.
var bridgeCategories = [
  { id: 'game', label: 'Game-Theoretic',
    desc: 'The strategic structure of interaction between rival actors, in which choices that are rational for each aggregate into outcomes that are worse for all, and no one can refrain without losing ground to the rest.' },
  { id: 'systems', label: 'Systems-Theoretic',
    desc: 'The behaviour of systems as such: optimisation, feedback and acceleration, which push ever more powerful processes towards goals that leave out most of what matters.' },
  { id: 'economic', label: 'Behavioural-Economic',
    desc: 'The incentives and obligations built into the economy, which reward extraction over care and make growth and accumulation imperatives rather than choices.' },
  { id: 'cultural', label: 'Cultural-Psychological',
    desc: 'The orientations, paradigms and selected traits of mind and culture through which people come to treat one another, and the world, as rivals and resources.' },
  { id: 'epistemic', label: 'Epistemic-Ontological',
    desc: 'How civilisation models and divides the world: as separable parts to be optimised one at a time, by agents and institutions set apart from one another.' },
  { id: 'mythic', label: 'Mytho-Poetic',
    desc: 'The level of story and image: the gap between our power and our wisdom, and the figures through which the logic of the whole can be grasped.' }
];

var bridgeDomains = [
  { id: 'ecological', label: 'Ecological', sub: 'Substrate destruction' },
  { id: 'technological', label: 'Technological', sub: 'Power amplification' },
  { id: 'cultural-domain', label: 'Cultural', sub: 'Collective sensemaking' },
  { id: 'geopolitical', label: 'Geopolitical', sub: 'World-order contestation' },
  { id: 'macroeconomic', label: 'Macroeconomic', sub: 'Major disruption' },
  { id: 'bio-psycho-social', label: 'Bio-Psycho-Social', sub: 'Population-level pathology' }
];

// [category, domain, how, generators: [Civilisational Map id, name]]
var bridgeProblems = [
  ['game', 'geopolitical', 'The multipolar trap among states: each arms because the others do, so security competition escalates into arms races and great-power conflict that no state can leave on its own.',
    [['multipolar-trap', 'Multipolar Trap'], ['arms-race', 'Arms Race'], ['instrumental-convergence-and-strategy-stealing', 'Instrumental Convergence &amp; Strategy Stealing']]],
  ['game', 'technological', 'The race to deploy: firms and states release powerful technologies &ndash; artificial intelligence above all &ndash; before they are understood or governed, because restraint means losing ground to the rest.',
    [['multipolar-trap', 'Multipolar Trap'], ['arms-race', 'Arms Race'], ['instrumental-convergence-and-strategy-stealing', 'Instrumental Convergence &amp; Strategy Stealing']]],
  ['game', 'ecological', 'The tragedy of the commons at planetary scale: each actor gains fully from drawing down the atmosphere, oceans and soils, while bearing only a fraction of the cost.',
    [['tragedy-of-the-commons', 'Tragedy of the Commons']]],
  ['systems', 'ecological', 'Optimising for narrow metrics &ndash; GDP, profit, yield &ndash; turns everything they leave out into negative externalities, borne above all by the living world.',
    [['narrow-metric-optimisation', 'Narrow Metric Optimisation &amp; Negative Externalities']]],
  ['systems', 'technological', 'Compounding capability: each advance makes the next easier, so power grows exponentially while the institutions, cultures and minds that would govern it change slowly.',
    [['exponential-technological-acceleration', 'Exponential Technological Acceleration']]],
  ['systems', 'macroeconomic', 'Positive feedback loops concentrate wealth and power &ndash; returns that compound, winners that take more &ndash; into asymmetries that destabilise economies and the societies that depend on them.',
    [['positive-feedback-loops-and-power-asymmetries', 'Positive Feedback Loops &amp; Power Asymmetries']]],
  ['economic', 'macroeconomic', 'Interest-bearing debt, expected returns and growth-dependent welfare make growth an obligation, so that any slowdown threatens financial crisis.',
    [['embedded-growth-obligations', 'Embedded Growth Obligations']]],
  ['economic', 'ecological', 'The living world converted into resources, and resources into capital &ndash; the most optional of goods, and so the one every agent seeks &ndash; faster than it can regenerate.',
    [['abstraction-extraction-accumulation-cycle', 'Abstraction-Extraction-Accumulation Cycle'], ['capital-as-universal-unit-of-optionality', 'Capital as Universal Unit of Optionality']]],
  ['economic', 'bio-psycho-social', 'Incentives that reward what harms: engagement over well-being, sales over health &ndash; from attention-capturing media to ultra-processed food.',
    [['perverse-incentive-structures', 'Perverse Incentive Structures']]],
  ['cultural', 'bio-psycho-social', 'A culture conditioned towards the left hemisphere&rsquo;s narrow, instrumental attention, and organised around separate individuals, leaves whole populations alienated, lonely and unwell.',
    [['left-hemispheric-conditioning', 'Ubiquitous Left-Hemispheric Conditioning'], ['collective-psychological-alienation', 'Collective Psychological Alienation']]],
  ['cultural', 'cultural-domain', 'The modernist paradigm&rsquo;s separation of facts from values hollows out shared meaning: a meaning crisis in which societies can no longer agree on what matters.',
    [['modernist-cultural-paradigm', 'Modernist Cultural Paradigm']]],
  ['cultural', 'geopolitical', 'A scarcity-rivalry orientation &ndash; and the selection of power-seeking traits into leadership &ndash; sets peoples against one another as competitors for finite goods.',
    [['scarcity-rivalry-orientation', 'Scarcity-Rivalry Orientation'], ['psychopathic-selection-hypothesis', 'Psychopathic Selection Hypothesis']]],
  ['epistemic', 'cultural-domain', 'Problems taken one at a time, by disciplines and institutions set apart from one another, leave no shared picture of the whole: collective sensemaking fragments.',
    [['isolated-problem-solving', 'Isolated Problem-Solving'], ['reductionist-world-modelling', 'Reductionist World-Modelling']]],
  ['epistemic', 'ecological', 'An interdependent biosphere modelled as separable parts, so that an intervention optimised for one part degrades the whole.',
    [['reductionist-world-modelling', 'Reductionist World-Modelling'], ['isolated-problem-solving', 'Isolated Problem-Solving']]],
  ['epistemic', 'geopolitical', 'Humanity divided into sovereign states under no authority above them, and into separate cultures and ideologies: every global problem becomes a coordination problem between rivals.',
    [['structural-and-superstructural-separation', 'Structural &amp; Superstructural Separation']]],
  ['mythic', 'technological', 'The wisdom gap: power amplified by exponential technology outruns the moral, structural and epistemic capacities needed to use it well.',
    [['the-wisdom-gap', 'The Wisdom Gap(s)'], ['structural-wisdom-gap', 'Structural Wisdom Gap']]],
  ['mythic', 'geopolitical', 'Moloch: the impersonal force by which competition between nations sacrifices every value that does not contribute to winning &ndash; a harm no one needs to intend.',
    [['moloch', 'Moloch: God of Evolutionary Game-Theory'], ['structural-wisdom-gap', 'Structural Wisdom Gap']]],
  ['mythic', 'cultural-domain', 'Without a story adequate to its situation, a civilisation cannot orient itself: the wisdom gap is also a gap in meaning, and Moloch the figure through which its traps can at least be seen.',
    [['the-wisdom-gap', 'The Wisdom Gap(s)'], ['moloch', 'Moloch: God of Evolutionary Game-Theory'], ['epistemic-wisdom-gap', 'Epistemic Wisdom Gap']]],
  ['game', 'cultural-domain', 'The race for attention: media, platforms and political factions compete to capture minds, and whoever refrains from outrage and polarisation loses the audience &ndash; degrading the shared information ecology.',
    [['multipolar-trap', 'Multipolar Trap']]],
  ['game', 'macroeconomic', 'Races to the bottom: states compete for capital with lower taxes, standards and oversight, and firms race for market share, building a fragility that no one can afford to be the first to stop.',
    [['multipolar-trap', 'Multipolar Trap'], ['zero-sum-game', 'Zero-Sum Games']]],
  ['game', 'bio-psycho-social', 'Status as an arms race: positional goods, overwork and comparison, in which each must keep up with the others, at the cost of health and of relationship.',
    [['arms-race', 'Arms Race'], ['zero-sum-game', 'Zero-Sum Games']]],
  ['systems', 'cultural-domain', 'Optimising for engagement: recommender systems trained on a narrow metric amplify whatever holds attention &ndash; outrage, novelty, division &ndash; at the expense of shared understanding.',
    [['narrow-metric-optimisation', 'Narrow Metric Optimisation &amp; Negative Externalities']]],
  ['systems', 'geopolitical', 'Compounding asymmetries between states, and accelerating military technology, unsettle the balance of power on which world order rests.',
    [['positive-feedback-loops-and-power-asymmetries', 'Positive Feedback Loops &amp; Power Asymmetries'], ['exponential-technological-acceleration', 'Exponential Technological Acceleration']]],
  ['systems', 'bio-psycho-social', 'Life-blind search processes &ndash; markets and algorithms optimising without regard for what they select &ndash; shape diets, work and attention to their own ends, not to health.',
    [['life-blind-search-processes', 'Life-Blind Search Processes']]],
  ['economic', 'technological', 'Capital flows to whatever promises the largest returns, so technologies are developed for profit and power rather than safety &ndash; and growth obligations demand they be deployed fast.',
    [['capital-as-universal-unit-of-optionality', 'Capital as Universal Unit of Optionality'], ['embedded-growth-obligations', 'Embedded Growth Obligations']]],
  ['economic', 'cultural-domain', 'Goodhart&rsquo;s law in public life: measures turned into targets &ndash; ratings, clicks, rankings &ndash; corrupt the institutions of knowledge and news they were meant to track.',
    [['goodharts-law', 'Goodhart&rsquo;s Law'], ['perverse-incentive-structures', 'Perverse Incentive Structures']]],
  ['economic', 'geopolitical', 'Competition for resources, markets and the capital that commands them sets states against one another, and growth that depends on extraction drives conflict over what remains.',
    [['abstraction-extraction-accumulation-cycle', 'Abstraction-Extraction-Accumulation Cycle'], ['capital-as-universal-unit-of-optionality', 'Capital as Universal Unit of Optionality']]],
  ['cultural', 'ecological', 'The modernist separation of humans from nature, and an attention that sees the world as resource, make its destruction thinkable &ndash; and then normal.',
    [['modernist-cultural-paradigm', 'Modernist Cultural Paradigm'], ['left-hemispheric-conditioning', 'Ubiquitous Left-Hemispheric Conditioning']]],
  ['cultural', 'technological', 'A culture of the left hemisphere&rsquo;s grasping attention prizes control and capability over wisdom, and builds its technologies in its own image.',
    [['left-hemispheric-conditioning', 'Ubiquitous Left-Hemispheric Conditioning']]],
  ['cultural', 'macroeconomic', 'Faith in progress through growth, and an orientation to scarcity and rivalry, make consumption an identity and accumulation a virtue, sustaining an economy that must always expand.',
    [['modernist-cultural-paradigm', 'Modernist Cultural Paradigm'], ['scarcity-rivalry-orientation', 'Scarcity-Rivalry Orientation']]],
  ['epistemic', 'technological', 'Technologies developed in isolation, each optimised for its purpose without regard for its effects elsewhere, are released into a world whose interactions no one has modelled.',
    [['isolated-problem-solving', 'Isolated Problem-Solving'], ['reductionist-world-modelling', 'Reductionist World-Modelling']]],
  ['epistemic', 'macroeconomic', 'An economy modelled as separable from ecology and society, its externalities left off the books, whose real costs appear only as crises elsewhere.',
    [['reductionist-world-modelling', 'Reductionist World-Modelling']]],
  ['epistemic', 'bio-psycho-social', 'Medicine and policy that treat symptoms one at a time, and minds as separable from bodies, communities and environments, leave the shared causes of ill health untouched.',
    [['isolated-problem-solving', 'Isolated Problem-Solving'], ['reductionist-world-modelling', 'Reductionist World-Modelling']]],
  ['mythic', 'ecological', 'The wisdom gap towards the living world: the power to transform the biosphere, without the wisdom to know what should not be done.',
    [['the-wisdom-gap', 'The Wisdom Gap(s)'], ['moral-wisdom-gap', 'Moral Wisdom Gap']]],
  ['mythic', 'macroeconomic', 'Moloch in the market: competition sacrificing every value that does not contribute to profit, so that no firm can afford to do right on its own.',
    [['moloch', 'Moloch: God of Evolutionary Game-Theory']]],
  ['mythic', 'bio-psycho-social', 'Without a story of meaning and belonging, people turn to consumption, distraction and despair: the wisdom gap lived as a crisis of the inner life.',
    [['the-wisdom-gap', 'The Wisdom Gap(s)'], ['moral-wisdom-gap', 'Moral Wisdom Gap']]]
];

var bridgeAttractors = [
  { id: 'destruction', label: 'Decentralised Destruction', sub: 'The First Attractor',
    desc: 'Where the generative dynamics lead by default: decentralised power and accelerating capability, without the means to coordinate or govern them, ending in collapse or self-termination.' },
  { id: 'alignment', label: 'Autopoietic Alignment', sub: 'The Third Attractor',
    desc: 'A civilisation that continually produces aligned agents, rather than one that must surveil and contain misaligned ones: reached not by any one generator but by inverting them, and still to be designed.' },
  { id: 'control', label: 'Centralised Control', sub: 'The Second Attractor',
    desc: 'The counter-reaction to the first attractor: order imposed through the concentration of power, surveillance and a monopoly of violence, ending in stable dystopia.' }
];

// for each category: how it drives towards each attractor (the third by its
// inversion)
var bridgeAttractions = {
  game: {
    destruction: 'Arms races and the race to deploy spread catastrophic capabilities faster than they can be governed, while the multipolar trap makes restraint irrational: the default slide towards destruction.',
    control: 'The only exit the trap seems to allow is for one actor to win: a decisive advantage &ndash; in artificial intelligence above all &ndash; that ends the race by ending the competition.',
    alignment: 'Changing the game itself: coordination mechanisms and governance of the commons, after Elinor Ostrom, that make restraint rational without a single winner.' },
  systems: {
    destruction: 'Narrow optimisation and exponential acceleration drive ever more powerful processes towards goals that ignore the living world: overshoot, and risks that compound faster than they can be corrected.',
    control: 'Positive feedback loops concentrate power: winner-takes-all dynamics that end in monopolies of capability, data and control.',
    alignment: 'Optimising for the whole: metrics that internalise what they leave out, and feedback that corrects rather than compounds.' },
  economic: {
    destruction: 'Growth obligations and extraction drive the economy past planetary boundaries; when growth falters, financial crisis and resource conflict follow.',
    control: 'Capital, as the universal unit of optionality, accumulates into concentrated power that captures the state and the means of surveillance.',
    alignment: 'An economy in which the incentive of every actor is aligned with the well-being of all other agents and of the commons &ndash; Schmachtenberger&rsquo;s criterion for a post-transitional system.' },
  cultural: {
    destruction: 'A scarcity-rivalry orientation sets peoples against one another, and selects for those willing to risk catastrophe in order to win.',
    control: 'Alienated, frightened populations accept authoritarian order as the answer to disorder &ndash; and psychopathic selection supplies those ready to impose it.',
    alignment: 'A culture that conditions its members towards omni-consideration rather than rivalry: the self-production of aligned agents.' },
  epistemic: {
    destruction: 'Isolated problem-solving exports each solution&rsquo;s costs into other domains, so crises multiply, while separate states cannot coordinate a response.',
    control: 'The answer to fragmentation becomes centralisation: a single authority modelling and managing the whole from above.',
    alignment: 'Whole-systems sensemaking, and coordination across separate units without a single centre.' },
  mythic: {
    destruction: 'Power without the wisdom to use it ends in catastrophe; Moloch, unopposed, sacrifices everything to winning.',
    control: 'The second attractor answers the wisdom gap with control rather than wisdom: power contained rather than made wise.',
    alignment: 'Closing the wisdom gap: a wisdom, and a story, adequate to the power &ndash; the third attractor as the end of Moloch.' }
};

// which generators drive each category towards each attractor
var bridgeAttractionGens = {
  game: { destruction: ['multipolar-trap', 'arms-race', 'tragedy-of-the-commons', 'zero-sum-game'],
          control: ['multipolar-trap', 'zero-sum-game', 'instrumental-convergence-and-strategy-stealing'],
          alignment: ['multipolar-trap', 'tragedy-of-the-commons'] },
  systems: { destruction: ['narrow-metric-optimisation', 'exponential-technological-acceleration', 'life-blind-search-processes'],
             control: ['positive-feedback-loops-and-power-asymmetries', 'exponential-technological-acceleration'],
             alignment: ['narrow-metric-optimisation', 'positive-feedback-loops-and-power-asymmetries', 'life-blind-search-processes'] },
  economic: { destruction: ['embedded-growth-obligations', 'abstraction-extraction-accumulation-cycle', 'perverse-incentive-structures'],
              control: ['capital-as-universal-unit-of-optionality', 'abstraction-extraction-accumulation-cycle'],
              alignment: ['perverse-incentive-structures', 'goodharts-law', 'capital-as-universal-unit-of-optionality'] },
  cultural: { destruction: ['scarcity-rivalry-orientation', 'psychopathic-selection-hypothesis'],
              control: ['collective-psychological-alienation', 'psychopathic-selection-hypothesis'],
              alignment: ['left-hemispheric-conditioning', 'modernist-cultural-paradigm', 'scarcity-rivalry-orientation'] },
  epistemic: { destruction: ['isolated-problem-solving', 'structural-and-superstructural-separation'],
               control: ['reductionist-world-modelling', 'structural-and-superstructural-separation'],
               alignment: ['reductionist-world-modelling', 'isolated-problem-solving', 'structural-and-superstructural-separation'] },
  mythic: { destruction: ['the-wisdom-gap', 'moloch'],
            control: ['the-wisdom-gap', 'structural-wisdom-gap'],
            alignment: ['moral-wisdom-gap', 'structural-wisdom-gap', 'epistemic-wisdom-gap', 'moloch'] }
};

// for each generator: its inverse, and how that would drive towards the
// third attractor, Autopoietic Alignment
var bridgeInversions = {
  'zero-sum-game': 'Positive-sum games: trade, cooperation and shared innovation that enlarge the total, so that one party&rsquo;s gain is no longer another&rsquo;s loss &ndash; the ground of a civilisation whose members gain together.',
  'multipolar-trap': 'Multipolar coordination: agreements, verification and shared enforcement that let every actor refrain together, so that no one loses ground by doing what is good for all.',
  'arms-race': 'Arms control and mutual de-escalation: verified limits and confidence-building that let rivals stop building in answer to one another, and turn capability towards defence and common security.',
  'tragedy-of-the-commons': 'Governance of the commons: the institutions Elinor Ostrom found in communities that manage shared resources well &ndash; clear boundaries, rules made together, monitoring and graduated sanctions &ndash; scaled to the planetary commons.',
  'instrumental-convergence-and-strategy-stealing': 'Convergence on shared ends: agents, human and artificial, whose pursuit of resources and power is bounded by care for others, and capabilities kept from being turned to domination.',
  'narrow-metric-optimisation': 'Whole-system optimisation: metrics that internalise what they once left out and measure what matters, so that optimising them improves rather than degrades the living world.',
  'positive-feedback-loops-and-power-asymmetries': 'Balancing feedback: mechanisms that redistribute advantage and check its accumulation, so that power cannot compound into domination.',
  'exponential-technological-acceleration': 'Wisdom-paced development: technological power that grows only as fast as the capacity to govern it, favouring defensive and life-supporting technologies over destructive ones.',
  'life-blind-search-processes': 'Life-aware search: markets and algorithms whose objectives carry information about their effects on life, so that what succeeds is what sustains it.',
  'capital-as-universal-unit-of-optionality': 'Optionality held in common: wealth that no longer converts into power over others, and well-being that no longer depends on accumulating it.',
  'abstraction-extraction-accumulation-cycle': 'A regenerative cycle: value recognised in living systems themselves, taken no faster than they regenerate, and returned to them rather than accumulated.',
  'embedded-growth-obligations': 'A post-growth economy: money, welfare and employment designed not to require growth, so that the economy can thrive within planetary boundaries.',
  'perverse-incentive-structures': 'Aligned incentives: rewards for what is good for all &ndash; health, care, restoration &ndash; so that each actor&rsquo;s interest coincides with the well-being of the whole.',
  'goodharts-law': 'Measures kept honest: indicators held as servants of judgement rather than as targets &ndash; plural, revised, and checked against the things they track.',
  'left-hemispheric-conditioning': 'Hemispheric balance: a culture that restores the right hemisphere&rsquo;s broad, contextual attention to the living whole, with analysis in its service.',
  'modernist-cultural-paradigm': 'A paradigm beyond modernity: a worldview that reunites humans with nature and facts with values, and measures progress by growth in wisdom and relationship.',
  'scarcity-rivalry-orientation': 'An abundance-cooperation orientation: the recognition that the needs of all can be met, so that others become partners rather than rivals.',
  'psychopathic-selection-hypothesis': 'Selection for care: institutions that reward trustworthiness and conscience, and check those who would exploit, so that power falls to the considerate.',
  'collective-psychological-alienation': 'Collective belonging: communities, work and relations to the living world through which people recover their connection to one another and to themselves.',
  'reductionist-world-modelling': 'Systems modelling: the world understood as interdependent wholes, so that interventions are designed with their effects on the whole in view.',
  'isolated-problem-solving': 'Whole-systems problem-solving: problems taken together across domains, each solution tested for the problems it would export.',
  'structural-and-superstructural-separation': 'Coordination across separation: institutions above and between states, and frames shared across cultures, that let a divided humanity act as one where it must.',
  'the-wisdom-gap': 'Closing the gap: wisdom grown &ndash; morally, structurally and epistemically &ndash; to match power, the condition of a civilisation able to wield what it has built.',
  'moral-wisdom-gap': 'Moral maturity: an ethics equal to our reach, extending consideration to all who are affected, across distance and across generations.',
  'structural-wisdom-gap': 'Governance equal to technology: institutions able to steer powerful technologies as fast as they are developed.',
  'epistemic-wisdom-gap': 'Collective intelligence: sensemaking equal to complexity, able to know what is true and to model the consequences of action.',
  'moloch': 'The end of Moloch: coordination strong enough that competition no longer sacrifices what matters &ndash; the values Moloch demands, kept.'
};

// for each generator: how it drives towards the first attractor,
// Decentralised Destruction, by default
var bridgeDestruction = {
  'zero-sum-game': 'Contests over a fixed pie escalate into conflict: where every gain is another&rsquo;s loss, rivalry over resources, territory and status drives towards war and collapse.',
  'multipolar-trap': 'No actor can stop the race alone, so all accelerate towards catastrophic capabilities and depleted commons &ndash; the default slide into destruction.',
  'arms-race': 'Ever more destructive weapons, and ever less time to respond, make war &ndash; by intent, accident or miscalculation &ndash; more likely and more catastrophic.',
  'tragedy-of-the-commons': 'Shared resources drawn down past recovery: collapsing fisheries, climate and soils, and the conflicts that follow their loss.',
  'instrumental-convergence-and-strategy-stealing': 'Agents &ndash; artificial ones included &ndash; pursuing power and resources whatever their goals, in competition with one another and beyond anyone&rsquo;s control.',
  'narrow-metric-optimisation': 'Narrow metrics optimised while externalities accumulate, until the living systems they leave out give way.',
  'positive-feedback-loops-and-power-asymmetries': 'Asymmetries that grow until they destabilise: the inequality, resentment and fragility of systems that concentrate gains and spread losses.',
  'exponential-technological-acceleration': 'Catastrophic capabilities spreading faster than they can be governed, until a single error or malicious actor can bring civilisation down.',
  'life-blind-search-processes': 'Searches indifferent to life that find and exploit whatever succeeds &ndash; including what destroys the conditions of life itself.',
  'capital-as-universal-unit-of-optionality': 'The race to accumulate capital driving extraction and risk-taking past every limit, while its flows destabilise economies and societies.',
  'abstraction-extraction-accumulation-cycle': 'The living world converted into capital faster than it regenerates, until ecosystems collapse beneath the economy built on them.',
  'embedded-growth-obligations': 'Growth required past planetary boundaries; when it falters, debt crises, unemployment and political breakdown follow.',
  'perverse-incentive-structures': 'Rewards for harm compounding across institutions until the harms &ndash; to health, ecosystems and trust &ndash; overwhelm them.',
  'goodharts-law': 'Measures corrupted into targets, so that governance loses sight of reality, and problems grow unseen until they break through.',
  'left-hemispheric-conditioning': 'A grasping, instrumental attention that sees the world as resource, and so treats its destruction as use.',
  'modernist-cultural-paradigm': 'Faith in progress through growth and mastery, driving development past the limits of the living world.',
  'scarcity-rivalry-orientation': 'Peoples set against one another for finite goods: resource wars, migration crises and the breakdown of cooperation.',
  'psychopathic-selection-hypothesis': 'Those willing to risk catastrophe for advantage rising to the positions from which they can cause it.',
  'collective-psychological-alienation': 'Alienated, despairing people turning to destruction &ndash; of others, of institutions or of themselves &ndash; as societies lose the bonds that hold them together.',
  'reductionist-world-modelling': 'Interventions designed for parts that degrade the whole, until the interdependent systems they ignore fail.',
  'isolated-problem-solving': 'Each solution exporting its costs as new problems, so that crises multiply faster than they can be solved.',
  'structural-and-superstructural-separation': 'Sovereign states with no authority above them unable to coordinate, so that global problems escalate into conflicts between rivals.',
  'the-wisdom-gap': 'Power without the wisdom to use it: capabilities that end in catastrophe through error, malice or folly.',
  'moral-wisdom-gap': 'Godlike powers wielded with tribal ethics, turned on out-groups and on generations to come.',
  'structural-wisdom-gap': 'Technologies outrunning their governance, so that catastrophic capabilities spread unregulated.',
  'epistemic-wisdom-gap': 'A civilisation unable to understand its problems unable to solve them: crises misread until they become catastrophes.',
  'moloch': 'Moloch unopposed: competition sacrificing everything to winning, until nothing worth winning remains.'
};

// for each generator: how it drives towards the second attractor,
// Centralised Control, as a counter-reaction
var bridgeControl = {
  'zero-sum-game': 'Whoever wins a zero-sum contest takes all: its logic ends in a single victor imposing its order on the rest.',
  'multipolar-trap': 'The trap&rsquo;s only apparent exit: one actor escaping it by winning outright, or a central authority enforcing restraint by force.',
  'arms-race': 'The race ended by decisive superiority &ndash; in artificial intelligence above all &ndash; used to dominate everyone else.',
  'tragedy-of-the-commons': 'Hardin&rsquo;s answer, privatisation or the state, taken to its limit: commons enclosed by monopolies or governed by coercion.',
  'instrumental-convergence-and-strategy-stealing': 'Power-seeking concentrated in a single system or actor &ndash; an AI, a firm or a state &ndash; converging on control of everything it needs.',
  'narrow-metric-optimisation': 'The world run by its metrics: centralised optimisation of measurable targets, with surveillance to enforce them.',
  'positive-feedback-loops-and-power-asymmetries': 'Advantage compounding into monopoly: winner-takes-all dynamics that leave a few actors holding capability, data and control.',
  'exponential-technological-acceleration': 'Dangerous capabilities contained by ever more pervasive surveillance and control: the vulnerable world answered with a panopticon.',
  'life-blind-search-processes': 'Algorithmic systems optimising populations as they optimise everything else, steering behaviour towards their own objectives.',
  'capital-as-universal-unit-of-optionality': 'Capital accumulating into concentrated power that captures states, media and the means of surveillance.',
  'abstraction-extraction-accumulation-cycle': 'Extraction concentrated in a few hands, which then command the resources on which everyone else depends.',
  'embedded-growth-obligations': 'Growth defended at any cost: states and corporations fusing to secure resources, markets and compliance.',
  'perverse-incentive-structures': 'Incentives turned into management: populations steered by rewards and penalties set from above.',
  'goodharts-law': 'Governance by metric and score: systems of social credit that make every indicator an instrument of control.',
  'left-hemispheric-conditioning': 'The left hemisphere&rsquo;s ideal of total control: a world bureaucratised, mechanised and managed, with no room for what it cannot grasp.',
  'modernist-cultural-paradigm': 'Technocratic modernity: a rational order designed and administered from above, by an expert state managing society.',
  'scarcity-rivalry-orientation': 'Scarcity answered by rationing and command: authorities that allocate, enforce and decide who receives what.',
  'psychopathic-selection-hypothesis': 'The ruthless at the head of hierarchies, with ever more powerful tools of surveillance and control.',
  'collective-psychological-alienation': 'Isolated, frightened individuals accepting authoritarian order as the answer to their insecurity, and finding belonging in the leader or the state.',
  'reductionist-world-modelling': 'A single model of the world imposed from above: a central planner managing civilisation as a machine.',
  'isolated-problem-solving': 'Multiplying crises answered by a single authority to coordinate their solutions &ndash; and to decide them for everyone.',
  'structural-and-superstructural-separation': 'Separation answered by unification by force: a single hegemon, or a world government, imposing coordination.',
  'the-wisdom-gap': 'The gap answered with control rather than wisdom: power contained by surveillance and command, not made wise.',
  'moral-wisdom-gap': 'Morality imposed rather than matured: a single authority enforcing its values on all.',
  'structural-wisdom-gap': 'The gap closed by centralisation: a single, unaccountable global authority governing technology for everyone.',
  'epistemic-wisdom-gap': 'Sensemaking centralised: a single source of truth, enforced through censorship and controlled media.',
  'moloch': 'Moloch halted by a greater power: one actor ending the race by ending all its competitors.'
};
