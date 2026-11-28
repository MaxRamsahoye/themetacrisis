// The generative dynamics' categories, from The Civilisational Map (tools/make-categories-data.py).
var ctCategories = [
 {
  "label": "Game-Theoretic",
  "items": [
   {
    "id": "zero-sum-game",
    "title": "Zero-Sum Games",
    "desc": "A <em>zero-sum game</em>, formalised by John von Neumann and Oskar Morgenstern in <em>Theory of Games and Economic Behavior</em> (1944), is one in which any gain for one party is exactly matched by a loss for another, so the total stays fixed. Many real situations are not zero-sum – trade, cooperation and innovation can enlarge the total – yet <em>zero-sum thinking</em>, the habit of treating them as if they were, drives rivalry, protectionism and arms races. Shifting from zero-sum to positive-sum games is a recurring theme in visions of a <a href=\"https://maxramsahoye.github.io/civilisationtheory/#win-win\" target=\"_blank\" rel=\"noopener\">win-win</a> civilisation."
   },
   {
    "id": "multipolar-trap",
    "title": "Multipolar Trap",
    "desc": "A <em>multipolar trap</em> is a situation in which each actor, acting rationally in competition with others, is driven towards an outcome that is worse for everyone – including itself – because no single actor can stop without losing ground to the rest. It generalises the prisoner’s dilemma and the tragedy of the commons to many actors, and appears in arms races, regulatory races to the bottom, the attention economy and the race to deploy powerful technologies before they are understood."
   },
   {
    "id": "arms-race",
    "title": "Arms Race",
    "desc": "An <em>arms race</em> is a competition in which rival parties each build up capability – weapons, above all, but also technology, market share or influence – in response to the others’ build-up, so that every gain is matched and no one ends up more secure. Lewis Fry Richardson modelled it mathematically in the 1930s as a pair of reactions in which each side’s armament grows with the other’s; the nuclear arms race of the Cold War is its defining case. As a game it is a form of the prisoner’s dilemma: restraint would leave all better off, but no party can afford to restrain unilaterally, so all are driven to escalate – a central instance of the <a href=\"https://maxramsahoye.github.io/civilisationtheory/#multipolar-trap\" target=\"_blank\" rel=\"noopener\">multipolar trap</a>, and one now applied to the race to develop artificial intelligence.",
    "parent": "multipolar-trap"
   },
   {
    "id": "tragedy-of-the-commons",
    "title": "Tragedy of the Commons",
    "desc": "The <em>tragedy of the commons</em> is the depletion of a shared resource by individuals who each benefit fully from using more of it while bearing only a fraction of the cost. It was set out by Garrett Hardin in 1968, who concluded that commons must be either privatised or regulated by the state. Elinor Ostrom’s <em>Governing the Commons</em> (1990) showed a third possibility: communities that successfully manage shared resources through their own institutions. The tragedy is a many-player form of the <a href=\"https://maxramsahoye.github.io/civilisationtheory/#prisoners-dilemma\" target=\"_blank\" rel=\"noopener\">prisoner’s dilemma</a>, and Ostrom’s answer informs the design of the <a href=\"https://maxramsahoye.github.io/civilisationtheory/#commons\" target=\"_blank\" rel=\"noopener\">commons</a>.",
    "parent": "multipolar-trap"
   },
   {
    "id": "instrumental-convergence-and-strategy-stealing",
    "title": "Instrumental Convergence & Strategy Stealing",
    "desc": "<em>Instrumental convergence</em> is the thesis, set out by Steve Omohundro and Nick Bostrom, that agents with almost any final goal will pursue the same intermediate ones – resources, power, self-preservation – because these help achieve almost anything. <em>Strategy stealing</em>, from Paul Christiano, asks whether any strategy for gaining power can be copied by others; where it cannot, whoever finds it first may gain a decisive advantage."
   }
  ]
 },
 {
  "label": "Systems-Theoretic",
  "items": [
   {
    "id": "narrow-metric-optimisation",
    "title": "Narrow Metric Optimisation & Negative Externalities",
    "desc": "<em>Narrow metric optimisation</em> is the pursuit of a single measurable target – profit, GDP, engagement – at the expense of everything the metric leaves out. What it ignores becomes a <em>negative externality</em>: a cost borne by others or by the living world, which the optimiser has no reason to count."
   },
   {
    "id": "positive-feedback-loops-and-power-asymmetries",
    "title": "Positive Feedback Loops & Power Asymmetries",
    "desc": "<em>Positive feedback loops</em> amplify whatever they act on: advantage brings further advantage, so that wealth, influence and capability concentrate. The resulting <em>power asymmetries</em> let the strongest shape the rules in their own favour, reinforcing the loop. See <a href=\"https://maxramsahoye.github.io/civilisationtheory/#feedback-loop\" target=\"_blank\" rel=\"noopener\">feedback loop</a>."
   },
   {
    "id": "exponential-technological-acceleration",
    "title": "Exponential Technological Acceleration",
    "desc": "<em>Exponential technological acceleration</em> is the compounding growth of technological capability, in which each advance makes the next easier. Because institutions, cultures and minds change at a far slower pace, the gap between what we can do and what we can govern keeps widening. See <a href=\"https://maxramsahoye.github.io/civilisationtheory/#exponential-technology\" target=\"_blank\" rel=\"noopener\">exponential technology</a>."
   },
   {
    "id": "life-blind-search-processes",
    "title": "Life-Blind Search Processes",
    "desc": "<em>Life-blind search processes</em> are processes – markets, competitive selection, optimisation by algorithm – that search for whatever succeeds by their own criterion while remaining blind to its effects on life. They produce great ingenuity, but nothing in them steers towards wellbeing unless wellbeing happens to pay. See <a href=\"https://maxramsahoye.github.io/civilisationtheory/#market-as-life-blind-watchmaker\" target=\"_blank\" rel=\"noopener\">the market as life-blind watchmaker</a>."
   }
  ]
 },
 {
  "label": "Behavioural-Economic",
  "items": [
   {
    "id": "capital-as-universal-unit-of-optionality",
    "title": "Capital as Universal Unit of Optionality",
    "desc": "<em>Capital as the universal unit of optionality</em> names the property that makes money unlike any other good: because it can be exchanged for almost anything – labour, land, materials, technology, attention, influence – holding it means holding open the widest range of future choices. Whatever an agent wants, more capital gives it more ways of getting it, so its accumulation is a convergent goal for agents with almost any values, in the way <a href=\"https://maxramsahoye.github.io/civilisationtheory/#instrumental-convergence-and-strategy-stealing\" target=\"_blank\" rel=\"noopener\">instrumental convergence</a> predicts for artificial agents. Daniel Schmachtenberger has described money in these terms."
   },
   {
    "id": "abstraction-extraction-accumulation-cycle",
    "title": "Abstraction-Extraction-Accumulation Cycle",
    "desc": "The <em>abstraction-extraction-accumulation cycle</em> describes how living systems are first abstracted – reduced to quantities such as resources, labour or data – then extracted, and the value accumulated as capital, which funds further abstraction and extraction. Each turn of the cycle converts more of the living world into a stock of abstract value."
   },
   {
    "id": "embedded-growth-obligations",
    "title": "Embedded Growth Obligations",
    "desc": "<em>Embedded growth obligations</em> are the structural features of an economy that require it to keep growing: interest-bearing debt, returns expected on investment, pension and welfare commitments, and employment dependent on expansion. Because these obligations are built into the system’s foundations, a halt in growth threatens crisis, making growth an imperative rather than a choice."
   },
   {
    "id": "perverse-incentive-structures",
    "title": "Perverse Incentive Structures",
    "desc": "<em>Perverse incentive structures</em> reward the opposite of what they are meant to achieve: health systems paid for treatment rather than health, media rewarded for outrage rather than truth, firms for short-term returns rather than lasting value. Where incentives are perverse, even good people produce bad outcomes."
   },
   {
    "id": "goodharts-law",
    "title": "Goodhart’s Law",
    "desc": "<em>Goodhart’s law</em> holds that any measure used to steer a system loses its value once it becomes a target: “when a measure becomes a target, it ceases to be a good measure”, in Marilyn Strathern’s later phrasing of the economist Charles Goodhart’s 1975 observation about monetary policy. Once people are rewarded for moving an indicator, they find ways to move the indicator rather than the thing it was meant to track."
   }
  ]
 },
 {
  "label": "Cultural-Psychological",
  "items": [
   {
    "id": "left-hemispheric-conditioning",
    "title": "Ubiquitous Left-Hemispheric Conditioning",
    "desc": "<em>Ubiquitous left-hemispheric conditioning</em> draws on Iain McGilchrist’s account, in <a href=\"https://maxramsahoye.github.io/civilisationtheory/#the-master-and-his-emissary\" target=\"_blank\" rel=\"noopener\">The Master and His Emissary</a> (2009), of the two hemispheres’ different modes of attention: the left narrow, analytic and focused on grasping and using; the right broad, contextual and attuned to the living whole. McGilchrist argues that modern Western culture has come to be dominated by the left hemisphere’s way of seeing, and that a world built in its image reinforces it in turn."
   },
   {
    "id": "modernist-cultural-paradigm",
    "title": "Modernist Cultural Paradigm",
    "desc": "The <em>modernist cultural paradigm</em> is the set of views and values that shape modern societies: individualism, materialism, faith in progress through growth and technology, and the separation of humans from nature and of facts from values. <a href=\"https://maxramsahoye.github.io/civilisationtheory/#rufus-pollock\" target=\"_blank\" rel=\"noopener\">Rufus Pollock</a> and the Second Renaissance project argue that the interconnected crises of the present are rooted in this paradigm, and that a fundamental shift in worldview is needed."
   },
   {
    "id": "scarcity-rivalry-orientation",
    "title": "Scarcity-Rivalry Orientation",
    "desc": "The <em>scarcity-rivalry orientation</em> is derived from Peter Joseph’s <a href=\"https://maxramsahoye.github.io/civilisationtheory/#root-socio-economic-orientation\" target=\"_blank\" rel=\"noopener\">root socio-economic orientation</a>: the assumption at the root of market economies that resources are scarce and must be competed for. Built into economic structures, it conditions people to treat one another as rivals, rewards hoarding and exploitation, and is reproduced even where technology could provide abundance."
   },
   {
    "id": "psychopathic-selection-hypothesis",
    "title": "Psychopathic Selection Hypothesis",
    "desc": "The <em>psychopathic selection hypothesis</em> is Greg Elliott’s proposal that, as human life is increasingly mediated by large-scale symbolic systems – markets, bureaucracies, institutions – selection pressures shift into these systems, where scale, anonymity and delayed consequences give advantage to instrumental, callous and exploitative strategies. Such strategies become built into the logic of institutions themselves and are reproduced by anyone who plays the game, whether or not they are personally psychopathic."
   },
   {
    "id": "collective-psychological-alienation",
    "title": "Collective Psychological Alienation",
    "desc": "<em>Collective psychological alienation</em> is the estrangement of people from one another, from nature and from any sense of shared value. <a href=\"https://maxramsahoye.github.io/civilisationtheory/#david-j-temple\" target=\"_blank\" rel=\"noopener\">David J. Temple</a> – the joint pseudonym of Marc Gafni, Zachary Stein and Ken Wilber – calls it a <em>global intimacy disorder</em>, and argues that it is the root of the metacrisis: a failure to experience ourselves within a field of shared intrinsic value, which leaves rivalry and win–lose metrics to fill the gap."
   }
  ]
 },
 {
  "label": "Epistemic-Ontological",
  "items": [
   {
    "id": "reductionist-world-modelling",
    "title": "Reductionist World-Modelling",
    "desc": "<em>Reductionist world-modelling</em> represents the world by breaking it into parts and studying each in isolation. It has been enormously productive, but used alone it misses the relationships, emergent properties and whole-system effects where many of today’s problems arise."
   },
   {
    "id": "isolated-problem-solving",
    "title": "Isolated Problem-Solving",
    "desc": "<em>Isolated problem-solving</em> treats each problem separately, optimising a solution for one without regard to its effects on others. Because the crises of the problem complex are interconnected, solutions designed in isolation often create new problems elsewhere – the pattern of <a href=\"https://maxramsahoye.github.io/civilisationtheory/#problem-solution-externality-history\" target=\"_blank\" rel=\"noopener\">problem-solution-externality history</a>."
   },
   {
    "id": "structural-and-superstructural-separation",
    "title": "Structural & Superstructural Separation",
    "desc": "<em>Structural and superstructural separation</em> is the division of humanity’s political organisation and its cultural psychologies into separate units. Structurally, the world is organised into sovereign states, each pursuing its own interest under no authority above it; superstructurally, it is divided into separate cultures, religions, ideologies and identities, each with its own picture of the world and of who belongs."
   }
  ]
 },
 {
  "label": "Mytho-Poetic",
  "items": [
   {
    "id": "the-wisdom-gap",
    "title": "The Wisdom Gap(s)",
    "desc": "The <em>wisdom gap</em> is the widening distance between humanity’s power – amplified by exponential technology – and the wisdom needed to use that power well. As capabilities grow faster than the ethical, institutional and cultural capacities to govern them, the consequences of error grow with them. Closing the gap, rather than halting power, is often framed as the central task of the century."
   },
   {
    "id": "moral-wisdom-gap",
    "title": "Moral Wisdom Gap",
    "desc": "The <em>moral wisdom gap</em> is the distance between humanity’s power to act and its understanding of how it ought to act – the ethical maturity needed to use great power for good.",
    "parent": "the-wisdom-gap"
   },
   {
    "id": "structural-wisdom-gap",
    "title": "Structural Wisdom Gap",
    "desc": "The <em>structural wisdom gap</em> is the distance between the power of a civilisation’s technologies and the capacity of its institutions to govern them – the gap between what can be built and what can be coordinated.",
    "parent": "the-wisdom-gap"
   },
   {
    "id": "epistemic-wisdom-gap",
    "title": "Epistemic Wisdom Gap",
    "desc": "The <em>epistemic wisdom gap</em> is the distance between the complexity of the problems a civilisation faces and its capacity to understand them – to know what is true and to model the consequences of its actions.",
    "parent": "the-wisdom-gap"
   },
   {
    "id": "moloch",
    "title": "Moloch: God of Evolutionary Game-Theory",
    "desc": "<em>Moloch</em> is a personification of the <a href=\"https://maxramsahoye.github.io/civilisationtheory/#multipolar-trap\" target=\"_blank\" rel=\"noopener\">multipolar trap</a>: the impersonal force by which competition sacrifices every value that does not contribute to winning. The name comes from Allen Ginsberg’s poem <em>Howl</em> (1956) and was given its current sense by Scott Alexander’s essay <em>Meditations on Moloch</em> (2014), which describes how arms races, market pressures and evolutionary selection each drive actors to trade away what they care about for competitive advantage. To speak of Moloch is to recognise that no one needs to intend a harmful outcome for a system to produce it."
   }
  ]
 }
];
