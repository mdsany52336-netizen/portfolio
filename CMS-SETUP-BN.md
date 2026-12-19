# Portfolio CMS — Setup & Use (Bangla)

## এই প্যাকেজে কী আছে
- Supabase Email/Password Admin Login
- Overview ও ৯ ধরনের Content-এর আলাদা ফিল্ড
- Draft / Publish / Unpublish / Edit / Delete
- Website Settings-এর সহজ Profile, Contact ও Social Links ফর্ম
- Media Library: Upload, Preview, Open, Replace ও Delete
- FAQ Management এবং Visitor Comments moderation
- Public pages-এ published CMS content দেখানোর integration

## গুরুত্বপূর্ণ নিরাপত্তা নোট
- Frontend-এ শুধু Supabase publishable/anon key ব্যবহার করা হয়েছে। `service_role` key কখনো HTML/JS-এ দেবেন না।
- `portfolio-media` bucket-টি আপনার পরীক্ষায় Public করা হয়েছে। Public bucket-এর ফাইল URL জানা থাকলে যে কেউ ফাইল দেখতে পারবে। Upload/Update/Delete অবশ্যই Admin Storage RLS policy দ্বারা সীমাবদ্ধ রাখতে হবে।
- Admin email allow-list হলো `mdsany52336@gmail.com`; Supabase Auth-এও একই admin account থাকতে হবে।
- SQL migration স্বয়ংক্রিয়ভাবে চালানো হয়নি। বিদ্যমান RLS policy না বুঝে migration চালাবেন না; migration policy drop/recreate করে।

## GitHub-এ বসানোর নিয়ম
1. আপনার বর্তমান GitHub repository-র একটি backup রাখুন।
2. ZIP Extract করে `portfolio-main`-এর ফাইলগুলো repository root-এ কপি করুন।
3. পুরোনো `assets` বা project image ফাইল overwrite করার আগে backup নিশ্চিত করুন।
4. GitHub-এ commit/push করার পর GitHub Pages deploy সম্পন্ন হওয়া পর্যন্ত অপেক্ষা করুন।
5. Live `admin.html` খুলে Admin Login করুন।

## Website Settings
Website Settings-এ Profile & About, Contact এবং Social Links ফর্ম আছে। Save করলে `portfolio_site_settings`-এ `profile`, `contact`, `social` key upsert হয়। Public integration বর্তমানে `profile.name`, `profile.profile_photo`, `contact.email`, `contact.whatsapp` ব্যবহার করে; অন্য fields database-এ সংরক্ষিত থাকবে, কিন্তু সবগুলো public template-এ স্বয়ংক্রিয়ভাবে বসানো হয়নি।

## Media Library
- Upload করা ফাইল `portfolio-media` bucket-এর root-এ যায়।
- Replace প্রথমে নতুন ফাইল upload করে, তারপর `portfolio_content.image_url`, `media_urls` এবং `portfolio_site_settings`-এ মিলে যাওয়া পুরোনো URL/path বদলায়; শেষে পুরোনো ফাইল remove করে।
- Delete কোনো `portfolio_content` record-এ ব্যবহৃত ফাইল হলে আটকে দেয়। Settings-এর nested references-ও Replace-এ update হয়।
- Nested folders / 100-এর বেশি ফাইলের pagination এখনো সমর্থিত নয়।

## সীমাবদ্ধতা ও সতর্কতা
- এই প্যাকেজে browser automation দিয়ে আপনার live Supabase account-এ সব write-path পরীক্ষা করা হয়নি। Local JavaScript syntax check করা হয়েছে; আপনার পূর্ববর্তী session-এ Login, Content CRUD, Publish, public display, upload এবং public file open সফল হয়েছে।
- Public CMS records বিদ্যমান static portfolio content-এর পরে “More Information” section হিসেবে যুক্ত হয়; সব static section স্বয়ংক্রিয়ভাবে replace করে না। এটি ইচ্ছাকৃত fallback, যাতে পুরোনো portfolio content হারিয়ে না যায়।
- About/Experience/Education/Project ইত্যাদির CMS details public page-এ generic card আকারে দেখায়; সম্পূর্ণ custom detail page generator নেই।
- Website Settings write permission আপনার `portfolio_site_settings` RLS policy-তে admin upsert/update অনুমোদিত থাকতে হবে। Save error হলে policy error message দেখাবে; অন্ধভাবে policy পরিবর্তন করবেন না।
- FAQ/Comments-এর public submission/display বিদ্যমান site integration-এর ওপর নির্ভরশীল।

## ব্যবহার করার আগে
- প্রথমে staging/backup repository-তে পরীক্ষা করুন।
- নতুন Content draft অবস্থায় তৈরি করে preview করুন; সব তথ্য যাচাই না করে Publish করবেন না।
- Media Library-তে গুরুত্বপূর্ণ logo/image delete বা replace করার আগে কোন content ব্যবহার করছে যাচাই করুন।
