# تشغيل ZRT بأمان

مساعد ZRT يستخدم خادماً وسيطاً حتى لا يظهر مفتاح مزود الذكاء الاصطناعي داخل تطبيق الهاتف أو JavaScript.

## التشغيل

```bash
export ZRT_API_KEY="ضع المفتاح في متغير بيئة على الخادم فقط"
export ZRT_MODEL="llama-3.3-70b-versatile"
node zrt-server.mjs
```

ثم افتح `http://localhost:8787`. لا تضع المفتاح داخل `index.html` أو `localStorage` أو ملف ZIP الموزع.

يمكن تغيير المزود المتوافق مع OpenAI عبر:

```bash
export ZRT_API_URL="https://api.groq.com/openai/v1/chat/completions"
```

إذا لم يعمل الخادم، يبقى زر «اقتراح سريع» داخل التطبيق متاحاً محلياً دون اتصال، لكنه يقدم قواعد تحرير محدودة بدلاً من الذكاء الاصطناعي الكامل.
