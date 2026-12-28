# TutorHub

TutorHub is a campus app where students find, book and check in to peer tutoring sessions.

## Screenshots
<img src="screenshots/login.png" width="200">
<img src="screenshots/sessions.png" width="200">
<img src="screenshots/booking.png" width="200">
<img src="screenshots/mybookings.png" width="200">
<img src="screenshots/profile.png" width="200">

## Features
- Register, log in and log out
- Browse, search and filter tutoring sessions
- Book a session and cancel it
- Warning and "Conflict" label when two sessions overlap
- Check in within 200 m of the room
- Session reminder
- Profile photo from the library or camera

## Tools
| Tool | What it does here |
|---|---|
| Expo + TypeScript (strict) | Builds the app |
| React Navigation | Stack and bottom tabs |
| Zustand | Search text, category, photo address, reminder ids |
| TanStack Query | Loads and changes sessions and bookings |
| Supabase | Database and accounts |
| AsyncStorage | Keeps data after restart |
| expo-image-picker | Profile photo |
| expo-location | Check-in position |
| expo-notifications | Reminder |
| Jest + Testing Library | Tests |
| EAS Build | Android APK |

## Navigation (React Navigation)
- Signed out: Login, Register
- Signed in: tabs (Sessions, My Bookings, Profile), then SessionDetails and BookSession (modal)
- Params: `SessionDetails: { sessionId: number }`, `BookSession: { sessionId: number }`

## Where state lives and why
- Zustand: filter and photo, because they are phone settings shared by screens and kept after restart
- TanStack Query: sessions and bookings, because they come from the server
- AuthContext: the signed-in session, because the whole app depends on it
- Component state: form inputs, because only one screen needs them

## Conflict rule
Two sessions conflict when they are on the same day and each starts before the other ends.
Touching times (13:00-14:30 and 14:30-16:00) do not conflict.

## My enhancements (F22)
1. Dark mode with a ThemeContext and a switch on Profile.
2. My Bookings grouped by day in weekday order.

## Run the app
1. `npm install`
2. Copy `.env.example` to `.env` and fill in the two values
3. Run `supabase/schema.sql` in the Supabase SQL editor
4. npx expo start (or npx expo start --tunnel)

Demo account: tutorhub.demo@example.com / Demo12345

## Tests
`npm test` and `npx tsc --noEmit`

## Debugging story
- Reproduce: Tapped Remind me; after the notification rang, the button still said Cancel reminder.
- Locate: `useBookingActions.ts` saved the reminder ID but never removed it after it rang.
- Explain: The button only checked whether an ID was saved.
- Fix: The app now checks whether the reminder is still pending and removes the ID if not.

## Preview build
https://expo.dev/accounts/juvelynvi/projects/tutorhub/builds/c9b4c42f-3167-4747-81db-5aafe222179b

## Author
Juvelyn Virtudes, IT3R2

