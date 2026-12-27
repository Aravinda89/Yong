/* The course. In the text, {汉字|pinyin} becomes a Chinese term with its reading,
   and <figure data-fig="name" data-arg="..."> is filled in by figures.js. */
'use strict';

const c = (ch, py, en, font) => ({ ch, py, en, font });

const STAGES = [
  { t: 'Foundations', h: '入门', p: 'rùmén', when: 'Weeks 1 to 4', months: 1, d: 'Set up a table, hold the brush, and learn what the tip does under your hand.', ch: '筆' },
  { t: 'Strokes', h: '笔画', p: 'bǐhuà', when: 'Months 2 and 3', months: 2, d: 'Eight strokes make every character. Each has a beginning, a middle and an end.', ch: '永' },
  { t: 'Structure and regular script', h: '楷书', p: 'kǎishū', when: 'Months 4 to 9', months: 6, d: 'Build characters that stand up, then copy one Tang master until you can do it unseen.', ch: '楷' },
  { t: 'Four more scripts', h: '四体', p: 'sìtǐ', when: 'Months 10 to 21', months: 12, d: 'Clerical, seal, running and cursive. Each one repairs something in the others.', ch: '草' },
  { t: 'Composition and your own hand', h: '创作', p: 'chuàngzuò', when: 'Month 22 onward', months: 3, d: 'Plan a whole sheet, sign it, seal it, and stop sounding like your model.', ch: '章' }
];

