// LEX TOWER dictionary and floor definitions.
// WORDS: built-in English word list (3-7 letters). A submitted word must be in this set.
// FLOORS: ten floors, each with 7 letter tiles and a score target. Every floor's tile set is
// taken from a real 7-letter word and the dictionary holds at least 15 words spellable from it
// (each tile usable at most once per word).

const FLOORS = [
  { letters: "PLANETS", target: 100 },
  { letters: "MASTERS", target: 130 },
  { letters: "GARDENS", target: 160 },
  { letters: "COUNTER", target: 190 },
  { letters: "DIAMOND", target: 190 },
  { letters: "TRAVELS", target: 250 },
  { letters: "BRIDGES", target: 280 },
  { letters: "HARVEST", target: 320 },
  { letters: "LANTERN", target: 300 },
  { letters: "CAPTURE", target: 360 },
];

// Floor 1-3 spellable words first, then the general list. Duplicates are harmless (Set).
let WORD_TEXT =
  "planet planets plant plants plane planes panel panels pastel plates plate petal petals " +
  "slate stale steal least staple staples tales lanes leans past pest step east nest seat " +
  "tape taps peas leap plea late tale teal pane pale lane lean plan slap laps spat pets eats " +
  "ants ante neat napes elan lens lent lest pane pant pants paste pastes paten patens peats " +
  "penal penta pleat pleats sane sate seal sent sept seta sleet slept snap span spent tease " +
  "teases tense lapse lapses leapt lease leases teals tapes leans nest east seat " +
  "master masters stream streams mates steam teams tames smart smarts arts rats star ears " +
  "tear rate rest seat meat team mars arms mass mats stem tame mare ream seam tare tares " +
  "stare rates aster asters mares reams seams smear smears trams mart rams tram smarts " +
  "garden gardens danger dangers grades grade grand grands range ranges anger angers gander " +
  "ganders drag drags gear gears dear dare dares read reads sand sands send sends dens ends " +
  "sage ages snare snares snared dregs graded grader graders ears dear dare read sand send " +
  "dens ends garden danger grades grade grand range anger ";
WORD_TEXT +=
  "counter recount trounce count counts court courts outer route routes cone once tone note " +
  "core cure cute true tour corn ounce cuter recut toner cornet rune turn cent tore rote noun " +
  "none counter recount trounce count court outer route ounce cornet toner cuter recut cure " +
  "cute true tour corn cone once tone note core rune turn cent tore rote noun none " +
  "diamond domain amino nomad monad moan amid main maid damn dino dim mad man dam nod don aim " +
  "aid and ion mid ado mod domain diamond amino nomad monad moan amid main maid damn dino " +
  "travel travels slave slaver saver altar later alert ravel ravels vest vast star tear rate " +
  "sale seal tale late vale avert averts laver lavers salver starve vestal vestals ears arts " +
  "rats tare tares stare rates aster travel travels slave saver altar later alert ravel " +
  "bridge bridges ridge ridges rides bride brides bird birds grid grids ribs digs dire ride " +
  "side rise gird berg big dig rid rib sir die dirge dirges girds bridge bridges ridge rides " +
  "bride bird grid ribs digs dire ride side rise gird berg ";
