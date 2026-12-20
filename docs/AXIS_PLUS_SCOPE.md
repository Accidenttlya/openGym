# AXIS Plus — implementation scope

> Product: AXIS Plus  
> Tagline: THE SCIENCE OF STRENGTH. / Train Smarter. Become Stronger.  
> Upstream: DuarteSantos8/openGym  
> Working branch: axis-plus  
> Baseline: openGym 1.4.7

## Project rules

- Keep `main` untouched; all AXIS Plus work happens on `axis-plus`.
- Treat the supplied AXIS Plus handoff checklist as the product specification.
- Reuse the existing React 19 + Vite + Capacitor Android codebase and its workout logic; do not rebuild the app from scratch.
- Preserve useful upstream training features while removing the features explicitly excluded in the handoff.
- Keep the app usable offline and store training data locally on the device.
- Do not add cloud accounts, AI coaching, multi-device sync, or server requirements to the standalone APK.
- Keep all changes reviewable and make small commits with clear messages.

## Product identity

- App name: AXIS Plus
- Brand line: THE SCIENCE OF STRENGTH.
- Supporting line: Train Smarter. Become Stronger.
- Replace openGym visual identity with the AXIS mark and AXIS Plus naming.
- Launch sequence: top-down spotlight beam, AXIS mark fade-in, approximately 3 seconds, skippable; no particles, ripples, or pointer-follow effects.
- First frame must use the selected theme.
- Themes: default monochrome, AXIS green, white, black, pink, blue, orange, purple, red.
- Theme changes apply immediately and persist locally.
- All numeric entry controls use wheel/stepper-style selection rather than free typing wherever specified in the handoff.

## Keep

- Weekly plans: create, edit, delete, duplicate, reorder; add/remove exercises; assign weekdays; editable PPL starter plan.
- Exercise library: search, muscle/equipment filters, exercise details, animation, target muscles, instructions.
- Set types, custom exercises, previous-session weight prefill, rest timer, PR detection, unilateral tracking, exercise substitutions, live volume.
- Progression tracking, estimated 1RM, muscle map, annual activity heatmap, bodyweight and measurements, structural balance.
- Workout check-in, reminders, weekly recap, weakness radar, recovery status, plan review, substitute-exercise comparison.
- Workout receipt at session end and post-workout stretching flow.

## Remove from the standalone AXIS Plus product

- Onboarding plans, planned deload feature, RIR/RPE, plate calculator, multiple gyms, progress photos, health-data sync, AI coach, import/export, calendar sync, trainer features, watch integrations, seasonal themes, module toggles, and multi-device sync.
- A planned deload is user-managed by changing exercises, sets, or loads manually.

## Interaction and copy requirements

- Home exercise rows are fully tappable and open exercise details.
- Keep copy short and functional; avoid generic assistant-style filler.
- Empty-week copy: “本周尚未记录训练”.
- Workout receipt includes date, plan, exercises, sets, loads, total volume, workout count (month/week/lifetime), and streaks.
- Post-workout stretch list depends on pull/push/legs; users can check items, adjust duration, run a countdown, skip, or save.
- Modal layout must respect phone safe areas; action buttons remain fixed at the bottom.
- Numeric values use wheel-style controls where required.

## Legal and asset constraints — do not bypass

- The upstream code is GNU AGPL-3.0. Preserve the license and required notices; do not replace them with a one-line attribution.
- The upstream NOTICE states that exercise stills/animations are separately licensed by Gym visual and are not covered by AGPL. A non-commercial fork may retain the unmodified 180 px media with the required notice; other use requires a separate license from Gym visual.
- Do not enlarge, modify, extract, redistribute separately, or use the exercise media outside the permitted scope.
- Review all other third-party notices before producing a distributable APK.

## Build baseline

- Frontend: React 19 + Vite.
- Android packaging: Capacitor 8 with the existing native Android project under `frontend/android`.
- Existing mobile build script: `npm run build:mobile` from `frontend/`.
- A successful source edit is not the same as a verified APK. APK delivery requires a real Android build and installation test.

## Milestones

1. Establish this branch and preserve upstream main. (Done)
2. Audit current navigation, state, mobile build, assets, and license constraints. (In progress)
3. Apply AXIS Plus app identity, logo, launch screen, and theme system.
4. Remove excluded modules from the standalone build without breaking retained training flows.
5. Implement/adjust workout receipt, stretch flow, reminders, and statistics.
6. Run type checks, tests, Android build, and device-level acceptance checks.
