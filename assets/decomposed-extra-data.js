// The generative dynamics the Complex Emergence Model does not itself
// decompose, decomposed after it: for each generator of The Civilisational
// Map, what it is at each scale of agency and in each civilisational
// structure, in the model's order (microstructure, mesostructure,
// macrostructure, infrastructure, interstructure, superstructure,
// substructure). Read with decomposed-data.js (the model's own three) by
// the diagram Generative Dynamics: Decomposed.
var gdDecomposedFromCem = {
  'multipolar-trap': 'multi-polar-trap',
  'exponential-technological-acceleration': 'exponential-acceleration',
  'isolated-problem-solving': 'narrow-boundary'
};

var gdDecomposedExtra = {
  'zero-sum-game': [
    'Individuals who see every gain as someone else’s loss treat negotiation, careers and status as contests to be won rather than value to be created together.',
    'Firms and parties compete for fixed shares – of markets, votes and attention – so that each organisation’s success is measured by its rivals’ loss.',
    'Long histories of conquest and scarcity entrenched zero-sum expectations, so that even positive-sum opportunities are approached as contests.',
    'Technologies of rivalry – weapons, surveillance, advertising – turn positive-sum capacity into zero-sum advantage, and network effects make many markets winner-takes-all.',
    'Positional competition is built into political economy: rank-based rewards, diplomacy of relative gains, and markets in which one firm’s share is another’s loss.',
    'Narratives of nations, classes and identities as rivals make fixed-pie thinking common sense, and cast cooperation as naivety.',
    'Evolved where resources were often finite and status relative, we judge gains and losses comparatively, and feel others’ gains as our loss.'
  ],
  'arms-race': [
    'Each engineer, officer or founder who joins the race reasons that someone else will build it anyway, so that their own restraint would change nothing.',
    'Militaries, laboratories and firms build capability in answer to one another’s build-up, locked into an escalation that leaves none of them more secure.',
    'Race after race has ratcheted capability upward – from the dreadnought to the warhead to the frontier model – and few have ended in agreement rather than exhaustion or war.',
    'Each new technology opens a new front: nuclear, cyber, autonomous weapons and artificial intelligence each shorten the time to respond and raise the cost of falling behind.',
    'Sovereign states with no authority above them, and budgets justified by the rival’s, institutionalise escalation; arms control is the exception, and hard won.',
    'Doctrines of deterrence and narratives of the enemy make escalation feel prudent and restraint reckless.',
    'Evolved threat-sensitivity and coalitional rivalry lead us to answer an opponent’s strength with our own, and to discount the long-run cost of the spiral.'
  ],
  'tragedy-of-the-commons': [
    'Each fisher, driver or consumer gains in full from using a little more of a shared resource, while its cost is spread across everyone.',
    'Firms and states draw down the atmosphere, oceans and soils because their competitors will if they do not – though, as Elinor Ostrom showed, collectives can also govern commons well.',
    'Enclosure and expansion carried the tragedy from village pastures to planetary sinks, as the scale of extraction outran every institution built to limit it.',
    'Industrial technology – trawlers, combustion, synthetic fertiliser – multiplies the rate of extraction far beyond any commons’ capacity to regenerate.',
    'Unpriced externalities and open-access global commons write the payoff of over-use: markets and states each fail where no one owns or governs what is shared.',
    'A culture of individual rights without matching duties to what is held in common makes over-use feel like freedom.',
    'Short-term discounting and an altruism limited to kin make distant, diffuse harms – to strangers and to future generations – weigh lightly.'
  ],
  'instrumental-convergence-and-strategy-stealing': [
    'Whatever people want, more money, power and information helps them get it, so ambitions of every kind converge on acquiring them.',
    'Organisations with very different missions – firms, agencies, movements – all seek resources, influence and their own survival as means to their ends.',
    'Across history the agents that accumulated power were those that persisted and spread, selecting for power-seeking whatever the goal.',
    'Advanced AI systems may pursue resources and self-preservation as instrumental goals, and strategy stealing means that any capability one actor builds can be copied by others.',
    'Capital and political power are convertible, all-purpose means, so markets and states reward their accumulation regardless of the ends they serve.',
    'Cultures that measure success by wealth, influence and reach legitimise the pursuit of means as ends in themselves.',
    'Evolved drives for status, resources and dominance are themselves instrumental strategies, once serving survival and reproduction.'
  ],
  'narrow-metric-optimisation': [
    'People rewarded for hitting a number – sales, clicks, test scores – learn to optimise it, and to stop seeing what it leaves out.',
    'Organisations steer by key performance indicators, and whatever is not measured, including harm to others, becomes someone else’s problem.',
    'The rise of quantification – double-entry accounting, statistics, GDP – made the measurable the real, and each era optimised harder for the metrics it inherited.',
    'Algorithms optimise exactly what they are given: engagement-maximising feeds and yield-maximising agriculture show how efficiently technology externalises the rest.',
    'Profit, shareholder value and GDP are the economy’s objective functions, and externalities lie outside them by definition.',
    'A culture that trusts numbers over judgement mistakes what can be counted for what counts.',
    'Bounded attention favours simple, salient targets: we fixate on the measurable goal in front of us.'
  ],
  'positive-feedback-loops-and-power-asymmetries': [
    'Advantage compounds for individuals – wealth, networks and reputation each make the next gain easier – and so does disadvantage.',
    'Leading firms and states use their lead to secure the next one – through data, talent and lobbying – entrenching asymmetries of power.',
    'Early advantages – in agriculture, guns, capital and compute – have compounded across history into empires and monopolies.',
    'Network effects, economies of scale and data flywheels make digital platforms winner-takes-all.',
    'Returns on capital that outpace growth, and money’s purchase on politics, turn economic power into political power and back again.',
    'Meritocratic narratives present compounding advantage as deserved, legitimising the asymmetries it produces.',
    'Dominance hierarchies, and the deference we pay to status, amplify whoever is already ahead.'
  ],
  'life-blind-search-processes': [
    'Individuals act on signals – prices, rankings, recommendations – that carry no information about the living consequences of their choices.',
    'Firms search for whatever is profitable and states for whatever is powerful, exploring the space of possibilities blind to their effects on life.',
    'Centuries of market and military selection favoured whatever won rather than whatever sustained life: an evolution without regard for the evolved.',
    'Machine-learning systems and automated trading search vast spaces at speed, optimising objectives indifferent to life.',
    'Markets are search processes for profit; without prices for living systems, they cannot see what they destroy.',
    'A worldview that treats nature as mechanism and resource sees nothing amiss in processes blind to life.',
    'Natural selection is itself a life-blind search, optimising reproduction rather than well-being, and it shaped minds that inherit its indifference.'
  ],
  'capital-as-universal-unit-of-optionality': [
    'For each person, money is the most flexible means to whatever they want, so its pursuit becomes a default goal.',
    'Organisations accumulate capital as buffer and weapon: it buys talent and influence, and the capacity to outlast competitors.',
    'The monetisation of land, labour and life converted ever more of the world into capital, and capital into the measure of value.',
    'Financial technology – ledgers, markets, algorithms – makes capital instantly mobile and endlessly recombinable.',
    'Capitalism makes accumulation the economy’s purpose; capital buys political power, which in turn protects capital.',
    'Wealth as the measure of success makes the pursuit of optionality a virtue.',
    'Hoarding and status-seeking, evolved for survival under uncertainty, are captured by money’s limitless storability.'
  ],
  'abstraction-extraction-accumulation-cycle': [
    'Consumers and workers meet the world through prices and products, abstracted from the places and lives they come from.',
    'Firms reduce forests, minerals and labour to inputs, extract them at the lowest cost and accumulate the surplus.',
    'Colonial and industrial history ran the cycle at ever greater scale, converting the living world into capital faster than it could regenerate.',
    'Technologies of extraction – mining, logging, fossil fuels, the harvesting of data – multiply what can be taken, and how fast.',
    'Markets abstract value into price, property law licenses extraction, and accumulation reinvests the proceeds in more of both.',
    'A worldview of nature as resource, and of people as human resources, makes abstraction feel like realism.',
    'An attention evolved for the immediate and the useful readily treats the world as a store of things to take.'
  ],
  'embedded-growth-obligations': [
    'Households carry mortgages, pensions and debts that assume rising incomes, tying personal security to growth.',
    'Firms must grow to service debt and satisfy investors; states, to fund welfare and keep people in work.',
    'Two centuries of growth built institutions that presuppose it, and each crisis has been answered by restoring growth rather than by designing for its absence.',
    'Energy-intensive infrastructure and planned obsolescence lock in throughput: much of the economy’s physical stock pays off only if consumption keeps rising.',
    'Interest-bearing money, expected returns and growth-dependent welfare make growth an obligation of the political economy itself.',
    'Progress understood as more – income, consumption, GDP – makes an economy that does not grow culturally unthinkable.',
    'Our wants habituate: each gain becomes the baseline from which more is sought.'
  ],
  'perverse-incentive-structures': [
    'Individuals are paid, promoted and praised for behaviour that harms: overselling, overprescribing, overfishing.',
    'Organisations profit from the problems they exist to solve, from engagement that harms users to treatments that manage rather than cure.',
    'Incentive structures persist because those who benefit from them defend them, and so they accumulate across institutions over time.',
    'Digital platforms make perverse incentives precise and scalable, optimising for attention, outrage and consumption.',
    'Externalities, short-term reporting and captured regulators mean the economy pays for harm rather than for health.',
    'A culture that celebrates winning by the rules, whatever the rules reward, normalises gaming them.',
    'We respond to immediate rewards, and incentives that pay now and harm later exploit the asymmetry.'
  ],
  'goodharts-law': [
    'Once people are rewarded for moving an indicator, they learn to move the indicator rather than the thing it tracks.',
    'Schools teach to the test, hospitals to the target, and firms to the quarterly figure.',
    'As societies govern ever more by metrics, ever more measures are corrupted into targets, and policy loses sight of its purposes.',
    'Automated systems optimise proxies relentlessly: specification gaming in AI is Goodhart’s law at machine speed.',
    'Management by targets, in states and in markets, hard-wires the law into political economy.',
    'A culture of audit and ranking trusts the number over the judgement it was meant to inform.',
    'Our minds substitute easy questions for hard ones, and take the proxy for the thing.'
  ],
  'left-hemispheric-conditioning': [
    'Individuals trained to analyse, categorise and grasp come to meet people and places as objects of use.',
    'Organisations reward procedure, control and quantification over context, relationship and tacit understanding.',
    'McGilchrist traces a long historical shift in which the left hemisphere’s mode came to dominate Western culture, culminating in modernity.',
    'A world of screens, abstractions and machines – built in the left hemisphere’s image – reinforces its narrow attention.',
    'Bureaucracies and markets work through categories, rules and prices, institutionalising decontextualised attention.',
    'The left hemisphere’s mode shapes what the culture counts as knowledge: the explicit, the measurable, the controllable.',
    'The brain’s two modes of attention are evolved; it is their balance that culture and environment tilt.'
  ],
  'modernist-cultural-paradigm': [
    'People raised in modernity see themselves as separate individuals, pursuing material progress in a world of facts without values.',
    'Modernity’s institutions – the corporation, the bureaucracy, the university – embody its separations: of disciplines, of public and private, of fact and value.',
    'From the Enlightenment through industrialisation, modernity spread across the world as the template of development.',
    'Industrial and digital technology are its material expression: progress as the mastery of nature.',
    'Liberal capitalism and the nation-state are modernity’s political economy, organised around growth and individual rights.',
    'The paradigm itself: individualism, materialism, faith in progress, and the separation of humans from nature.',
    'It harnesses evolved drives for status and comfort, freed from the constraints that traditional cultures placed on them.'
  ],
  'scarcity-rivalry-orientation': [
    'Individuals who believe there is not enough to go round treat others as competitors, and hoard what they can.',
    'Organisations and nations act on the same premise, securing resources and markets against their rivals.',
    'Histories of famine, conquest and competition taught civilisations to expect scarcity and to prepare for rivalry.',
    'Even as technology makes abundance possible, its outputs are made scarce again – through patents, enclosure and planned obsolescence.',
    'Economics as the allocation of scarce resources, and geopolitics as the struggle for them, institutionalise the orientation.',
    'Narratives of scarcity, and of a zero-sum struggle for survival, shape what seems realistic.',
    'Minds evolved under real scarcity are primed for loss aversion and competition over resources.'
  ],
  'psychopathic-selection-hypothesis': [
    'Individuals with dark triad traits are drawn to, and advantaged in, competitive hierarchies.',
    'Organisations that reward ruthlessness promote those willing to harm others in pursuit of advantage.',
    'Over time, competitive selection fills positions of power with those least constrained by conscience.',
    'Technologies of surveillance and persuasion extend the reach of those willing to manipulate.',
    'Markets and politics reward winning over ethics, giving the ruthless an edge in both.',
    'Cultures that admire dominance, and success at any cost, legitimise psychopathic leadership.',
    'Exploitative strategies persist as a stable minority in evolution wherever others cooperate.'
  ],
  'collective-psychological-alienation': [
    'Individuals feel separated from their work, their communities, the living world and themselves.',
    'Institutions organised around roles and transactions leave little room for belonging.',
    'Urbanisation, the decline of traditional communities and the rise of mass society spread alienation across modernity.',
    'Screens and platforms promise connection while substituting for it.',
    'Wage labour and commodification separate people from the products and purposes of their work.',
    'A culture of individualism and consumption offers identity through purchase rather than belonging.',
    'Evolved for life in small bands, our need for belonging goes unmet in mass society.'
  ],
  'reductionist-world-modelling': [
    'Individuals trained in reductionist thinking break problems into parts, and lose sight of the whole.',
    'Disciplines and departments each model their own part of the world, rarely its interconnections.',
    'The success of reduction in the scientific revolution made it the default mode of understanding.',
    'Models and simulations built from separable components miss emergent dynamics.',
    'Economics models markets as separable from ecology and society, and policy follows its models.',
    'A worldview of mechanisms and parts shapes what counts as an explanation.',
    'Our cognition favours simple causal chains over complex webs.'
  ],
  'structural-and-superstructural-separation': [
    'Individuals identify with a nation, culture or ideology, and see the rest of humanity as other.',
    'States, parties, faiths and firms each pursue their own interest, with no authority above them.',
    'The history of the nation-state system fixed humanity’s political division into sovereign units.',
    'Information technology fragments shared reality into separate feeds and filter bubbles.',
    'Sovereignty and competing jurisdictions structure the global political economy without coordination.',
    'Separate cultures, religions and ideologies each hold their own picture of the world, and of who belongs.',
    'Evolved in-group loyalty and out-group suspicion make humanity’s divisions feel natural.'
  ],
  'the-wisdom-gap': [
    'Individuals wield powers – of technology, finance, information – far beyond their understanding of the consequences.',
    'Organisations develop capabilities faster than the ethical and governance capacities to use them well.',
    'Power has compounded across history while wisdom has not, and the gap widens with each technological revolution.',
    'Exponential technology amplifies human power by orders of magnitude.',
    'Political economy rewards building capability, not developing the capacity to govern it.',
    'A culture of progress and mastery values cleverness over wisdom.',
    'Minds evolved for local scales now wield planetary power.'
  ],
  'moral-wisdom-gap': [
    'Individuals can now affect millions of lives and distant futures, with moral intuitions built for face-to-face life.',
    'Organisations act at scales at which no one feels responsible, diffusing moral agency.',
    'Moral circles have widened across history, but more slowly than the reach of our actions.',
    'Technology extends our power over life, minds and the future faster than ethical reflection on its use.',
    'Markets and states treat values as preferences or politics, leaving no institution for moral deliberation at scale.',
    'The separation of fact from value leaves modern cultures uncertain how to judge.',
    'Evolved moral psychology – of kin, reciprocity and in-group – fails at global and intergenerational scales.'
  ],
  'structural-wisdom-gap': [
    'Individuals with new capabilities face no rules for their use.',
    'Regulators and standards bodies lag behind the firms and laboratories they oversee.',
    'Institutions built for slower eras have lagged behind each wave of innovation.',
    'Technologies diffuse across the world in months; their governance takes years.',
    'Fragmented jurisdictions and captured regulators cannot govern technologies that cross borders.',
    'A culture that trusts innovation and distrusts regulation widens the gap.',
    'Our institutions inherit evolved limits on trust and cooperation at scale.'
  ],
  'epistemic-wisdom-gap': [
    'Individuals cannot understand the complex systems on which their lives depend.',
    'Organisations specialise, so that no one models the whole.',
    'The complexity of civilisation has outgrown its capacity for collective understanding.',
    'Information technology both expands knowledge and floods it with noise and disinformation.',
    'Incentives reward attention and persuasion rather than truth.',
    'Polarised cultures cannot agree on what is true, let alone on what to do.',
    'Cognitive biases and bounded rationality limit our grasp of complexity.'
  ],
  'moloch': [
    'No one chooses Moloch: each individual sacrifices a little of what they value in order to keep up.',
    'Firms and states trade away values – safety, fairness, beauty – for competitive advantage.',
    'Over history, competition selects against every value that does not contribute to winning.',
    'Technology accelerates the races Moloch drives, and raises the size of the sacrifice.',
    'Markets and geopolitics are Moloch’s institutions: competition without coordination.',
    'Myth names what analysis struggles to hold – an impersonal force no one intends – which a culture can worship or resist.',
    'Evolution is Moloch’s original domain: selection without regard for welfare.'
  ]
};

