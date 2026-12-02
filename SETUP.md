# BAGIRA – הקמת האפליקציה (פעם אחת)

האפליקציה היא אתר סטטי (GitHub Pages) שמדבר עם מסד נתונים חי ב-Firebase. אין צורך בחשבון Claude.

## 1. פרויקט Firebase (בחינם)
1. נכנסים ל-https://console.firebase.google.com ← **Add project** (שם: `bagira`, בלי Analytics).
2. **Build ← Firestore Database ← Create database**: מצב Production, אזור `me-west1` (תל אביב) או `eur3`.
3. **Build ← Authentication ← Get started ← Sign-in method ← Email/Password ← Enable.**
4. **Authentication ← Users ← Add user** (פעמיים):
   - אימייל `team@bagira.app` + סיסמה = **קוד הגישה** שתמסור לצוות (לפחות 6 תווים).
   - האימייל שלך + סיסמה משלך = **חשבון המפתח**.
5. **Project settings (גלגל שיניים) ← Your apps ← Web (`</>`)** ← רושמים אפליקציה ← מעתיקים את `apiKey`, `projectId`, `appId`.

## 2. הגדרות בקוד
- `firebase-config.js`: ממלאים `apiKey`, `projectId`, `appId` (ב-`authDomain` את `projectId`) ואת `BAGIRA_ADMIN_EMAIL` (האימייל שלך).
- `firestore.rules`: מחליפים `PASTE_YOUR_EMAIL` באימייל שלך, ואז ב-Firebase: **Firestore ← Rules** ← מדביקים ← **Publish**.

## 3. פרסום ב-GitHub Pages
Repo ← **Settings ← Pages ← Source: Deploy from branch ← `main` / root ← Save.**
הכתובת: `https://<משתמש>.github.io/bagira-dashboard/`

## 4. העברת הנתונים מהדשבורד הישן
1. פותחים את דשבורד הפיתוח ב-Claude עם `#export` בסוף הכתובת ← "בחר הכל" ← מעתיקים.
2. פותחים `<הכתובת>/admin.html` ← "כניסת מפתח" ← מדביקים ← **ייבוא**.

## 5. התקנה אצל המשתמשים
- אנדרואיד (Chrome): ⋮ ← **התקן אפליקציה**.
- אייפון (Safari): שיתוף ← **הוסף למסך הבית**.
- מחשב (Chrome/Edge): סמל ההתקנה בשורת הכתובת.
בפעם הראשונה מזינים את קוד הגישה.

## הרשאות
- צוות (קוד גישה): קורא וכותב נתונים, לא משנה הגדרות תצוגה (`cfg`).
- מפתח: הכל, כולל הגדרות תצוגה.
- שינוי קוד/עיצוב: רק דרך ה-repo (עדכון קבצים ב-GitHub).
