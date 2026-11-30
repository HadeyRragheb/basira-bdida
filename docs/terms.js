// Explicit course vocabulary: longer phrases take precedence over shorter ones.
// Each entry names the grammatical form actually used in the Arabic content.
export const TERMS = [
  ['المنطق','לוגיקה'],['التعويض','הצבה'],['تعويض','הצבה'],['التقييد','צמצום'],['تكافؤ','שקילות'],['متكافئتان','שקולות'],['متكافئتين','שקולות'],
  ['الصورة العكسية','תמונה הפוכה'],['مجموعة السوابق','קבוצת המקורות'],['مجموعة سوابق','קבוצת מקורות'],
  ['الدالة العكسية','הפונקציה ההופכית'],['دالة عكسية','פונקציה הופכית'],
  ['مجموعة القوى','קבוצת חזקה'],['مجموعة قوى','קבוצת חזקה'],['مجموعة جزئية','תת־קבוצה'],['مجموعات جزئية','תתי־קבוצות'],
  ['المجموعة الخالية','הקבוצה הריקה'],['مجموعة خالية','קבוצה ריקה'],['مجموعة شاملة','קבוצה כוללת'],['المجموعة الشاملة','הקבוצה הכוללת'],
  ['الفرق المتماثل','ההפרש הסימטרי'],['فرق متماثل','הפרש סימטרי'],['الضرب الديكارتي','המכפלה הקרטזית'],['ضرب ديكارتي','מכפלה קרטזית'],
  ['المجال المقابل','הטווח האפשרי'],['مجال مقابل','טווח אפשרי'],['حالة الأساس','בסיס האינדוקציה'],['خطوة الانتقال','צעד האינדוקציה'],
  ['الاستقراء القوي','אינדוקציה שלמה'],['استقراء قوي','אינדוקציה שלמה'],['فرضية الاستقراء','הנחת האינדוקציה'],
  ['المكمّم الخارجي','הכמת החיצוני'],['المكمّم الداخلي','הכמת הפנימי'],['مكمّم كلي','כמת כולל'],['مكمّم وجودي','כמת קיומי'],
  ['التحقق الخالي','התקיימות באופן ריק'],['تحققًا خاليًا','באופן ריק'],['متغيّر حر','משתנה חופשי'],['متغير حر','משתנה חופשי'],
  ['المتغيّرات الحرة','המשתנים החופשיים'],['المتغيرات الحرة','המשתנים החופשיים'],['المتغيرات المقيّدة','המשתנים הקשורים'],['متغيّر مقيّد','משתנה קשור'],
  ['أحادية القيمة','חד־ערכיות'],['أحادية قيمة','חד־ערכיות'],['أزواج مرتبة','זוגות סדורים'],['زوج مرتب','זוג סדור'],
  ['عائلة مجموعات','משפחת קבוצות'],['عائلة المجموعات','משפחת הקבוצות'],['جدول الصدق','טבלת אמת'],['قيمة صدق','ערך אמת'],
  ['مثال مضاد','דוגמה נגדית'],['البرهان بالتناقض','הוכחה בשלילה'],['الفصل المقيّد','קומפרהנסיה מוגבלת'],['تقييد الدالة','צמצום הפונקציה'],
  ['لا ينتمي إلى','אינו שייך ל־'],['ينتمي إلى','שייך ל־'],['تنتمي إلى','שייכת ל־'],
  ['محتواة في','מוכלת ב־'],['محتوى في','מוכל ב־'],['محتواتان في','מוכלות ב־'],['تحتوي على','מכילה את'],['يحتوي على','מכיל את'],
  ['التقاطع','חיתוך'],['تقاطع','חיתוך'],['الاتحاد','איחוד'],['اتحاد','איחוד'],['الانتماء','שייכות'],['انتماء','שייכות'],['الاحتواء','הכלה'],['احتواء','הכלה'],
  ['المتممة','משלים'],['متممة','משלים'],['الاستقراء','אינדוקציה'],['استقراء','אינדוקציה'],['الاستبدال','החלפה'],['استبدال','החלפה'],
  ['المكمّمات','כמתים'],['المكمّم','כמת'],['القضية','פסוק'],['قضية','פסוק'],['القضايا','פסוקים'],
  ['العلاقات','יחסים'],['العلاقة','יחס'],['علاقة','יחס'],['الدوال','פונקציות'],['الدالة','פונקציה'],['دالة','פונקציה'],
  ['المجموعات','קבוצות'],['المجموعة','קבוצה'],['مجموعة','קבוצה'],['الفترات','קטעים'],['الفترة','קטע'],['فترة','קטע'],
  ['الصورة','תמונה'],['صورة','תמונה'],['السوابق','מקורות'],['سوابق','מקורות'],['المجال','תחום'],['مجال','תחום'],
  ['التباين','חד־חד־ערכיות'],['متباينة','חד־חד־ערכית'],['التباينية','חד־חד־ערכיות'],['الشمول','על'],['شاملة','על'],['التقابل','התאמה חד־חד־ערכית ועל'],
  ['التركيب','הרכבה'],['تركيب','הרכבה'],['الهوية','זהות'],['النطاق','הטווח'],['بناء شاهد','בניית עד'],['شاهد فشل الاحتواء','עד לאי־הכלה'],['شاهد عدم التباين','עד לאי־חד־חד־ערכיות'],['يوتا','יוטא'],['لامبدا','למדא']
].sort((a,b)=>b[0].length-a[0].length);
const escapeRE = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pattern = new RegExp('(?<![\\p{L}\\p{M}])([وفبك]?)('+TERMS.map(t=>escapeRE(t[0])).join('|')+')(?![\\p{L}\\p{M}])','gu');
const dictionary = new Map(TERMS);
export function termMatches(text,context='general') {
  return [...String(text).matchAll(pattern)].map(m=>({start:m.index,end:m.index+m[0].length,ar:m[0],he:m[2]==='النطاق'&&['logic','lambda'].includes(context)?'תחום הקשירה':dictionary.get(m[2])}));
}
export function clearTermAnnotations(root=document) {
  for(const span of root.querySelectorAll('[data-term-pair]')) span.replaceWith(document.createTextNode(span.dataset.termPair));
  root.normalize();
}
export function annotateTerms(root,always=false,context='general') {
  if(!root)return;
  const skip='script,style,input,textarea,select,svg,math,bdi,[data-tex],[data-term-pair],.user-content,.term,.topic-he,[lang="he"],[data-preserve-language]';
  const scopeFor=el=>el.closest('.lesson section,.feedback,.quiz-question,.proof-step,.change,.note,details,.card,.page-heading')||root;
  const seen=new Map();
  for(const el of root.querySelectorAll('[data-term-pair]')) {
    const scope=scopeFor(el.parentElement);if(!seen.has(scope))seen.set(scope,new Set());seen.get(scope).add(el.dataset.termHebrew);
  }
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())if(walker.currentNode.parentElement&&!walker.currentNode.parentElement.closest(skip))nodes.push(walker.currentNode);
  for(const node of nodes){
    const el=node.parentElement;
    if(el.closest('h1,h2,h3')?.querySelector('[lang="he"]'))continue;
    const scope=scopeFor(el);if(!seen.has(scope))seen.set(scope,new Set());
    const headings=!!el.closest('h1,h2,h3,h4,.card-label');
    const matches=termMatches(node.nodeValue,context).filter(m=>{
      // Existing bilingual phrasing already supplies the translation.
      const tail=node.nodeValue.slice(m.end);
      if(/^\s*[—·(]?\s*[\u0590-\u05ff]/u.test(tail))return false;
      if(!always&&!headings&&seen.get(scope).has(m.he))return false;
      seen.get(scope).add(m.he);return true;
    });
    if(!matches.length)continue;
    const frag=document.createDocumentFragment();let pos=0;
    for(const m of matches){
      frag.append(document.createTextNode(node.nodeValue.slice(pos,m.start)));
      const pair=document.createElement('span');pair.dataset.termPair=m.ar;pair.dataset.termHebrew=m.he;pair.className='term-pair';
      pair.append(document.createTextNode(m.ar+' '));
      const hebrew=document.createElement('span');hebrew.className='term-he';hebrew.lang='he';hebrew.dir='rtl';hebrew.textContent='('+m.he+')';pair.append(hebrew);frag.append(pair);pos=m.end;
    }
    frag.append(document.createTextNode(node.nodeValue.slice(pos)));node.replaceWith(frag);
  }
}