// a line for each generator at the head of its table, as in the Matrices of
// complexemergencemodel.systems (the model's own three in its words)
var gdLeads = {
  'zero-sum-game': 'Any gain for one party is matched by a loss for another, so rivalry displaces cooperation',
  'multipolar-trap': 'Competing actors each do what, if all do it, leaves all worse off &ndash; and none can refrain alone',
  'arms-race': 'Rivals build up capability in answer to one another, so every gain is matched and no one is more secure',
  'tragedy-of-the-commons': 'A shared resource depleted by users who each gain in full while bearing a fraction of the cost',
  'instrumental-convergence-and-strategy-stealing': 'Agents with almost any goal converge on resources, power and self-preservation as means',
  'narrow-metric-optimisation': 'A single measurable target pursued at the expense of everything it leaves out',
  'positive-feedback-loops-and-power-asymmetries': 'Advantage that compounds, concentrating wealth, influence and capability',
  'exponential-technological-acceleration': 'Technological power grows exponentially, outpacing the wisdom and governance to wield it',
  'life-blind-search-processes': 'Searches that find whatever succeeds by their own criterion, blind to its effects on life',
  'capital-as-universal-unit-of-optionality': 'Money as the most optional of goods, so that its accumulation becomes a goal for any agent',
  'abstraction-extraction-accumulation-cycle': 'Living systems abstracted into quantities, extracted, and accumulated as capital that funds more',
  'embedded-growth-obligations': 'An economy whose foundations require it to keep growing, making growth an imperative',
  'perverse-incentive-structures': 'Rewards for the opposite of what institutions are meant to achieve',
  'goodharts-law': 'A measure that ceases to be a good measure once it becomes a target',
  'left-hemispheric-conditioning': 'The left hemisphere&rsquo;s narrow, grasping attention dominating a culture&rsquo;s way of seeing',
  'modernist-cultural-paradigm': 'Individualism, materialism and faith in progress, setting humans apart from nature and facts from values',
  'scarcity-rivalry-orientation': 'The assumption that resources are scarce and must be competed for',
  'psychopathic-selection-hypothesis': 'Selection pressures that reward callous and exploitative traits in positions of power',
  'collective-psychological-alienation': 'The estrangement of people from one another, from nature and from any shared value',
  'reductionist-world-modelling': 'The world represented by breaking it into parts and studying each in isolation',
  'isolated-problem-solving': 'Problems solved in narrow, isolated ways, pushing harm elsewhere and creating new problems',
  'structural-and-superstructural-separation': 'Humanity&rsquo;s political organisation and cultural psychologies divided into separate units',
  'the-wisdom-gap': 'Power growing faster than the wisdom needed to use it well',
  'moral-wisdom-gap': 'The power to act outrunning an understanding of how we ought to act',
  'structural-wisdom-gap': 'Technologies outrunning the institutions able to govern them',
  'epistemic-wisdom-gap': 'Problems outrunning the capacity to understand them',
  'moloch': 'Competition sacrificing every value that does not contribute to winning'
};