const LESSONS = [
/* ================= 1 Foundations ================= */
{ id: 'start', st: 0, t: 'What you are learning', h: '书法', p: 'shūfǎ', goal: 'Know the five scripts, the three skills, and why this course starts where it does.',
b: `<p>{书法|shūfǎ} means the method of writing: Chinese characters written with a soft brush in one pass, with no going back to correct a line. You are judged on three things, and you learn them in this order.</p>
<dl><dt>{笔法|bǐfǎ}, brush method</dt><dd>How the tip enters, travels and leaves. This is the quality of a single line.</dd>
<dt>{结构|jiégòu}, structure</dt><dd>How strokes share the space inside one character.</dd>
<dt>{章法|zhāngfǎ}, composition</dt><dd>How characters, empty paper, signature and seal work together on a whole sheet.</dd></dl>
<h3>One writing system, five scripts</h3><figure data-fig="scripts"></figure>
<p>We start with regular script, {楷书|kǎishū}. It uses every type of stroke, you write it slowly, and mistakes are easy to see. Some teachers begin with seal or clerical script instead, because their lines are simpler. That route is just as respectable. Starting with running or cursive script is the one choice that usually fails: you copy the speed and miss the control.</p>
<h3>If you do not read Chinese</h3><p>You can still do this. Learn the meaning, the reading and the stroke order of each character as you write it. Finished works normally use traditional characters, such as 書 where a modern mainland book prints 书, so this course writes traditional forms on the board. Terms in the text are in simplified characters, because that is what you will need for searching and shopping.</p>
<h3>How to use the practice board</h3><p>Moving slowly makes a thick line and moving fast makes a thin one. Stop before you lift for a closed end, or flick away for a point. With a stylus, pressure does the work. The board trains your eye, stroke order and placement. Only a real brush trains your hand, so do each lesson twice: here first, then on paper.</p>`,
hw: ['Write 永 on the board five times in Trace mode.', 'Press Watch and say out loud where each stroke starts.', 'Order the tools in the next lesson, so that they arrive this week.'],
pass: 'You can name the five scripts and write 永 in the correct order without looking.',
items: [c('永', 'yǒng', 'eternal'), c('書', 'shū', 'to write, book'), c('法', 'fǎ', 'method')] },

{ id: 'tools', st: 0, t: 'Tools, and how to look after them', h: '文房四宝', p: 'wénfáng sìbǎo', goal: 'Buy the right few things and avoid the ones that hold beginners back.',
b: `<p>The “four treasures of the study” are brush, ink, paper and inkstone. A good starter set costs about 30 to 60 US dollars. Spend most of it on the brush.</p>
<figure data-fig="brush"></figure>
<div class="scroll"><table class="stack"><thead><tr><th>Item</th><th>Buy</th><th>Avoid</th></tr></thead><tbody>
<tr><td><b>Brush</b> 毛笔</td><td>One medium mixed-hair brush, {兼毫|jiānháo}, with a head about 1 cm wide and 4 to 5 cm long. Shops often call it “medium white cloud” (中白云).</td><td>Gift sets, and tiny brushes for large characters</td></tr>
<tr><td><b>Ink</b> 墨汁</td><td>Bottled Chinese or Japanese calligraphy ink. Yidege (一得阁) is a common choice.</td><td>India ink and acrylic ink. Their binder ruins the hair.</td></tr>
<tr><td><b>Paper</b> 纸</td><td>Bamboo practice paper, {毛边纸|máobiān zhǐ}, printed with 7 to 10 cm grid squares</td><td>Printer paper. It does not absorb, so it hides your mistakes.</td></tr>
<tr><td><b>Inkstone</b> 砚</td><td>Any small heavy dish will do for now</td><td>A carved showpiece</td></tr>
<tr><td><b>Extras</b></td><td>Wool felt under the paper, a paperweight, a water jar, a rag</td><td></td></tr></tbody></table></div>
<h3>Six traditional brushes</h3><p>A brush is chosen by its hair, its length and its size. Soft goat hair holds the most ink and gives full, round lines. Springy weasel hair gives crisp ones. Mixed hair sits between them, and it is the right place to begin. Move to goat when your lines are steady, because it teaches the most.</p><figure data-fig="brushes"></figure>
<h3>Judging a brush in the shop</h3><p>Use the “four virtues” of a brush, {四德|sìdé}. {尖|jiān}: wet, it comes to one point. {齐|qí}: pressed flat, the hairs end in one even line. {圆|yuán}: the belly is full and round on every side. {健|jiàn}: press it, lift it, and it springs back straight.</p>
<h3>Choosing paper later on</h3><p>Raw xuan paper, {生宣|shēngxuān}, drinks ink and shows every hesitation. Sized xuan, {熟宣|shúxuān}, does not bleed and suits small, fine work. Half-sized paper is a kind first step up from practice paper.</p>
<h3>Care</h3><ol><li>New brush: soak the head in cool or lukewarm water until the glue has gone and the hair is soft all the way up.</li><li>Before writing: wet the brush, squeeze it out, then load ink and shape the point on the edge of the dish.</li><li>After writing: rinse in cool water until it runs almost clear, press the root gently, shape the point, and hang it head down or lay it flat.</li><li>Never use hot water, never leave the brush standing on its tip, and never let ink dry in the root.</li></ol>`,
faults: [['Hair splits into two points', 'Too little ink, or old ink in the root', 'Reload and roll the tip to a point on the dish. Wash the root properly tonight.'], ['Ink spreads into a blot', 'Too much ink, or raw paper with thin ink', 'Drain both sides of the brush on the dish. Use practice paper.'], ['Grey, weak black', 'Too much water left in the brush', 'Blot the wet brush on a rag before you load ink.']],
hw: ['Prepare your new brush and write nothing with it today except a page of dots and lines.', 'Wash it. Check the point the next morning.'],
pass: 'Your washed brush dries to a single point.',
items: [c('筆', 'bǐ', 'brush'), c('墨', 'mò', 'ink'), c('紙', 'zhǐ', 'paper'), c('硯', 'yàn', 'inkstone')] },

{ id: 'grip', st: 0, t: 'How to sit and hold the brush', h: '执笔', p: 'zhíbǐ', goal: 'Hold the brush upright with five fingers, with a relaxed shoulder and a hollow palm.',
b: `<h3>The five-finger grip</h3><p>{五指执笔法|wǔzhǐ zhíbǐ fǎ} gives each finger one job. Learn the jobs, not the pose.</p><figure data-fig="grip"></figure>
<ul><li><b>Fingers firm, palm hollow.</b> {指实掌虚|zhǐ shí zhǎng xū}. You should be able to hold a small egg in your palm.</li><li><b>Wrist level, brush upright.</b> {腕平笔正|wàn píng bǐ zhèng}. The brush leans while you move and comes back to upright.</li><li><b>Hold it at about the middle of the handle,</b> lower for small characters and higher for running script.</li><li><b>Hold it lightly.</b> Someone should be able to pull the brush out of your hand with a small tug.</li></ul>
<h3>How high to lift the arm</h3><figure data-fig="wrist"></figure>
<p>For characters of 7 to 10 cm, let your forearm rest lightly near the elbow and keep the wrist off the table. From the first week, also spend two minutes a day with the elbow raised. It feels impossible, then it stops being a problem, and later on you will need it for everything.</p>
<h3>Body</h3><p>Sit with both feet on the floor, a fist’s width between chest and table, back straight and head slightly bowed. Hold the paper with your other hand. When you finish a character, move the paper, not your body, so that you always write on the same spot in front of your right shoulder. For characters larger than about 15 cm, stand up.</p>
<p>Left-handed? Many left-handed people learn calligraphy with the right hand, because entries and turns were shaped by it and a new skill is new for either hand. Writing with the left also works if you turn the paper a little clockwise and accept that some entries will need their own solution.</p>`,
faults: [['Cramp in the thumb', 'Squeezing', 'Put the brush down, shake out the hand, and hold it with half the force.'], ['All lines curve', 'Drawing with the fingers', 'Lock the fingers and move the whole forearm.'], ['Shoulder creeps up', 'Breath held', 'Breathe out through each long stroke.']],
hw: ['Two minutes a day: hold the brush over the paper with your elbow raised and do not write.', 'One page of slow horizontal lines, moving only from the elbow.'],
pass: 'You can write for ten minutes with no cramp, and the handle is upright whenever you stop.',
items: [DRILLS[0], DRILLS[1]] },

{ id: 'tip', st: 0, t: 'What the tip does', h: '用笔', p: 'yòngbǐ', goal: 'Control line width by lifting and pressing, and keep the tip in the middle of the line.',
b: `<p>A pen makes one width. A brush makes any width, depending on how far you press it. Everything later in this course is a variation on what you can see here.</p><figure data-fig="tip"></figure>
<h3>Four ideas to keep</h3><dl><dt>{提按|tí àn}, lift and press</dt><dd>The brush moves up and down all the time while it travels. Width comes from height, never from going over the line twice.</dd>
<dt>{中锋|zhōngfēng}, centre tip</dt><dd>The tip travels along the middle of the line, so both edges are equally clean and the line looks round. This is your default for years.</dd>
<dt>{侧锋|cèfēng}, side tip</dt><dd>The tip runs along one edge. It is lively and sharp in small doses, and weak when it happens by accident.</dd>
<dt>{藏锋|cángfēng} and {露锋|lùfēng}, hidden and exposed tip</dt><dd>Start against the direction of travel and the tip is folded inside the stroke. Start directly and the point shows. Regular script uses both.</dd></dl>
<h3>Every stroke has three parts</h3><p>{起笔|qǐbǐ} enter, {行笔|xíngbǐ} travel, {收笔|shōubǐ} finish. Beginners rush the middle and forget the end. Try counting: one to enter, two and three to travel, four to finish.</p>
<h3>Which way strokes go</h3><p>Direction is part of the stroke. Written the wrong way round, a line has its weight and its point at the wrong ends.</p><figure data-fig="ways"></figure>
<h3>Four drills</h3><p>Use them as a warm-up every day for as long as you write. In the third, do not stop between thick and thin. In the spiral, turn the handle slightly between thumb and finger so that the tip stays in the middle.</p>`,
faults: [['One edge clean, one edge ragged', 'The brush is leaning and the tip is on one side', 'Bring the handle upright at the start of each stroke.'], ['Line thins out halfway', 'Speeding up', 'Move at walking pace and count.'], ['Hair stays bent after a press', 'Pressed to the root, or lifted too fast', 'Press less. Lift slowly and let the hair gather under the tip.']],
hw: ['Daily warm-up: one row of each drill, five minutes in total.', 'Fold a sheet into 2 cm strips and fill them with lines that touch neither edge.'],
pass: 'You can write a row of lift-and-press swells that all reach the same width.',
items: DRILLS },

/* ================= 2 Strokes ================= */
{ id: 'heng-shu', st: 1, t: 'Horizontal and vertical', h: '横 竖', p: 'héng shù', goal: 'Write the two strokes that carry every character.',
b: `<p>These two are the beams and posts. Many teachers spend the whole first month here, and it is time well spent.</p><figure data-fig="lab" data-arg="heng,shu,needle"></figure>
<h3>What to look for</h3><ul><li>A horizontal rises about 5 degrees to the right. On paper it looks level. Written level, it looks as if it is sinking.</li><li>The middle is a little thinner than the ends and very slightly arched, like a shoulder pole under load.</li><li>A vertical is truly vertical. It may end in a dewdrop, {垂露|chuílù}, or a needle, {悬针|xuánzhēn}. Use the needle only for the last stroke of a character.</li><li>When several horizontals are stacked, keep the gaps equal and the lengths different.</li></ul>`,
faults: [['Ends look like bones', 'Entry and finish pressed too hard', 'Halve the press. The ends should be only slightly wider than the middle.'], ['The line shakes', 'Moving too slowly with the fingers', 'Move from the elbow at an even pace. A small tremor goes away by itself after a few weeks.'], ['The needle ends in a hook', 'Flicked off at the end', 'Keep pulling straight down after the tip has left the paper.']],
hw: ['Week 1: one sheet of 横 a day, long and short.', 'Week 2: one sheet of 竖, half dewdrop and half needle.', 'Then 十, 三, 王 and 中, one row each.'],
pass: 'Ten horizontals in a row have the same slope, and you can tell enter, travel and finish apart in each.',
items: [c('一', 'yī', 'one'), c('二', 'èr', 'two'), c('三', 'sān', 'three'), c('十', 'shí', 'ten'), c('中', 'zhōng', 'middle'), c('王', 'wáng', 'king')] },

{ id: 'pie-na', st: 1, t: 'Left sweep and right sweep', h: '撇 捺', p: 'piě nà', goal: 'Lift to a point under control, and press a foot into the right sweep.',
b: `<p>These two open a character out like roof eaves or a pair of legs. One goes from thick to thin, the other from thin to thick to thin.</p><figure data-fig="lab" data-arg="pie,na"></figure>
<h3>What to look for</h3><ul><li><b>Piě:</b> the point must be full of ink. If it is dry or hairy, you flicked it. Lift while the arm keeps moving.</li><li><b>Nà:</b> it has three movements, “one wave, three turns”, {一波三折|yì bō sān zhé}. Pause at the foot, let the hair gather, then turn level and leave.</li><li>The two usually reach the same depth, with the foot of the nà a little lower or level with the tip of the piě.</li><li>One character normally has only one full nà. If there are two, shorten one to a dot.</li></ul>`,
faults: [['Nà looks like a knife blade', 'No pause at the foot', 'Stop for one full count at the widest point.'], ['Nà has a flat, split tail', 'Lifted before the hair gathered', 'Slow down after the foot and lift gradually.'], ['Piě is a banana', 'It curves from the start', 'Go almost straight down for the first third.']],
hw: ['Half a sheet of each stroke alone.', 'Then 人, 八, 大 and 天. In 人, check that the nà starts below the head of the piě.'],
pass: 'Your piě ends in a wet point five times out of six.',
items: [c('人', 'rén', 'person'), c('八', 'bā', 'eight'), c('大', 'dà', 'big'), c('天', 'tiān', 'sky'), c('木', 'mù', 'tree')] },

{ id: 'dian-ti', st: 1, t: 'Dots and the rising stroke', h: '点 提', p: 'diǎn tí', goal: 'Treat a dot as a whole stroke, and make neighbouring dots answer each other.',
b: `<p>A dot is not a dab. It has an entry, a press, a turn and a finish, all inside a centimetre. Calligraphers call dots the eyebrows and eyes of a character.</p><figure data-fig="lab" data-arg="dian,ti"></figure>
<h3>Dots in groups</h3><ul><li><b>Two dots</b> face each other, as in the top of 兰.</li><li><b>Three water dots</b> 氵 are three different strokes: a dot, a dot set slightly to the left, then a rising stroke that points at the first stroke of the right-hand part.</li><li><b>Four fire dots</b> 灬 fan out from a common point, and the outer two are larger.</li><li><b>Heart</b> 心: the hook cradles the middle dot, and the last dot sits higher.</li></ul>
<p>In each group, imagine the brush still moving through the air from one dot to the next. That unseen path is {笔势|bǐshì}, the momentum of the brush, and it is what running script will later make visible.</p>`,
faults: [['Round blobs', 'Pressed straight down and lifted straight up', 'Enter at an angle and turn back before lifting.'], ['All dots the same', 'Copied one shape', 'Change angle and size in each. Look at the model again.'], ['Rising stroke is weak', 'No press before the lift', 'Press at the start as if writing a dot, then go.']],
hw: ['One row each of 氵, 灬 and 心.', 'Write 江 and 河 and check that the rising stroke leads into the right half.'],
pass: 'In 江, no two of the three water dots look alike.',
items: [c('六', 'liù', 'six'), c('心', 'xīn', 'heart'), c('江', 'jiāng', 'river'), c('河', 'hé', 'river'), c('点', 'diǎn', 'dot'), c('火', 'huǒ', 'fire')] },

{ id: 'gou-zhe', st: 1, t: 'Hooks and turns', h: '钩 折', p: 'gōu zhé', goal: 'Change direction without losing the tip.',
b: `<p>Turns are where the brush gets twisted out of shape. The cure is always the same: lift, let the hair gather, then press in the new direction.</p><figure data-fig="lab" data-arg="zhe,gou"></figure>
<h3>Square and round</h3><p>{方|fāng} square turns stop, lift and press again, which leaves a corner. {圆|yuán} round turns keep moving and roll through the bend. Ouyang Xun’s shoulders are square and Yan Zhenqing’s are rounder. Learn the square turn first.</p>
<h3>The family of hooks</h3><ul><li>{竖钩|shùgōu} vertical hook, as in 小. It goes up to the left and stays short.</li><li>{横钩|hénggōu} horizontal hook, as in 宝. It is a bird turning its head to look at its chest.</li><li>{斜钩|xiégōu} slanting hook, as in 成. It is a long, slightly bent bow, and the hook goes straight up.</li><li>{卧钩|wògōu} lying hook, as in 心. It points to the centre of the character.</li></ul>`,
faults: [['A knob at the corner', 'Pressed without lifting first', 'Lift to half width just before the turn.'], ['Hook is long and thin', 'Kicked with the fingers', 'Press first, then push the whole hand. Stop at the width of the stroke.'], ['The box 口 leans', 'Both sides vertical', 'Let the two sides close in slightly toward the bottom.']],
hw: ['One sheet of 口, 日 and 田.', 'One sheet of 小, 水 and 成.'],
pass: 'Your 口 has a clear shoulder, and its sides lean in by the same amount.',
items: [c('口', 'kǒu', 'mouth'), c('日', 'rì', 'sun'), c('小', 'xiǎo', 'small'), c('水', 'shuǐ', 'water'), c('成', 'chéng', 'to complete'), c('月', 'yuè', 'moon')] },

{ id: 'yong', st: 1, t: 'The eight principles of 永', h: '永字八法', p: 'yǒng zì bā fǎ', goal: 'Put all the basic strokes together in one character.',
b: `<p>For well over a thousand years, teachers have used {永|yǒng}, “eternal”, as a one-character exam, because it contains the main strokes of regular script. Their old names describe a movement, not a shape.</p><figure data-fig="yong8"></figure>
<p>The eight principles are movements, so do not count them against the stroke order. Written out, 永 has five strokes: strokes 2, 3 and 4 above are one, and so are 5 and 6.</p>
<h3>Where 永 goes wrong</h3><ul><li>The dot sits just left of the centre line, above the vertical.</li><li>The left sweep and the right sweep leave the vertical at different heights. The left one starts lower.</li><li>The right sweep is the heaviest stroke and reaches furthest. The vertical reaches lower than either of them.</li></ul>`,
faults: [['The two halves drift apart', 'The strokes on the right start too far from the vertical', 'Bring the short left sweep in until it touches the vertical.'], ['Character looks top-heavy', 'The vertical is too short', 'Let the hook reach well into the lower half of the square.']],
hw: ['Write 永 once a day, date the sheet and keep it. In a year it will be the best record of your progress you have.', 'Work through the copying ladder: Trace, Outline, Beside, Memory.'],
pass: 'In Memory mode the board puts all five strokes in place.',
items: [c('永', 'yǒng', 'eternal')], mode: 'outline' },

/* ================= 3 Structure ================= */
{ id: 'order', st: 2, t: 'Stroke order', h: '笔顺', p: 'bǐshùn', goal: 'Work out the order of a character you have never seen.',
b: `<p>Order is not a school rule for its own sake. It keeps the brush’s path short, so that one stroke flows into the next. In running script the path becomes visible, and a wrong order cannot be hidden.</p><figure data-fig="order"></figure>
<p>The stroke in red is the one being written, and the arrow shows its direction. Apply the rules in this order: whole parts first, top to bottom and left to right, then the strokes inside each part.</p>
<h3>Where calligraphers differ from the dictionary</h3><p>Modern school order was standardised in the twentieth century. Old masters sometimes wrote 王, 生 or 必 in another order because it suited the flow. When you copy a classic, follow the evidence in the model. Everywhere else, follow the rules above.</p>`,
hw: ['Look up five characters from a poem you like, predict the order, then type each one into the board and press Watch.', 'Write 國 and 道 until you no longer have to think about the order.'],
pass: 'You predict eight out of ten new characters correctly.',
items: [c('國', 'guó', 'country'), c('道', 'dào', 'the way'), c('風', 'fēng', 'wind'), c('為', 'wéi', 'to do'), c('必', 'bì', 'must')], mode: 'beside' },

{ id: 'structure', st: 2, t: 'Balance inside the square', h: '结构', p: 'jiégòu', goal: 'See why a character stands up or falls over.',
b: `<p>Good strokes in a bad arrangement still make a bad character. Train your eye first and your hand will follow.</p><figure data-fig="quiz"></figure>
<h3>Six rules that cover most cases</h3><dl><dt>{重心|zhòngxīn}, centre of gravity</dt><dd>Hang a line through the middle of the character. The weight on both sides balances, even when the shape does not mirror.</dd>
<dt>{匀称|yúnchèn}, even spacing</dt><dd>White gaps between parallel strokes are equal. Look at the white, not the black.</dd>
<dt>{主笔|zhǔbǐ}, one main stroke</dt><dd>Each character has one long stroke that reaches out. The others hold back.</dd>
<dt>{穿插|chuānchā}, interlock</dt><dd>Strokes of one part reach into the gaps of the other, like fingers.</dd>
<dt>{避让|bìràng}, give way</dt><dd>When two parts would collide, one shortens or shifts.</dd>
<dt>{向背|xiàngbèi}, facing and backing</dt><dd>Paired verticals bow outward, as in Yan Zhenqing, or inward, as in Ouyang Xun. Pick one and keep to it.</dd></dl>
<h3>Reading a character on the grid</h3><p>Before you write, ask four things of the model. Where does it touch the edges? Which stroke crosses the centre? Which stroke is longest? Where is the largest white space? Then write from the answers. This is {读帖|dútiè}, reading the model, and it deserves as much time as writing.</p>`,
faults: [['Every character fills its square', 'Size follows the grid, not the character', 'Let 口 and 日 be small and 國 be large. Leave a margin of about a tenth of the square.'], ['It looks stiff', 'Everything is even', 'Lengthen the main stroke and tighten the rest.']],
hw: ['Take one page of your model. Mark the main stroke of each character in red pencil.', 'Write 三, 書 and 國, then draw the centre line on your own sheet and check.'],
pass: 'You get five out of five in the exercise and can explain each answer.',
items: [c('三', 'sān', 'three'), c('書', 'shū', 'to write'), c('林', 'lín', 'forest'), c('安', 'ān', 'peace'), c('無', 'wú', 'without')], mode: 'beside' },

{ id: 'parts', st: 2, t: 'Fitting components together', h: '偏旁', p: 'piānpáng', goal: 'Divide the square correctly before you write the first stroke.',
b: `<p>Most characters are made of two or three parts. The proportion between them is decided before the brush comes down.</p><figure data-fig="parts"></figure>
<h3>Left and right</h3><ul><li>Radicals such as 氵 亻 木 扌 are narrow, take about a third of the width, and sit slightly high.</li><li>Strokes of the left part stop short on their right side. A horizontal becomes a rising stroke and a right sweep becomes a dot.</li><li>If the right part is small, as in 和 or 知, set it a little low.</li></ul>
<h3>Top and bottom</h3><ul><li>Either the top covers the bottom, as in 雲 and 宇, or the bottom carries the top, as in 思 and 盛. Only one of them is wide.</li><li>Squeeze the parts together. Beginners always leave a gap between them.</li></ul>
<h3>Enclosures</h3><ul><li>Full frames such as 國 are drawn smaller than you expect, because a closed box looks big.</li><li>In 道 and 近 the inside comes first. Then the walking radical slides under it, and its last stroke carries everything.</li></ul>`,
hw: ['Write three characters from each group.', 'Pick 20 common radicals from your model and write each one ten times. You will meet them in thousands of characters.'],
pass: 'You can sketch the division of a new character with one pencil line before writing it, and it holds.',
items: [c('江', 'jiāng', 'river'), c('和', 'hé', 'harmony'), c('雲', 'yún', 'cloud'), c('思', 'sī', 'to think'), c('道', 'dào', 'the way'), c('明', 'míng', 'bright')], mode: 'beside' },

{ id: 'copying', st: 2, t: 'Choosing a master and copying', h: '临帖', p: 'líntiè', goal: 'Pick one classic, and learn the method you will use for the rest of your life.',
b: `<p>Nobody learns shufa by inventing. You copy a great original closely, for a long time, and its habits become yours. A printed copy of an old stele or manuscript is called a {帖|tiè} or {碑|bēi}.</p>
<h3>Four models for regular script</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Master</th><th>Start with</th><th>Character</th><th>Choose it if</th></tr></thead><tbody>
<tr><td><b>Ouyang Xun</b> 欧阳询<br>557 to 641</td><td><a href="https://commons.wikimedia.org/w/index.php?search=九成宮醴泉銘">九成宫醴泉铭</a>, 632</td><td>Tall, precise, tight at the centre</td><td>You like order. It is demanding, and small errors show.</td></tr>
<tr><td><b>Yan Zhenqing</b> 颜真卿<br>709 to 785</td><td><a href="https://commons.wikimedia.org/w/index.php?search=多寶塔碑">多宝塔碑</a>, 752, then <a href="https://commons.wikimedia.org/w/index.php?search=顏勤禮碑">颜勤礼碑</a>, 779</td><td>Broad, open, strong</td><td>You want a steady hand. This is the most common first choice.</td></tr>
<tr><td><b>Liu Gongquan</b> 柳公权<br>778 to 865</td><td><a href="https://commons.wikimedia.org/w/index.php?search=玄秘塔碑">玄秘塔碑</a>, 841</td><td>Lean, sharp, bony</td><td>You like crisp edges and clear corners.</td></tr>
<tr><td><b>Zhao Mengfu</b> 赵孟頫<br>1254 to 1322</td><td><a href="https://commons.wikimedia.org/w/index.php?search=膽巴碑">胆巴碑</a>, 1316</td><td>Smooth, graceful</td><td>You want to go on to running script soon.</td></tr></tbody></table></div>
<p>If you cannot decide, take Yan’s 多宝塔碑. Whatever you choose, stay with it for at least six months. Changing models every few weeks is the most common reason people stop improving.</p>
<h3>The copying ladder</h3><ol><li>{描红|miáohóng}, <b>trace</b> over red characters. For the first weeks only.</li><li>{双钩|shuānggōu}, <b>fill outlines</b>. This teaches edges and corners.</li><li>{对临|duìlín}, <b>copy beside</b> the model. This is the main work, and you never outgrow it.</li><li>{背临|bèilín}, <b>copy from memory</b>, then compare. The differences are your next lesson.</li></ol><p>Beyond these lies {意临|yìlín}, copying the spirit in your own hand. Leave it until stage five.</p>
<h3>How to spend an hour</h3><p>Choose four characters, not forty. Read them for five minutes. Write one, lay it next to the model and find the single biggest difference. Correct only that. Write it again. Ten careful copies teach more than a hundred careless ones.</p>
<h3>Reading a rubbing</h3><p>Stele models are ink rubbings, so the characters are white on black. The stone is worn and was cut by a carver, so do not copy chips, cracks or blunt ends. Ask what the brush must have done.</p>`,
hw: ['Buy one large, clear edition of your chosen model.', 'Four characters a day, five days a week. On day six, write all twenty from memory.', 'Keep one sheet a week, dated.'],
pass: 'You can write 50 characters of your model from memory and a friend can name the master.',
items: [c('福', 'fú', 'blessing'), c('春', 'chūn', 'spring'), c('德', 'dé', 'virtue'), c('清', 'qīng', 'clear'), c('千', 'qiān', 'thousand')], mode: 'beside' },

{ id: 'first-work', st: 2, t: 'Project: your first finished sheet', h: '斗方', p: 'dǒufāng', goal: 'Write 福 on red paper and a four-character phrase on white.',
b: `<p>A square sheet is called a {斗方|dǒufāng}. For Spring Festival it is turned on its corner, and 福, “blessing”, goes on the door. It is a perfect first project: one character and nowhere to hide.</p>
<h3>福 on red paper</h3><ol><li>Practise 福 on grid paper until three in a row satisfy you.</li><li>Cut red paper 30 to 35 cm square. Many red papers are glossy, so test the ink on a corner. Use thick ink and let it dry flat.</li><li>Turn the sheet to a diamond. Fold it lightly corner to corner to find the centre.</li><li>Write 福 so that it fills about two thirds of the sheet. The left part 礻 is narrow. In the right part, keep 一, 口 and 田 close together.</li><li>Write three sheets and choose the best one tomorrow, not today.</li></ol>
<h3>Four characters on white</h3><p>寧靜致遠, <i>níng jìng zhì yuǎn</i>, “calm carries you far”, is a favourite for a study. Lay it out as a square, two by two, reading down the right column and then the left. Fold the paper to make your grid. Do not draw it.</p><figure data-fig="compose"></figure>`,
faults: [['Characters shrink from first to last', 'Nerves, and looking only at the character you are writing', 'Before each character, look at the one before it.'], ['A good start and a poor last character', 'Rushing to finish', 'Stop, reload ink and breathe before the last character.']],
hw: ['Finish both pieces and put one on a wall. Living with your work shows you what to fix.'],
pass: 'You have a sheet you are willing to give away.',
items: [c('福', 'fú', 'blessing'), c('寧', 'níng', 'calm'), c('靜', 'jìng', 'still'), c('致', 'zhì', 'to reach'), c('遠', 'yuǎn', 'far')], mode: 'beside' },

/* ================= 4 Scripts ================= */
{ id: 'clerical', st: 3, t: 'Clerical script', h: '隶书', p: 'lìshū', goal: 'Write wide, flat characters with a single wave in each.',
b: `<p>Clerks of the Qin and Han needed to write faster than seal script allowed. They straightened its curves into strokes, and modern writing was born. Clerical script teaches you a calm, level line and a hidden tip.</p><figure data-fig="lab" data-arg="bo"></figure>
<h3>What changes from regular script</h3><ul><li>The character is wider than it is tall. Horizontals are truly level.</li><li>Strokes start round, with a hidden tip. There are no sharp shoulders and almost no hooks.</li><li>The main horizontal has a {蚕头燕尾|cántóu yànwěi}, a silkworm’s head and a swallow’s tail.</li><li>Only one stroke in each character has the tail: “the goose does not fly twice”, {雁不双飞|yàn bù shuāng fēi}.</li><li>On the page, leave wide gaps down each column and narrow gaps between columns, so that the characters line up in level bands.</li></ul>
<h3>Models</h3><ul><li><a href="https://commons.wikimedia.org/w/index.php?search=曹全碑">曹全碑</a>, 185. Graceful and clear, and the usual first choice.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=乙瑛碑">乙瑛碑</a>, 153. Measured and complete.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=張遷碑">张迁碑</a>, 186. Square, blunt and heavy. Go here when 曹全碑 makes you too pretty.</li></ul>`,
faults: [['It looks like squashed regular script', 'Regular entries and shoulders carried over', 'Start every stroke against the direction of travel, and build corners from two strokes.'], ['Tails everywhere', 'Enjoying the wave', 'One per character. All other horizontals are plain.']],
hw: ['One week of plain level lines and waves.', 'Then three months on one stele, 20 minutes a day, beside your regular script.'],
pass: 'A page of your clerical script reads as level bands from across the room.',
items: CLERIC },

{ id: 'seal', st: 3, t: 'Seal script', h: '篆书', p: 'zhuànshū', goal: 'Write a line of one width from start to end, around any curve.',
b: `<p>Small seal script was the official writing of the Qin, the first empire, after 221 BC. It has no thick and thin, no hooks and no sweeps. That leaves you with nothing but the line. Many calligraphers come back to it all their lives to keep that line strong.</p><figure data-fig="lab" data-arg="yuan"></figure>
<h3>What changes from regular script</h3><ul><li>Every stroke has the same width and round ends. The tip stays in the middle all the time.</li><li>Characters are tall, about three high to two wide, and mostly symmetrical. Long legs hang down below.</li><li>A curve is often written as two strokes that meet. The join must be invisible.</li><li>Stroke order is freer. Write the centre first, then the matching sides.</li><li>You must learn the forms, because many differ completely from the modern character. Look each one up in a seal script dictionary and never guess.</li></ul>
<h3>Models</h3><ul><li><a href="https://commons.wikimedia.org/w/index.php?search=嶧山碑">峄山碑</a>, text of 219 BC attributed to Li Si, known from a stone recut in 993. Even, thin “jade chopstick” lines.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=石鼓文">石鼓文</a>, the Stone Drums, from the state of Qin before unification. Older, rounder and sturdier.</li><li>Deng Shiru (邓石如, 1743 to 1805) and Wu Changshuo (吴昌硕, 1844 to 1927) show how a brush can bring seal script to life.</li></ul>
<p>Seal script is also what you will find on your seal. After this lesson you can read it.</p>`,
faults: [['Width changes on curves', 'Brush not turned with the bend', 'Roll the handle slightly between thumb and index finger as you go round.'], ['Lines look dead', 'Drawn, not written', 'Keep a steady forward push against the paper, as if it resisted you.']],
hw: ['Ten minutes of even lines and U-shaped curves before each session.', 'Copy the first 40 characters of 峄山碑.'],
pass: 'You can join two curves and nobody can find the seam.',
items: SEAL },

{ id: 'running', st: 3, t: 'Running script', h: '行书', p: 'xíngshū', goal: 'Let strokes connect without losing the structure underneath.',
b: `<p>Running script is what most Chinese calligraphers write most of the time. If regular script is standing, this is walking. The structure stays, but the brush no longer stops between strokes.</p><figure data-fig="lab" data-arg="lian"></figure>
<h3>What changes from regular script</h3><ul><li><b>Links.</b> A thread, {牵丝|qiānsī}, shows the path between strokes. Show it only where the brush would touch the paper anyway.</li><li><b>Exposed tips.</b> You enter directly, because the brush arrives already moving.</li><li><b>Fewer strokes.</b> Dots merge, and 口 may take two movements.</li><li><b>Changed order.</b> Some characters take a shorter route. Follow your model.</li><li><b>Contrast.</b> Large and small, heavy and light, wet and dry sit next to each other. Even texture, which was a virtue in regular script, is now a fault.</li><li><b>Tempo.</b> It is not simply faster. You are quick on links and slow on main strokes.</li></ul>
<h3>Models, in this order</h3><ol><li><a href="https://commons.wikimedia.org/w/index.php?search=集王聖教序">集王圣教序</a>, 672. Characters by Wang Xizhi collected and carved by the monk Huairen. This is the best textbook.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=蘭亭序">兰亭序</a>, 353. Wang Xizhi’s preface to the Orchid Pavilion poems, known through Tang copies. 之 appears about 20 times and is different each time.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=祭姪文稿">祭侄文稿</a>, 758. Yan Zhenqing’s draft for his murdered nephew. The grief is in the brushwork.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=黃州寒食帖">黄州寒食帖</a>, 1082. Su Shi in exile. Watch the size of the characters swell.</li></ol>
<p>The board shows running characters from a brush font, so there is no stroke order for them. Use it for shape, and use a real model for movement.</p>`,
faults: [['Threads are as thick as strokes', 'The brush never lifts', 'Lift until only the tip touches, then link.'], ['It looks like messy regular script', 'Links added on top of regular structure', 'Copy the model’s route, not your own idea of how to join the strokes.'], ['Every link is shown', 'Showing off', 'Break the line often. Two or three links in a character are enough.']],
hw: ['Write 之 twenty times, each one different, all from 兰亭序.', 'Two months on 集王圣教序 before you touch anything else.', 'Use running script for one real thing every week, such as a note or an envelope.'],
pass: 'Your links are visibly thinner than your strokes, and you can write a line of seven characters in one breath.',
items: [c('永', 'yǒng', 'eternal', 'Zhi Mang Xing'), c('之', 'zhī', 'of, it', 'Zhi Mang Xing'), c('春', 'chūn', 'spring', 'Zhi Mang Xing'), c('风', 'fēng', 'wind', 'Zhi Mang Xing'), c('和', 'hé', 'harmony', 'Ma Shan Zheng'), c('清', 'qīng', 'clear', 'Ma Shan Zheng')] },

{ id: 'cursive', st: 3, t: 'Cursive script', h: '草书', p: 'cǎoshū', goal: 'Learn the agreed abbreviations, then the rhythm.',
b: `<p>Cursive script looks like freedom, but it is the strictest of the five. Every loop is a fixed abbreviation, and a small change makes a different character. An old saying puts it this way: when cursive breaks its rules, not even the immortals can read it.</p><figure data-fig="lab" data-arg="rao"></figure>
<h3>Three kinds</h3><dl><dt>{章草|zhāngcǎo}, draft cursive</dt><dd>From clerical script. Characters stand apart and keep a wave.</dd><dt>{今草|jīncǎo}, modern cursive</dt><dd>From the Wang family onward. Characters may link in pairs and threes.</dd><dt>{狂草|kuángcǎo}, wild cursive</dt><dd>Zhang Xu and Huaisu in the Tang. Whole columns in a single line.</dd></dl>
<h3>How to learn it</h3><ol><li><b>Memorise forms.</b> Learn cursive radicals first. The same small hook can stand for 氵 or 讠, for example, so context matters. A traditional route is the {草诀歌|cǎojué gē}, a rhyme of cursive forms.</li><li><b>Write slowly.</b> Old masters said that they were too busy to write cursive. Copy it at regular-script speed until the shape is right, then let it speed up by itself.</li><li><b>Raise the elbow.</b> Cursive cannot be written from the wrist.</li><li><b>Think in groups.</b> Load the brush, write until it is dry, reload. Wet to dry gives the page its breathing.</li></ol>
<h3>Models, in this order</h3><ol><li><a href="https://commons.wikimedia.org/w/index.php?search=十七帖">十七帖</a>, letters by Wang Xizhi. Single, clear forms.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=書譜 孫過庭">书谱</a>, 687, by Sun Guoting. This is both a model and the best essay on calligraphy ever written.</li><li><a href="https://commons.wikimedia.org/w/index.php?search=懷素 自敘帖">自叙帖</a>, 777, by Huaisu. Whole-arm writing with an even, wiry line.</li></ol>`,
faults: [['Nobody can read it', 'Invented forms', 'Look up every character. If you are not sure, write it in running script.'], ['Limp loops', 'Speed without pressure', 'Drill loops with lift and press at half speed.'], ['One long scribble', 'Everything is linked', 'Link two or three characters, then break.']],
hw: ['Learn five cursive forms a day for two months. Test yourself both ways, reading and writing.', 'Copy one letter from 十七帖 each week.'],
pass: 'Someone who reads cursive can read yours.',
items: [c('天', 'tiān', 'sky', 'Liu Jian Mao Cao'), c('地', 'dì', 'earth', 'Liu Jian Mao Cao'), c('花', 'huā', 'flower', 'Liu Jian Mao Cao'), c('书', 'shū', 'to write', 'Liu Jian Mao Cao'), c('龙', 'lóng', 'dragon', 'Liu Jian Mao Cao'), STROKES_DRILL] },

/* ================= 5 Composition ================= */
{ id: 'layout', st: 4, t: 'Planning a whole sheet', h: '章法', p: 'zhāngfǎ', goal: 'Choose a format, and make the white space do half the work.',
b: `<p>Up to now you wrote characters. Now you write a page. Deng Shiru put it in four words: {计白当黑|jì bái dāng hēi}, treat the white as if it were black.</p>
<h3>Formats</h3><div class="scroll"><table class="stack"><thead><tr><th>Format</th><th>Shape</th><th>Good for</th></tr></thead><tbody>
<tr><td>{中堂|zhōngtáng}<br>Hall scroll</td><td>Tall and wide, about 1 to 2</td><td>A poem in several columns</td></tr><tr><td>{条幅|tiáofú}<br>Hanging strip</td><td>Tall and narrow, about 1 to 4</td><td>One line of verse, or two</td></tr><tr><td>{对联|duìlián}<br>Couplet</td><td>Two matching strips</td><td>Paired lines. The first hangs on the right as you face it.</td></tr><tr><td>{横披|héngpī}<br>Horizontal sheet</td><td>Wide and low</td><td>Two to four large characters, read from right to left</td></tr><tr><td>{斗方|dǒufāng}<br>Square</td><td>1 to 1</td><td>One character, four, or a short poem</td></tr><tr><td>{扇面|shànmiàn}<br>Fan</td><td>An arc</td><td>Short poems, with long and short columns taking turns</td></tr></tbody></table></div>
<h3>Rules for the page</h3><ul><li><b>Columns run from top to bottom and from right to left.</b> No punctuation and no paragraph indents.</li><li><b>Margins:</b> larger at the top and bottom than between columns. Leave more than you think.</li><li><b>Regular and seal:</b> align both rows and columns. <b>Clerical:</b> wide gaps down each column, narrow gaps between columns. <b>Running and cursive:</b> columns only, and let the axis sway.</li><li><b>Never end a column with one lonely character,</b> and never let the last column be completely full. Leave room to sign.</li><li><b>Rhythm:</b> a few large, heavy characters and a few small, light ones. Avoid repeating the same form of a character on one sheet.</li></ul>
<h3>Ink as colour</h3><p>{墨分五色|mò fēn wǔ sè}, ink has five colours: burnt, thick, heavy, pale and clear. When a loaded brush runs dry, streaks of paper show through. This is {飞白|fēibái}, “flying white”. Let it come from using up the ink, not from hurrying. On the board, turn “Ink on brush” down to see it.</p>
<h3>Working method</h3><ol><li>Choose a text you care about and check every character in a dictionary of the script you will use.</li><li>Make a small plan in pencil: columns, characters per column, signature, seals.</li><li>Fold the sheet for guides. Write the whole text once on practice paper at full size.</li><li>Write three to five full versions without stopping. Hang them up and choose from across the room.</li></ol><figure data-fig="compose"></figure>`,
hw: ['Plan the same four-character phrase as a square, a strip and a horizontal sheet.', 'Write one 20-character poem in regular script, four columns of five.'],
pass: 'From three metres away the sheet reads as one shape.',
items: [c('明', 'míng', 'bright'), c('月', 'yuè', 'moon'), c('光', 'guāng', 'light'), c('山', 'shān', 'mountain'), c('氣', 'qì', 'breath, spirit')], mode: 'memory' },

{ id: 'signature', st: 4, t: 'Signature and seals', h: '落款', p: 'luòkuǎn', goal: 'Sign and seal a work so that it is complete, not decorated.',
b: `<p>The signature is part of the picture. A good one can save a weak sheet and a careless one can ruin a strong one.</p>
<h3>What to write</h3><dl><dt>Short signature, {穷款|qióngkuǎn}</dt><dd>Your name and 书, “wrote this”.</dd><dt>Long signature, {长款|chángkuǎn}</dt><dd>Source of the text, date, place, then your name and 书. Use it to fill a long empty column.</dd><dt>Gift, {双款|shuāngkuǎn}</dt><dd>The other person’s name goes first and higher, for example “某某先生正之”, asking them to correct you. Your name follows, lower.</dd></dl>
<h3>The date</h3><p>Traditional dates use the 60-year cycle of stems and branches, {干支|gānzhī}, then a season or month. The composer works out the year name for you. The name changes at Lunar New Year, not on 1 January.</p>
<h3>Script and size</h3><ul><li>Sign in running script for almost everything. For seal and clerical works, running or regular is fine.</li><li>Do not sign in an older script than the main text.</li><li>Signature characters are clearly smaller than the text, about a quarter to a third of its size on large works.</li><li>Place it to the left of the last column. Start below the top line and stop above the bottom one.</li></ul>
<h3>Seals</h3><ul><li><b>Name seal,</b> {名章|míngzhāng}, goes under the signature, about as wide as its characters or slightly smaller. If there are two, use one with white characters, {白文|báiwén}, and one with red, {朱文|zhūwén}, with a gap of at least one seal between them.</li><li><b>Opening seal,</b> {引首章|yǐnshǒu zhāng}, is long or oval, and goes at the upper right beside the first characters.</li><li><b>Corner seal,</b> {压角章|yājiǎo zhāng}, goes in the lower right, when the page needs weight there.</li><li>Use one to three seals in total. Use cinnabar paste, {印泥|yìnní}, not an office stamp pad. Put a few sheets of paper under the work, press straight down, and rock very slightly.</li></ul><figure data-fig="compose"></figure>`,
faults: [['The signature is as large as the text', 'It was not planned', 'Decide its size and place before you start the main text.'], ['Seal is pale or patchy', 'Hard surface under the paper', 'Put a few sheets or a rubber mat under it, and use fresh paste.']],
hw: ['Choose a Chinese name or a studio name, {斋号|zhāihào}, with help from someone who reads Chinese.', 'Order one name seal, about 1.5 to 2 cm.', 'Write a page of nothing but signatures.'],
pass: 'Cover the signature with your hand. The work should feel unfinished without it.',
items: [c('書', 'shū', 'wrote this'), c('年', 'nián', 'year'), c('春', 'chūn', 'spring'), c('冬', 'dōng', 'winter'), c('印', 'yìn', 'seal')], mode: 'memory' },

{ id: 'own-hand', st: 4, t: 'From copying to your own hand', h: '出帖', p: 'chūtiè', goal: 'Leave your model without losing what it gave you.',
b: `<p>Getting into a model is {入帖|rùtiè} and getting out again is {出帖|chūtiè}. Sun Guoting describes the path in three steps. First seek only the level and straight. Then pursue the daring. When you have mastered the daring, return to the level and straight. Style is what remains after that. You do not choose it.</p>
<h3>Four ways out</h3><ol><li><b>Go to the source.</b> If you learned Yan, study what Yan studied: seal script and the Two Wangs. You will see what he changed.</li><li><b>Cross two models.</b> Write Ouyang’s structure with Yan’s brush, or put clerical lines into running script.</li><li><b>Change scale and tool.</b> Take a 2 cm letter and write it 30 cm tall with a goat brush. Everything you were hiding will show.</li><li><b>{集字|jízì}, collect characters.</b> Build a new text out of characters from your model, then write the missing ones as the master might have.</li></ol>
<h3>How to criticise a sheet</h3><p>Hang it up, wait a day and ask in this order.</p><ol><li>From far away: does it hold together? Is the white shape good?</li><li>From two metres: does the eye move down the column without tripping?</li><li>Up close: is the line full at the edges and alive in the middle? Is every ending finished?</li><li>Last: where does it look like habit, not decision? Fix that one thing next week.</li></ol>
<h3>Mounting</h3><p>Ink on xuan paper dries wrinkled. {装裱|zhuāngbiǎo} backs it with damp paper and paste and turns it into a scroll or a flat panel. Ask a professional for work you care about. For practice pieces, dry-mount tissue and a simple frame work well. Hang it out of direct sunlight.</p>
<h3>Keep going</h3><ul><li>Give half your practice time to copying, always. Masters copy until they die.</li><li>See originals. Large collections are in Beijing, Shanghai, Taipei, Tokyo, New York and Washington, and most have good images online.</li><li>Find a teacher, even once a month. Someone else sees your habits in a minute.</li><li>Read Sun Guoting’s 书谱 in translation, once now and once every year.</li></ul>`,
hw: ['Make one work a month from start to finish: text, plan, five versions, signature, seal.', 'Lay twelve months of dated 永 side by side.', 'Give work away.'],
pass: 'There is no test for this one. Carry on.',
items: [c('永', 'yǒng', 'eternal'), c('龍', 'lóng', 'dragon'), c('鶴', 'hè', 'crane'), c('心', 'xīn', 'heart'), c('無', 'wú', 'without')], mode: 'memory' }
];
