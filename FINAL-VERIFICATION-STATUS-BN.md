# Final Verification Status (Bangla)

## কোড-স্তরের পরীক্ষা
- Admin inline JavaScript: `node --check` সফল।
- Website Settings: typed Profile/About, Contact এবং Social Links form যোগ করা হয়েছে; existing JSON storage schema-ই ব্যবহার করে।
- Media Library: image preview, safe replace reference update এবং content-referenced file delete guard যোগ করা হয়েছে।
- Existing HTML pages/assets রাখা হয়েছে; কোনো Supabase SQL migration চালানো হয়নি।

## ব্যবহারকারীর পূর্ববর্তী session-এ দেখা/পরীক্ষিত
- Admin login সফল।
- Content create, edit, publish/unpublish এবং delete সফল।
- Published test project public Projects page-এ দেখা গেছে; পরে unpublish/delete করা হয়েছে।
- Media upload সফল; bucket public করার পর media open সফল।
- FAQ এবং Visitor Comments list খুলেছে; বিদ্যমান FAQ/comment দেখা গেছে।

## এখনো live account-এ স্বাধীনভাবে যাচাই করা হয়নি
- নতুন typed Website Settings form-এর save/read; আপনার `portfolio_site_settings` RLS permission-এর ওপর নির্ভরশীল।
- নতুন safe Media Replace flow এবং referenced-file Delete guard।
- সব category-র real data public output এবং সব public templates-এ settings propagation।
- Browser/device-specific visual regression এবং GitHub Pages deploy।

## Deployment recommendation
- সরাসরি বর্তমান live files overwrite করার আগে repository backup নিন।
- `SUPABASE-CMS-SECURITY-MIGRATION.sql` নিজে থেকে চালাবেন না; এটি policy drop/recreate করে এবং এই package-এর জন্য বাধ্যতামূলক নয় যদি existing policies যথেষ্ট হয়।
- `portfolio-media` bucket বর্তমানে public হলে এর file URLs publicly readable; sensitive documents এখানে রাখবেন না।