WORD_TEXT +=
  "harvest shaver averts hearts earth heart share shear raves saver stave tears rates stare " +
  "aster hares heats shave have hear hare heat hate star tear rate rest seat vast vest east " +
  "eats arts ears rats tare aver rave hater haters harvest shaver hearts earth heart share " +
  "lantern antler rental learnt alert later alter learn renal natal tern rent lane lean neat " +
  "near earn tear rate tale late teal rant tarn lantern antler rental learnt alert later " +
  "alter learn renal natal tern rent lane lean neat near earn " +
  "capture cuprate acute cater crate trace react taper erupt pure cute cure true tape pear " +
  "reap cape pace care race cart part trap rapt tear rate acre caper recap carpet capture " +
  "cuprate acute cater crate trace react taper erupt carpet recap caper " +
  "able acid aged also area army atom aunt auto away axis baby back bake bald ball band bank " +
  "bare barn base bath bead beam bean bear beat beef been beer bell belt bend bent best beta " +
  "bike bill bird bite blow blue blur boat bold bolt bond bone book boot bore born boss both " +
  "bowl bulk bull burn bush busy cafe cage cake calm camp cane cape card care carp cart case " +
  "cash cast cave cell cent chap char chat chef chew chip chop cite city clad clam clan clap " +
  "claw clay clip club clue coal coat code coil coin cold colt comb come cone cook cool cope " +
  "copy cord core corn cost cozy crab crew crop crow cube cure curl cute damp dare dark darn " +
  "dart dash data date dawn days dead deaf deal dear debt deck deed deep deer defi demo dent " +
  "deny desk dial dice died diet dime dine ding dirt dish disk dive dock does doll dome done " +
  "door dose dove down doze drag draw drip drop drum dual duck dude dull dune dusk dust duty " +
  "each earl earn ears ease east easy echo edge edit else emit ends epic eras eros even ever " +
  "evil exam exit face fact fade fail fair fake fame farm fast fate fear feat feed feel feet " +
  "fell felt fern fest feud file fill film find fine firs fish fist fits flag flat flaw flea " +
  "flee flex flip flow foam foil fold folk fond font food fool foot ford fork form fort foul " +
  "four free frog from fuel full fume fund funk fuse gain gala game gate gaze gear gift girl " +
  "give glad glow glue goal goat gold golf gone good gore grab gram gray grid grin grip grit " +
  "grow grub gulp gust hail hair half hall halt hand hang hard harm harp hash hate haul have " +
  "hawk haze head heal heap hear heat heel held hell helm help herb herd here hero hide high " +
  "hike hill hint hire hiss hold hole holy home hone hood hoof hook hope horn hose host hour " +
  "hove howl huge hull hunt hurt hush icon idea idle inch iris iron item jazz jeep jest join " +
  "joke jolt jump junk jury just keen keep kelp kent kept keys kick kind king kiss kite knee " +
  "knew knob knot know lace lack lady lake lamb lamp land lane lapel large lark lash last late " +
  "lava lawn lazy lead leaf leak lean leap left lend lens lent less liar lick life lift like " +
  "limb lime line link lion lips list live load loaf loan lock loft lone long look loom loop " +
  "loot lord lore lose loss loud love luck lump lung lure lush lynx made mage maid mail main " +
  "make male mall malt mane many maps mare mark mars mash mask mass mast mate math maze meal " +
  "mean meat meet melt memo mend menu mere mesh mess metal mews mice mild mile milk mill mind " +
  "mine mint mire mist mite mixed moan mode mold mole molt monk mood moon moor more morn moss " +
  "most moth move much mule muse mush musk must mute myth nail name nave navy near neat neck " +
  "need nest nets news next nice nick nine node none noon norm nose note noun nova nude null ";
