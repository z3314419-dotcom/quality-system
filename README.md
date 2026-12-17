# Quality System — صفحة الواجهة

الصفحة دي هي واجهة برنامج Quality System بس. الداتا كلها في Google Apps Script والشيتات،
والملف ده مش فيه أي مفتاح ولا توكن ولا كلمة سر.

- `index.html` — التطبيق كامل في ملف واحد (HTML + CSS + JS).
- الريكورد في الشات بيشتغل من هنا لأن الصفحة مش جوه إطار جوجل.
- الصوت بيتحفظ على جهاز المستخدم في IndexedDB، والسيرفر ناقل بس.
- السيرفر: نفس رابط Apps Script اللي في الكود (API_URL).

النشر: Settings → Pages → Deploy from a branch → main → / (root).
