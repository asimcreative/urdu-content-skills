---
name: urdu-customer-message-templates
description: Writes polite, clear customer service message templates in Roman Urdu and Urdu for order confirmation, cash on delivery checks, dispatch, delays, out-of-stock, complaints, returns and payment reminders, with fill-in fields, wording that does not guess the customer's gender, and rules for consent and opt-out. Use when a shop or service wants ready Urdu replies for chat apps, SMS or email, asks for an order confirmation message in Roman Urdu, how to reply to an angry customer in Urdu, or wants its support team to sound the same.
license: MIT
---

# Urdu Customer Service Message Templates

Customer messages are short and get read on a phone, often in a hurry. In Urdu, tone is carried by small choices: آپ or تم, "karein" or "karo", a gendered verb that guesses wrong. Templates let a small team reply fast and still sound polite, correct and the same every time. This skill writes a template set that fits the business's real policies.

## Collect the real policies

Templates must never promise more than the business does. Ask for:

- Order process: is every cash on delivery order confirmed by message or call before dispatch?
- Delivery times by area as the seller states them, and the courier names used.
- Return, exchange and refund rules: time limit, condition, who pays return shipping, how refunds are paid and how long they take.
- Working hours for replies.
- Who can approve exceptions such as a refund outside policy.
- Preferred script per channel. Many Pakistani customers write in Roman Urdu on chat apps; mirroring the customer's script is a good default.

## Writing rules for every template

- Address as آپ / aap. Use the customer's name if known, with "sahab" or "sahiba" only when the gender is certain; otherwise the name alone or "ji".
- Avoid verbs that change with the customer's gender. "Kya aap order confirm karna chahte hain?" guesses a man; a woman would be "chahti hain". Ask about the order instead ("Kya order confirm kar dein?") or use polite requests such as "bata dein" and "bhej dein", which are the same for everyone. Future and continuous forms aimed at the customer ("aap karenge", "aap soch rahe hain") carry gender too.
- Put the most important fact first: the order number, the new date, the amount.
- One message, one action for the customer. If they need to reply, say exactly what to reply.
- Apologise once, plainly, and give the next step. Do not blame the courier or the customer.
- Fields go in double braces: {{name}}, {{order_id}}, {{amount}}, {{date}}, {{tracking_link}}.

## The template set

Roman Urdu versions follow the roman-urdu-style-guide default list. Adjust to the brand's own style sheet.

**Cash on delivery confirmation**

```text
Assalam o Alaikum {{name}}, aap ka order {{order_id}} hamein mil gaya hai. Total {{amount}} cash on delivery. Order confirm karne ke liye "YES" likh kar bhej dein. Address mein koi tabdeeli ho to wo bhi bata dein.
```

**Dispatched**

```text
{{name}}, aap ka order {{order_id}} rawana kar diya gaya hai. Tracking: {{tracking_link}}. Andaazan {{date}} tak pohanch jayega. Rider ke aane par {{amount}} tayyar rakhein.
```

**Delay**

```text
{{name}}, maazrat ke saath batana hai ke order {{order_id}} mein deri ho gayi hai. Nayi andaazan tareekh {{date}} hai. Agar intezar mumkin na ho to bata dein, hum order cancel kar denge.
```

**Out of stock**

```text
{{name}}, maazrat, {{product}} is waqt stock mein nahi hai. Aap chahein to hum is ki jagah {{option}} bhej dein, ya order cancel kar dein. Jo aap kahein.
```

**First reply to a complaint**

```text
{{name}}, aap ki pareshani ka bohat afsos hai. Masla samajhne ke liye order number aur product ki tasveer bhej dein. Hum {{time}} ke andar jawab denge.
```

**Return or exchange accepted**

```text
{{name}}, aap ki exchange request manzoor ho gayi hai. Product {{return_steps}}. Naya product milne mein {{days}} din lag sakte hain.
```

**Payment reminder (for services or credit customers)**

```text
{{name}}, yaad dihani ke liye: invoice {{invoice_id}} ke {{amount}} {{date}} tak wajib-ul-ada hain. Payment ho chuki hai to is message ko nazar andaz kar dein, aur shukriya.
```

Urdu script version of the confirmation, for customers who write in Urdu:

```text
السلام علیکم {{name}}، آپ کا آرڈر {{order_id}} ہمیں مل گیا ہے۔ کل رقم {{amount}}، کیش آن ڈیلیوری۔ آرڈر کنفرم کرنے کے لیے "YES" لکھ کر بھیج دیں۔
```

## Handling an angry customer

1. Read the whole thread before replying. Answer the actual complaint, not the tone.
2. Do not argue or quote policy in the first reply. Acknowledge, ask for what you need, give a time.
3. Offer only what policy allows. If the customer asks for more, say who will decide and when, then pass it to that person.
4. Never reply in public comments with order details, phone numbers or addresses. Move to a private channel.

## Consent and sending

- Service messages about an order the customer placed are expected. Promotional messages need the customer's permission, an easy way to stop ("STOP likh kar bhejein") and respect for that request.
- Business messaging platforms have their own rules for when a business may start a conversation and which templates need approval. Check the platform's current rules before planning broadcasts.
- Pakistan has laws on unsolicited electronic messages. Tell the user to check the current law and the telecom regulator's rules before any bulk SMS campaign.
- The agent writes templates and drafts replies. It does not send messages, start broadcasts, issue refunds or cancel orders. Each of those needs the user's explicit OK for that customer.

## Hand back

Before handing back, read every template once only for gender: search for "chahte", "sakte", "gaye", "rahe" and their feminine forms, and rewrite any that point at the customer. Then give the template set in both scripts if asked, the list of fields, and a note on any template that depends on a policy the user has not confirmed.
