---
name: burmese-localization
description: Localize this project into Burmese (Myanmar language) or maintain its English and Burmese interface. Use for Burmese translations, bilingual UI copy, locale switching, localized search, and Burmese text presentation in Property Portal.
---

# Burmese localization

Use natural, readable Burmese for people browsing and managing properties in Myanmar. Preserve the meaning and function of the English interface. Keep the user's requested scope and language choices.

## Work with the project

- For interface changes, inspect `frontend/src/i18n.jsx` and the relevant component first. Use the existing language context and translation keys. Add both the label and its Burmese equivalent when introducing UI text.
- Keep stored values, API fields, route segments, IDs, enum values, prices and database content stable. Translate their displayed labels. For example, the stored status `pending` displays as စစ်ဆေးဆဲ.
- Use Unicode Burmese text. Preserve names, addresses, URLs and user entered content unless the user requests translation. The sample content helper in `frontend/src/localizedProperty.js` translates unchanged seed text; retain this distinction when editing listings.
- Keep English and Burmese versions of the same action consistent across navigation, forms, notices, empty states and dashboards. Use complete Burmese phrases where English word order would sound unnatural.
- Keep the language switch available across screens and preserve the selected language between visits. Set the document language to `en` or `my` as appropriate.
- For search, match the stored English terms and known Burmese display names where available. Leave the underlying filter values unchanged. Avoid guessing translations of arbitrary user content.
- Check layout with longer Burmese labels and use a font with Myanmar glyph coverage. Avoid tight letter spacing or clipping combining marks. Preserve accessible labels and keyboard navigation.

## Terminology

For property vocabulary and location examples, consult [references/property-terms.md](references/property-terms.md) when translating new labels or sample listings. Reuse existing project translations where they fit the context.

## Review

Inspect the affected screens and check that switching languages preserves the current page, form values and selected filters. Look for untranslated buttons, placeholders, messages and accessible labels. Confirm that custom listing text remains intact. Use the project's build command when verification is requested or appropriate for the change, and report any untranslated content that remains.
