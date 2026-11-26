# Mera Transporter – Rider App

यह Firebase-ready starter app है। इसमें Phone OTP login, Rider dashboard, Admin booking creation/assignment, Rider द्वारा Available Booking accept करना, live Firestore updates, status updates और delivered-fare total शामिल हैं।

## अभी क्या काम करेगा?
- Admin की बनाई Assigned Booking केवल उसी Rider को दिखेगी।
- `Available` Booking सभी logged-in Riders को दिखेगी ताकि कोई एक Rider उसे accept कर सके।
- Accept करने के लिए Firestore transaction है, इसलिए दो Riders एक ही Booking को एक साथ सफलतापूर्वक claim नहीं कर पाएँगे।
- Rider अपने assigned orders का status बदल सकता है।
- Admin सभी Bookings देख सकता है और Rider को assign कर सकता है।

## Firebase Setup (एक बार करना होगा)
1. https://console.firebase.google.com/ पर नया Firebase project बनाएं।
2. Project में Web App जोड़ें और Firebase की config कॉपी करें।
3. Authentication → Sign-in method → Phone को Enable करें।
4. Authentication → Settings → Authorized domains में अपनी hosting domain जोड़ें। Local testing के लिए `localhost` जोड़ें।
5. Firestore Database बनाएं।
6. `index.html` में `firebaseConfig` के placeholder values को अपनी असली Firebase config से बदलें।
7. Firestore → Rules में `firestore.rules` का पूरा content Publish करें।
8. `index.html` को Firebase Hosting या किसी HTTPS hosting पर publish करें। Phone OTP के लिए HTTPS/authorized domain जरूरी है।

## पहला Admin कैसे बनाएं?
1. App में अपने मोबाइल नंबर से पहली बार OTP login करें।
2. Firestore → `users` collection → अपने login UID वाले document को खोलें।
3. `role` field को `rider` से बदलकर `admin` करें।
4. App से logout करके फिर login करें। अब Admin Panel खुलेगा।

**सुरक्षा:** Admin role केवल Firebase Console से भरोसेमंद owner द्वारा बदलें। किसी user को app के जरिए अपना role admin बनाने की अनुमति नहीं है।

## Rider का नाम और वाहन कैसे सेट करें?
पहली बार login पर `users/{uid}` document बनता है। Firebase Console में उस document में `name` और `vehicle` fields बदल सकते हैं। Rider profile directory में नाम/फोन publish होता है।

## जरूरी सीमाएँ / अगला काम
- यह starter version है; इसमें अभी payment gateway, GPS live tracking, push notifications, image/document upload और route navigation नहीं हैं।
- Earnings अभी Delivered Bookings के Fare का total है; यह payout/commission ledger नहीं है।
- Admin panel अभी इसी HTML में role-based section के रूप में है।
- Firestore query/index संबंधी prompt आए तो Firebase Console में सुझाया गया index बनाएं।
- वास्तविक customer data इस्तेमाल करने से पहले अपने Firebase project की billing, phone OTP quota, security rules और privacy notice जांचें।

## Files
- `index.html` — Rider + Admin app
- `firestore.rules` — Firestore access rules
