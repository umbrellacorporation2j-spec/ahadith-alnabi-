# إعداد Firebase لتطبيق أحاديث النبي

التطبيق يلزم المستخدم بتسجيل الدخول (بريد وكلمة مرور أو جوجل) قبل الاستخدام، ويزامن بياناته مع Firestore.

## الخطوات
1. **Authentication > Sign-in method**: فعّل **Email/Password** و**Google**.
2. **Authentication > Settings > Authorized domains**: أضف نطاق الاستضافة (و localhost للتجربة).
3. **Firestore Database**: أنشئ قاعدة بيانات (Production mode)، ثم الصق محتوى `firestore.rules` في تبويب Rules واضغط **Publish**.
4. (موصى به) **App Check** لـ Firestore و Auth.
5. (موصى به) قيّد مفتاح الـ API في Google Cloud > Credentials بنطاق موقعك (HTTP referrers). المفتاح ليس سراً، والحماية الفعلية هي القواعد.

## بنية البيانات
مستند واحد لكل مستخدم: `users/{uid}` فيه: favs, qbm, afav, cfg (الإعدادات والصورة الرمزية والاسم), lq, khm (السور المكتملة في الختمة), kc (عدد الختمات), ts، و qprog اختيارياً (تقدّم التلاوة، يبقى محلياً ما لم يفعّل المستخدم مزامنته).

## ملاحظات
- التطبيق يعمل بدون إنترنت لمن سجّل دخوله سابقاً (زر «المتابعة بدون اتصال»). بوابة الدخول في المتصفح لا تمنع من يعدّل الكود محلياً، لكن بيانات السحابة محمية بالقواعد.
- Analytics مفعّل في الكود إن كان مدعوماً؛ احذف سطر `firebase-analytics.js` من `index.html` إن لم تردّه.

## اسم التطبيق في رسالة البريد وشاشة جوجل (project-717930…)
هذا الاسم يأتي من إعدادات Firebase وليس من كود التطبيق:
1. **Project settings > General > Public-facing name**: اكتب «أحاديث النبي» ثم احفظ (يغيّر الاسم الظاهر في رسائل البريد).
2. **Authentication > Templates > Password reset**: اضغط على القلم، وعدّل **Sender name** و**Subject** و**Message**، واختر اللغة العربية، ثم احفظ.
3. شاشة جوجل: Google Cloud Console > **APIs & Services > OAuth consent screen**: غيّر **App name** إلى «أحاديث النبي» وأضف الشعار.

## الاستوديو
مشاريع الاستوديو (الفيديو والصور) تُحفظ على جهاز المستخدم فقط داخل IndexedDB ولا تُرفع إلى Firebase.
