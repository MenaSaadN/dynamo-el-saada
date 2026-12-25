// يبني index.html كامل من بيانات التيم. نفس الدالة بتستخدمها الصفحة لما تحفظ التعديلات.
function shell(d){
const e=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
return `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(d.name1)} ${e(d.name2)}</title>
<meta name="claude:search" content="Arabic website for a church service team. Bright yellow poster-style first screen with a cut-out group photo of the volunteers and their smiling-sun logo. Shows a one-minute film, the priest who inspired them, service stories, the next event, a photo gallery, a tap-to-light-the-church mini game with Bible verses, and how to join. The owner edits it from the page itself. Church youth ministry site.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;800&family=Lalezar&display=swap">
<link rel="stylesheet" href="style.css">
</head><body>
<div id="app"><header class="hero"><div class="in"><h1><span>${e(d.name1)}</span><span>${e(d.name2)}</span></h1></div></header></div>
<script type="application/json" id="data">${JSON.stringify(d).replace(/</g,'\\u003c')}<\/script>
<script src="shell.js"><\/script><script src="scene.js"><\/script><script src="site.js"><\/script>
</body></html>
`}
