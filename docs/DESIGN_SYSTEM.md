# Design system

Working title ANATOMY AI; editable logo `public/icon.svg`. No final branding commitment.

Typography: Manrope headings, DM Sans interface; system fallback, Arabic system font support. Headings 20–24px, body 12–14px, secondary metadata 10–11px. Desktop chrome is compact; mobile touch controls are expanded. Font size scaling and a dedicated Arabic font remain improvements.

Spacing: 4/8/12/16/20/24/32px. Radius: 6px small chips, 9–10px controls, 12–14px cards, 20px sheets. Surfaces: background #101719, panel #192123, raised #20292b; outline #303a3b. Text #e5ebeb, secondary #a0afaf, accent #8de1cd. Light mode uses #eef1ed/#fafbf8/#e7ece6 with dark green accent #226b57.

Anatomical system colors are semantic but always paired with names and icons; selected mesh uses mint. Source-realistic textures are absent, so colors should not imply actual tissue appearance. Shadows are limited to floating tools, glass panels and modal separation. No decorative imagery competes with the body.

Desktop: narrow navigation rail, system tree, central model and right structure/assistant panel. Phone: scene, bottom navigation, explicit system sheet and structure sheet. Dark and light use the same hierarchy. RTL reverses the interface; anatomical world coordinates remain unchanged.

States: visible system row has border/fill and eye icon; hidden has eye-off; selected model highlights; disabled history controls indicate unavailable operations. Focus rings, labelled buttons, modal focus cycling and Escape are provided. The search offers keyboard selection as an alternative to canvas picking. Full VoiceOver/TalkBack validation remains pending.

Visual QA covers desktop, mobile 390×844 iframe, light mode and Arabic RTL. Screenshots preserve the actual CPU compatibility render used by the test browser. Fine mesh smoothness is assessed separately from UI quality.
