# رفع المشروع إلى GitHub (مستودع خاص — برايم فايبر)

المشروع جاهز محلياً (تم `git init` و first commit). لرفعه كمستودع **خاص** على GitHub:

## 1. إنشاء المستودع على GitHub

1. ادخل إلى **https://github.com/new**
2. **Repository name:** `prime-fiber` (أو أي اسم تفضله مثل `primefiber-website`)
3. **Description:** موقع برايم فايبر — إنترنت فايبر بسرعات ثابتة
4. اختر **Private**
5. **لا** تضف README أو .gitignore أو License (موجودة بالفعل في المشروع)
6. اضغط **Create repository**

## 2. ربط المشروع المحلي ورفعه

من السيرفر (أو من جهازك إذا نسخت المشروع):

```bash
cd /var/www/primefiber.co.il

# استبدل YOUR_USERNAME باسم مستخدمك في GitHub
git remote add origin https://github.com/YOUR_USERNAME/prime-fiber.git

# أو باستخدام SSH إن كان مفعّلاً:
# git remote add origin git@github.com:YOUR_USERNAME/prime-fiber.git

git push -u origin main
```

سيُطلب منك اسم المستخدم وكلمة المرور (أو Personal Access Token بدل كلمة المرور).

## ملاحظة أمان

- ملف **`api/telegram_secret.php`** (يحتوي توكن البوت و chat_id) **غير مرفوع** لأنه مضاف في `.gitignore`.
- بعد استنساخ المشروع على سيرفر جديد، أنشئ هذا الملف يدوياً في `api/telegram_secret.php` وضع فيه التوكن و قائمة الـ chat_id.
