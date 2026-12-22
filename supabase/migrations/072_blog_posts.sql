-- 072_blog_posts.sql — public blog, written from Super Admin.
-- Visitors can read published posts only. All writes go through the
-- Super Admin API with the service role.
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS blog_posts_read_published ON public.blog_posts;
CREATE POLICY blog_posts_read_published ON public.blog_posts
  FOR SELECT TO anon, authenticated USING (published);

REVOKE ALL ON public.blog_posts FROM anon, authenticated;
GRANT SELECT ON public.blog_posts TO anon, authenticated;
GRANT ALL ON public.blog_posts TO service_role;

INSERT INTO public.blog_posts (slug, title, description, body, published, published_at)
VALUES ($t$whatsapp-api-pricing-india-2026$t$, $t$WhatsApp API Pricing in India: What Changed in October 2026$t$, $t$Meta now charges for service replies after 1,000 free messages a month. Current India rates and how to keep your bill under control.$t$, $t$Meta bills WhatsApp Business Platform messages separately from your software plan. From 1 October 2026, replies sent inside the 24-hour customer service window are no longer unlimited and free.

## Meta's India rates

- Marketing template: about ₹0.86 per delivered message
- Utility and authentication template: about ₹0.115
- Service reply: ₹0.115 after the free allowance

Rates are before GST and Meta can change them.

## What is still free

- The first 1,000 service messages every month for each business phone number. Unused messages do not carry over.
- Messages sent inside the free entry point window that opens from a click-to-WhatsApp ad.

## An example

A business that sends 3,000 service replies in a month from one number pays for 2,000 of them. At ₹0.115 each, that is ₹230 before GST.

## How to keep the bill under control

- Answer in one complete message instead of five short ones.
- Send marketing templates only to people who asked to hear from you.
- Check whether your provider adds a markup on Meta's rates.

Check Meta's [official pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/) before you budget.$t$, TRUE, '2026-12-23T00:00:00+05:30')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.blog_posts (slug, title, description, body, published, published_at)
VALUES ($t$whatsapp-business-app-vs-crm$t$, $t$WhatsApp Business App or WhatsApp CRM: Which Do You Need?$t$, $t$A simple way to decide whether the free app is enough or your team needs a shared inbox, sales pipeline and follow-ups.$t$, $t$Many businesses start on the free WhatsApp Business app, and for a while it is enough. The trouble begins when enquiries grow and more than one person has to answer them.

## The app is enough if

- One or two people handle every chat.
- You can remember who needs a follow-up.
- Enquiries rarely arrive faster than you can answer.

## You need a CRM if

- Several people reply from the same number.
- Leads get buried under other chats.
- Nobody knows who promised to call back.
- You want to see how many enquiries became customers.

## What changes with a CRM

A WhatsApp CRM uses the official Business API. Your team works in one shared inbox, each lead has a status and an owner, and follow-ups do not depend on memory.

## Before you move

The number you connect should not be active on the WhatsApp app. Many businesses use a new SIM for this.$t$, TRUE, '2026-12-23T00:00:00+05:30')
ON CONFLICT (slug) DO NOTHING;