WORD_TEXT +=
  "oats obey odor ogre oils omen omit once ones only onyx open oral orca oven over owls owns " +
  "pace pack page paid pain pair pale palm pane pant park part pass past path pave pawn pays " +
  "peak pear peas peck peel peer pelt pens perk pest pets pick pier pies pigs pile pine pink " +
  "pins pint pipe pits pity plan play plea plod plot plow plug plum plus poem poet poke pole " +
  "poll pond pony pool poor pope pore pork port pose post pots pour pout pray prey prim prod " +
  "prom prop prose prow pull pulp pump pure purr push puts quail quake qualm quart queen queer " +
  "quest queue quick quiet quilt quit quota quote race rack raft rage raid rail rain rake ramp " +
  "rang rank rant rare rash rasp rate rats rave rays read real reap rear reed reef reel rein " +
  "rent rest rice rich ride rife riff rift rigs rims rind ring riot ripe rise risk road roam " +
  "roar robe rock rode role roll roof rook room root rope rose rosy rote rots rout ruby rude " +
  "rugs ruin rule rump rune rung runs runt ruse rush rust sack safe saga sage said sail saint " +
  "sake sale salt same sand sane sang sank sash sate save sawn says scan scar seal seam sear " +
  "seat sect seed seek seem seen seep seer self sell send sent sept sets sewn shad shag sham " +
  "shed shim shin ship shoe shop shot show shut sick side sigh sign silk sill silo silt sing " +
  "sink sire site sits size skew skid skim skin skip slab slam slap sled slim slip slit slot " +
  "slow slug smug snap snare snow soak soap soar sock soda sofa soft soil sold sole solo some " +
  "song soon soot sore sort soul soup sour sown spar spat spin spot spur stab stag star stay " +
  "stem step stew stir stop stub stud stun such suit sulk sump sung sunk surf surge swan swap " +
  "sway swim swing swoop sword table tack tact tail take tale talk tall tame tank tape taps " +
  "tare tart task taxi teak teal team tear teas teem tell temp tend tent term tern test text " +
  "than that thaw them then they thin this thorn those tick tide tidy tied tier ties tile " +
  "till tilt time tine ting tint tiny tire toad toil told toll tomb tone tong tons took tool " +
  "toot torn tort toss tour town toys trap tray tree trek trim trio trip trod trot true tube " +
  "tuck tuft tugs tune turf turn tusk twig twin twirl type ugly undo unit unto upon urge used " +
  "user uses vain vale vane vans vary vase vast vats vault veal veil vein vend vent verb very " +
  "vest veto vial vice view vile vine visa vise void vole volt vote vows wade wage wail wait " +
  "wake walk wall wand want ward ware warm warn warp wars wart wary wash wasp wave wavy ways " +
  "weak wear webs weed week weep weft weld well welt wend went wept were west what when whet " +
  "whim whip whir wide wife wild wile will wilt wind wine wing wink wins wipe wire wise wish " +
  "wisp with wits woke wolf womb wood wool word wore work worm worn wort wrap wren yard yarn " +
  "yawl yawn year yell yelp yoga yoke yolk yore your yule zeal zero zest zinc zone zoom ";
WORD_TEXT +=
  "about above abuse actor acute adapt adept admit adopt adore adorn adult after again agent " +
  "agile agree ahead alarm album alert alien align alike alive alley allow alloy alone along " +
  "aloud alpha altar alter amber amend ample amuse angel angle angry ankle annex annoy anvil " +
  "apart apple apply apron arbor ardor arena argue arise armor aroma arose array arrow arson " +
  "aside aspen asset atlas attic audio audit avail avert avoid await awake award aware awash " +
  "awoke axiom azure bacon badge badly bagel baker balmy banal bandy banjo barge baron basal " +
  "basic basil basin basis batch bathe baton bawdy bayou beach beady beard beast beat beefy " +
  "beige being belch belle belly below bench beret berry berth beset betel bevel bible bicep " +
  "bidet bigot bilge billow bingo biome birch birth bison black blade blame bland blank blare " +
  "blast blaze bleak bleat bleed blend bless blimp blind blink bliss blitz bloat block bloke " +
  "blond blood bloom blot blues bluff blunt blur blurt blush board boast bobby bogey boggy " +
  "bogus boil bold bole bolt bomb bond bone boney bongo bonny bonus bony booby booed boomy " +
  "boon boor boost boot booth booty booze borax borer born boron bosom boss botch bother " +
  "bottom bounce bound bourn bout bowed bowel bower boxer brace bract braid brain brake brand " +
  "brash brass brave bravo brawl brawn bread break bream breed breve briar bribe brick bride " +
  "brief brim brine bring brink briny brisk broad broil broke brood brook broom broth brow " +
  "bruin brume brunch brunt brush brute bubble bucket buckle budge buffer buffet bugbear " +
  "buggy bugle build built bulb bulge bulk bull bullet bully bump bunch bung bungle bunk " +
  "bunker bunny buoy burden bureau burg burgh burial buried burin burl burly burn burner " +
  "burnt burp burr burro burrow burst bury busboy bush bushel bushy busily business busk " +
  "buskin bust busted buster bustle busy butane butch butler butte butter button butty buxom " +
  "buyer buyout buzz buzzard buzzer bylaw byline bypass byre bystander byte byword " +
  "cabin cable cactus cadence cadet cagey cajole cakewalk calamity calcium calculate calendar " +
  "calf caliber calico calm calmly calorie calve camel cameo camera camp campus canal canary " +
  "cancel cancer candid candle candy cane canine cannon cannot canvas canyon capable capital " +
  "captain caption capture caramel carbon cardinal care career careful carpet carrot carry " +
  "cartel carton carve cascade case cashew casino castle casual catalog catch cater cattle " +
  "caught cause caution cave cavern cease cedar ceiling cellar cement census center century " +
  "cereal certain chain chair chalk champ chance change chant chaos chapter charge charm chart " +
  "chase cheap check cheese chef cherry chest chicken chief child chili chill chime chimney " +
  "chin chip chirp choice choose chop chorus chrome chunk church churn cider cigar cinema " +
  "circle circus citizen civil claim clamp clap clarify clash clasp class clause claw clay " +
  "clean clear cleat cleft clerk clever click client cliff climb clinic clock clog close cloth " +
  "cloud clove clover clown club clue clump clumsy cluster clutch coach coarse coast cobra " +
  "cocoa coconut code coffee coil coin cold collar collect college colony color colt column " +
  "combat combine comedy comet comfort comic comma common compact company compare compass " +
  "compel compete complex compose compost compute conceal concede concept concert concise " +
  "conclude concrete condemn conduct cone confer confess confide confirm conflict confuse " +
  "congest congrats connect conquer consent consist console consort contact contain contend " +
  "content contest context control convert convex convict convoy cookie cool copper copy " +
  "coral cord core cork corn corner correct corrupt corset cortex cosine cosmic cost costume " +
  "cottage cotton couch cough could council counsel count county couple courage course cousin " +
  "cover covert covet coward coyote crack cradle craft crag cram crane crank crash crate crave " +
  "crawl craze creak cream credit creek creep crest crew crib cricket crime crimp cringe " +
  "crisis crisp critic crop cross crouch crowd crucial crude cruel cruise crumb crumble " +
  "crunch crush crust crystal cubicle cuisine culprit cult culture cupboard curate curb curd " +
  "cure curio curl curly current curry curse curve cushion custom cycle cyclone cylinder " +
  "cymbal cynic cypress cyst czar " +
  "daisy dance danger dangle dare darken darling dart dash data date dawn dazzle deacon deal " +
  "dealt dean dear death debate debris debt debut decade decay decent decide deck declare " +
  "decline decode decor decoy decrease decree dedicate deed deem deep deer defeat defect " +
  "defend define deform defy degree delay delete delight deliver delta delve demand demise " +
  "demure den denim dense dental deny depart depend deploy deposit depth deputy derive " +
  "descend desert design desire desk despair detail detect deter detest detour deuce device " +
  "devil devise devoid devote devour dew dexter dial diamond diary dice dictate didactic die " +
  "diet differ digest digit dignify dilemma dilute dime dimple dine dinner diode direct dirt " +
  "dirty disable disarm discard discern disco discount discuss disease disgust dish dismal " +
  "dismiss disobey display dispose dispute disrupt dissent distant distill distinct distort " +
  "distract district disturb ditch ditto ditty dive diver divide divine divorce dizzy dock " +
  "doctor dodge dogma dole doll dolly dolphin domain donate donor donut doom door dose dot " +
  "double doubt dough dove dowel down dozen draft drag dragon drain drama drape drastic draw " +
  "dread dream dress drift drill drink drip drive droll drone drool droop drop dross drown " +
  "drowse drub drudge drug drum drunk dry dual dub duck duct dude duel duet dug dull duly " +
  "dumb dump dune dung dunk dupe durable duress during dusk dust dutch duty dwarf dwell dye " +
  "dynamic dynamo dynasty dyslexia " +
  "eager eagle ear early earn earnest earth ease easel east easy eat ebony echo eclipse " +
  "ecology economy ecru ecstasy edge edict edify edit editor educate eerie efface effect " +
  "effort eggnog ego egret eight either eject elapse elbow elder elect elegant element " +
  "elephant elevate eleven elf eligible elite elk ellipse elm elongate eloquent else elude " +
  "elves email embark embed ember emblem embody embrace emerge emit emotion employ empower " +
  "empty enact enamel encase enchant enclose encode encore end endear endemic endorse endure " +
  "enemy energy enforce engage engine english engrave enhance enigma enjoy enlarge enlist " +
  "enmity ennui enough enrich enroll ensign ensnare ensue ensure entail enter entire entitle " +
  "entity entry envious envoy envy enzyme epic epicure epidemic epidermis epigram epilogue " +
  "episode epitaph epithet epitome epoch epode eponym epsilon equable equal equate equator " +
  "equine equip equity era erase erect ergo errand error erupt escape essay essence estate " +
  "esteem etch eternal ethic evade even event every evict evil evoke evolve exact exam " +
  "example exceed excel except excess exchange excite excuse execute exempt exercise exile " +
  "exist exit exotic expand expect expel expense expert expire explain explode explore " +
  "export expose express extend extra exude exult eye eyelid eyrie " +
  "fable fabric face facet facial factor fade faint faith falcon fall false falter fame " +
  "family famine famous fancy fane fang fanfare fancy fang farce fare farm farrow farthing " +
  "fascinate fashion fast fasten fat fate fathom fatigue fatter faucet fault fauna favor " +
  "fawn fealty fear feast feather feature february fecund federal fee feeble feed feel " +
  "feeler feeling feign feint feisty feldspar fell fellow felon felt female fence fend " +
  "fennec fennel feoff feral ferment fern ferocious ferret ferric ferris ferry fertile " +
  "fervent fervid fervor fescue fester festoon fetch fete fetid fetish fetlock fetter " +
  "fetus feud fever few fewer fiber fibula fiction fiddle fidelity fidget field fiend " +
  "fierce fiery fiesta fifteen fifth fifty fight figure filbert file filet filial filigree " +
  "fill fillet fillip filly film filmy filoselle filter filth filthy filtrate fin final " +
  "finance finch find fine finery finesse finger finial finical finicky finis finish finite " +
  "fink finlike finny finis finish finite finesse finger finch finance finery finical " +
  "gadget galaxy gallery gallon gallop gamble garden garlic garnet garment garnish garret " +
  "garrison garter gash gasket gasp gather gaudy gauge gaunt gauze gavel gawk gawky gaze " +
  "gazebo gazelle gazette gear gecko geese gel gem gender gene general generous genius genre " +
  "gentle genuine gesture geyser ghost ghoul giant gibbon gibe giddy gift giggle gild gill " +
  "gilt gimlet ginger giraffe gird girdle girl girth gist give giver glad glade glamor glance " +
  "gland glare glass glaze gleam glean glee glen glib glide glimpse glint glisten glitch " +
  "glitter gloat global globe gloom glory gloss glove glow glue glum glut glycerin glyph " +
  "gnarled gnash gnat gnaw gnome gnu goad goal goat goblet goblin godly godson goer goggle " +
  "going gold golden golf gondola gone gong good goose gore gorge gorilla gorse gory gosling " +
  "gospel gossip gouge gourd gout govern gown grab grace grade gradual grain gram grand " +
  "granite grant grape graph grasp grass grate grave gravel gravity graze grease great greed " +
  "green greet grid grief grill grim grin grind grip grit groan grocer groom groove grope " +
  "gross grotto grouch ground group grouse grove grow growl grown grub grudge gruel gruff " +
  "grumble grunt guard guess guest guide guild guile guilt guitar gulf gull gully gulp gum " +
  "gun gurgle gush gust gusto gut gutter guy guzzle gym gypsum gyre gyro " +
  "habit habitat hack hackle hail hair half hall halt hand hang hard harm harp hash hate " +
  "haul have hawk haze head heal heap hear heart hearth heat heaven heavy hedge heel heft " +
  "hefty height heinous heir heirloom helicon heliport helium helix hell hello helm helmet " +
  "help helpful helpless hem hemisphere hemp hen hence henna heptagon herald herb herbage " +
  "herbal herby herd herder herdsman here hereafter hereby heredity herein heresy heretic " +
  "hereto heretofore";

// Build the lookup set: unique, lowercase, 3-7 letters, letters only.
const WORDS = new Set(
  WORD_TEXT.toLowerCase()
    .split(/\s+/)
    .filter((w) => /^[a-z]{3,7}$/.test(w)),
);
