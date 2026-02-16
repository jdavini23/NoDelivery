# NoDelivery - UI Development Plan

## Overview
This document lists every screen, modal, and UI state required for the NoDelivery MVP. Organized by user journey flow.

**Total Screens: 42**

---

# SECTION 1: ONBOARDING FLOW (First Launch)

## Screen 1.1: Welcome Screen
**Purpose:** Introduce the app and set expectations  
**What it shows:**
- App logo
- Headline: "Welcome to NoDelivery 👋"
- Three bullet points of what user will do: save money, break habit, build streak
- Subtext: "This is a 60-second setup. Let's go."
- Single continue button

**User actions:**
- Tap "Continue" to proceed to next screen
- No back button (first screen)

---

## Screen 1.2: Usage Frequency Selector
**Purpose:** Understand user's current delivery ordering frequency  
**What it shows:**
- Question: "How often do you order delivery?"
- Five radio button options:
  - Multiple times per day
  - Once per day
  - 4-6 times per week (default selected)
  - 2-3 times per week
  - Once per week or less
- Help text: "This is just to show you how much you'll save"
- Progress indicator: Step 1 of 6

**User actions:**
- Select one option (radio button)
- Tap "Next" button to continue
- Tap back arrow to return to welcome (optional)

---

## Screen 1.3: Average Order Cost Selector
**Purpose:** Calculate potential savings based on user's typical spending  
**What it shows:**
- Question: "What do you usually spend per order?"
- Slider from $8 to $30 with current value displayed large in center
- Four quick-tap buttons below slider: $10, $15 (default), $20, $25
- Real-time calculation displayed: "Your yearly spending: $3,900" (updates as they adjust)
- Subtext: "Based on 5x/week at $15/order"
- Progress indicator: Step 2 of 6

**User actions:**
- Drag slider to select amount
- Tap quick-amount buttons to jump to preset value
- Tap "Next" to continue
- Tap back arrow to return to previous screen

---

## Screen 1.4: Goal Selection
**Purpose:** Capture user's motivation for quitting delivery  
**What it shows:**
- Question: "Why are you quitting delivery?"
- Subtext: "Select all that apply"
- Six checkboxes:
  - Saving money (checked by default)
  - Eating healthier
  - Losing weight
  - Breaking bad habits
  - Reducing waste
  - Other (with text input field that appears if checked)
- Help text: "We'll remind you of this when you're tempted"
- Progress indicator: Step 3 of 6

**User actions:**
- Check/uncheck multiple options
- If "Other" is selected, text field appears for custom reason
- Tap "Next" to continue (requires at least one selection)
- Tap back arrow to return to previous screen

---

## Screen 1.5: Notification Permission Request
**Purpose:** Get permission for daily check-ins and reminders  
**What it shows:**
- Title: "Stay on track with reminders"
- Three bullet points explaining what notifications will be sent:
  - Daily check-in reminders (9pm)
  - Meal prep reminders (Sunday 4pm)
  - Encouragement when you're tempted
- Explicit statement: "We will NOT spam you"
- Visual: Small preview of what notification looks like
- Progress indicator: Step 4 of 6

**User actions:**
- Tap "Enable Notifications" → triggers OS permission dialog
- Tap "Skip for now" → proceeds without notifications (suboptimal)
- Tap back arrow to return to previous screen

---

## Screen 1.6: Last Order Date Picker
**Purpose:** Set starting point for streak calculation  
**What it shows:**
- Question: "When did you last order delivery?"
- Four quick-select buttons:
  - Today
  - Yesterday
  - 2 days ago
  - 3+ days ago (opens date picker)
- Subtext: "Be honest - we're building trust here"
- If they select "3+ days ago", a calendar date picker appears
- Progress indicator: Step 5 of 6

**User actions:**
- Tap one of the quick buttons
- If "3+ days ago", select date from calendar picker
- Tap "Start My Streak" button to continue
- Tap back arrow to return to previous screen

---

## Screen 1.7: Free Trial Offer
**Purpose:** Convert user to 7-day Pro trial  
**What it shows:**
- Celebration icon/graphic
- Title: "🎉 You're starting with 7 days of Pro!"
- Subtext: "Experience everything for free"
- List of Pro features:
  - Unlimited craving support
  - Trigger pattern analysis
  - Advanced money stats
  - Shareable progress cards
- Pricing disclosure: "After 7 days: $5.99/month or stay free"
- Legal text: "No credit card required. Cancel anytime."
- Progress indicator: Step 6 of 6

**User actions:**
- Tap "Start Free Trial" → proceeds to dashboard (default/recommended)
- Tap "No thanks, continue with Free" → proceeds to dashboard on free plan
- No back button (can't go back from trial offer)

---

## Screen 1.8: Quick Tutorial Tooltips (Overlay on Dashboard)
**Purpose:** Teach user how to use main features  
**What it shows:**
- Semi-transparent overlay over dashboard
- Sequence of 2 tooltips with arrows pointing to elements:
  
**Tooltip 1:**
- Points to streak counter at top
- Text: "This is your streak. Every day counts. We'll check in with you nightly."
- Button: "Got it"

**Tooltip 2:**
- Points to craving button
- Text: "Feeling tempted? Tap here. We'll help you wait it out."
- Button: "Show me"

**User actions:**
- Tap "Got it" on first tooltip → shows second tooltip
- Tap "Show me" on second tooltip → opens craving flow as demo
- Tap "Skip tutorial" link at bottom → closes overlay, goes to normal dashboard

---

# SECTION 2: MAIN NAVIGATION & TABS

## Screen 2.1: Main Dashboard (Home Tab)
**Purpose:** Primary screen showing streak status and quick actions  
**What it shows:**
- Top card (prominent):
  - Large flame emoji with current streak: "🔥 Day 5 🔥"
  - Money saved: "$75.00"
  - Best streak: "Best: 5 days"
- Daily check-in card (if not yet completed today):
  - Question: "Did you order delivery today?"
  - Two buttons: "No ✓" and "Yes, I failed"
- Large prominent craving button:
  - Red/orange attention-grabbing color
  - Text: "I'M CRAVING DELIVERY"
  - Subtext: "Tap if tempted - we'll help"
- Small motivational quote at bottom (changes daily)
- Bottom tab bar: Home (active), Stats, Settings

**User actions:**
- Tap "No ✓" for daily check-in → shows success modal
- Tap "Yes, I failed" → shows streak reset flow
- Tap craving button → opens craving delay flow
- Tap on streak card → opens expanded streak detail modal
- Swipe down to refresh (updates money saved if day incremented)
- Tap bottom tabs to navigate

---

## Screen 2.2: Stats Tab
**Purpose:** Show user's progress data and insights  
**What it shows:**
- Summary cards at top:
  - Total days delivery-free (current streak)
  - Total money saved
  - This week: X days clean
  - This month: X days clean
  
- Streak Calendar (grid view):
  - Calendar showing current month
  - Green checkmarks on successful days
  - Red X on failed days
  - Gray for future days
  - Current day highlighted
  
- Money Saved Chart:
  - Simple line graph showing cumulative savings over time
  - X-axis: days, Y-axis: dollars
  - Shows upward trend
  
- Cravings Stats:
  - "Cravings resisted: 14"
  - "Success rate: 87%"
  
- Trigger Analysis (PRO feature - locked for free users):
  - Blurred preview of chart
  - Lock icon with "PRO" badge
  - Text: "See when and why you crave delivery"
  - "Upgrade to unlock" button

- Bottom tab bar: Home, Stats (active), Settings

**User actions:**
- Scroll to see all stats
- Tap on calendar dates to see details for that day (opens day detail modal)
- Tap on trigger analysis section → opens paywall modal if on free plan
- Tap bottom tabs to navigate
- Pull to refresh

---

## Screen 2.3: Settings Tab
**Purpose:** App configuration and account management  
**What it shows:**
- User section (at top):
  - "Currently on: Free Plan" or "Currently on: Pro Plan"
  - If on trial: "Pro Trial - X days left"
  
- Preferences section:
  - Daily check-in time (default 9pm)
  - Meal prep reminder (toggle on/off, default Sunday 4pm)
  - Notifications enabled/disabled
  
- Your Data section:
  - Average order cost: $15 (tap to edit)
  - Usual ordering frequency: 5x/week (tap to edit)
  - Reset streak (with confirmation)
  - Export data (PRO feature)
  
- Subscription section (if on free):
  - "Upgrade to Pro" button (primary CTA)
  - "Restore purchases" link
  
- Subscription section (if on Pro):
  - "Manage Subscription" button → opens App Store
  - Shows renewal date
  - "Restore purchases" link
  
- Support section:
  - Contact support (email link)
  - FAQ / Help
  - Rate the app
  - Share with friends
  
- Legal section:
  - Privacy Policy
  - Terms of Service
  - App version number

- Bottom tab bar: Home, Stats, Settings (active)

**User actions:**
- Tap any setting to edit it
- Toggle switches for notifications
- Tap "Upgrade to Pro" → opens paywall
- Tap "Manage Subscription" → opens App Store subscription management
- Tap "Reset Streak" → shows confirmation dialog
- Tap support options → opens email or web links
- Tap bottom tabs to navigate

---

# SECTION 3: CRAVING DELAY FLOW

## Screen 3.1: Craving Delay - Initial Screen
**Purpose:** Intervention moment when user is tempted to order  
**What it shows:**
- Large header: "CRAVING ALERT"
- Empathetic message: "You want to order delivery. We get it."
- Primary message: "Let's wait 5 minutes first."
- Explanation: "If you still want it after 5 minutes, you can order. But 73% of cravings pass."
- Countdown timer display (not started): "⏱️ 5:00"
- Quick trigger selector:
  - "Why do you want to order right now?"
  - Five buttons: [Hungry] [Bored] [Stressed] [Tired] [Lazy]
- Impact preview:
  - "If you order now:"
  - "• You'll spend ~$15"
  - "• You'll break your Day 5 streak"
  - "• You'll reset $75 saved"
- Two buttons at bottom:
  - Primary: "Start 5-Minute Timer" (green)
  - Secondary: "Cancel" (gray)

**User actions:**
- Select one trigger reason (optional but encouraged)
- Tap "Start 5-Minute Timer" → proceeds to countdown screen
- Tap "Cancel" → returns to dashboard with no logging
- Tap back/close → same as cancel

---

## Screen 3.2: Craving Delay - Countdown Active
**Purpose:** Hold user's attention during 5-minute wait period  
**What it shows:**
- Large countdown timer (active, counting down): "⏱️ 4:37"
- Progress ring around timer filling as time passes
- Current motivational message (changes at intervals):
  - 5:00-3:30: "Is there food at home? Think about that leftover pasta in the fridge."
  - 3:30-2:00: "You're over halfway! The craving is weakening."
  - 2:00-0:30: "Almost there. You're stronger than this craving."
  - 0:30-0:00: "Final push! You've got this."
- User's selected goal displayed: "Your goal: Saving money"
- Reminder of what's at stake:
  - "Protecting: Day 5 streak"
  - "Saving: $15"
- Two buttons:
  - "I changed my mind ✓" (green, prominent)
  - "Still waiting..." (gray, small)
- X close button in top corner (shows confirmation dialog)

**User actions:**
- Watch timer count down (passive)
- Tap "I changed my mind ✓" → proceeds to craving defeated screen
- Tap "Still waiting..." → does nothing, just provides interaction
- Tap X to close → shows "Are you sure?" confirmation dialog
- Wait for timer to reach 0:00 → automatically proceeds to decision screen

---

## Screen 3.3: Craving Delay - Timer Complete (Decision Point)
**Purpose:** Final decision after 5-minute intervention  
**What it shows:**
- Celebration graphic/animation
- Header: "🎉 You made it 5 minutes!"
- Message: "Most cravings pass in 5 minutes. Yours might have too."
- Question: "Still want to order delivery?"
- Two large buttons:
  - "No, I'm good!" (green, primary, top)
  - "Yes, order anyway" (red, secondary, bottom)

**User actions:**
- Tap "No, I'm good!" → proceeds to craving defeated screen
- Tap "Yes, order anyway" → proceeds to failure acknowledgment screen
- Back button disabled (must make a choice)

---

## Screen 3.4: Craving Defeated (Success)
**Purpose:** Celebrate user's victory over craving  
**What it shows:**
- Confetti animation across screen
- Large success header: "CRAVING DEFEATED 🎊"
- Stats updated:
  - "You just saved: $15"
  - "Total saved: $90"
  - "Streak protected: Day 5"
- Message: "Amazing work. The craving passed, just like we said it would."
- Follow-up question: "Quick: What made you change your mind?"
- Five buttons:
  - [Had food at home]
  - [Realized I wasn't that hungry]
  - [Didn't want to break streak]
  - [Money wasn't worth it]
  - [Other]
- Single action button at bottom: "Done"

**User actions:**
- Tap one of the reason buttons (optional)
- Tap "Done" → returns to dashboard with updated stats
- No back button (forward-only flow)

---

## Screen 3.5: Craving - Ordered Anyway (Failure Acknowledgment)
**Purpose:** Handle failure without shame, gather data  
**What it shows:**
- Gentle header: "That's okay. Life happens."
- No judgment message: "We're not here to make you feel bad."
- Question: "Did you actually order delivery?"
- Two buttons:
  - "Yes, I ordered" (red)
  - "No, I didn't" (green)
- Subtext: "Be honest - this helps you learn your patterns"

**User actions:**
- Tap "Yes, I ordered" → proceeds to streak reset screen
- Tap "No, I didn't" → proceeds to craving defeated screen (they resisted after all)
- No back button

---

## Screen 3.6: Streak Reset (After Ordering)
**Purpose:** Reset streak and learn from failure  
**What it shows:**
- Neutral header: "Let's learn from this"
- Message: "Your streak will reset, but you learned something today."
- Question: "Why did you order anyway?"
- Six buttons:
  - [Too hungry to resist]
  - [Convenience won]
  - [Social - friends were ordering]
  - [Celebrating something]
  - [Had a bad day]
  - [Other] (opens text input)
- Optional: "How much did you spend?" with number input field
- Encouraging message: "Tomorrow is a fresh start. Day 1 begins now."
- Single button: "Reset Streak & Continue"

**User actions:**
- Select reason for ordering (optional)
- Enter amount spent (optional)
- Tap "Reset Streak & Continue" → returns to dashboard with streak at Day 0
- No back button (can't undo the order)

---

## Screen 3.7: Early Exit Confirmation (If User Tries to Close During Timer)
**Purpose:** Confirm user wants to abandon craving delay  
**What it shows:**
- Modal overlay (dark background, centered card)
- Question: "Are you sure?"
- Message: "You've resisted for 2 minutes already. Just 3 more minutes to go."
- Current timer value: "⏱️ 2:47 remaining"
- What they'll lose: "If you close now, we won't log this craving."
- Two buttons:
  - "Keep waiting" (green, primary)
  - "Close anyway" (gray, secondary)

**User actions:**
- Tap "Keep waiting" → returns to countdown screen
- Tap "Close anyway" → closes craving flow, returns to dashboard (no logging)
- Tap outside modal → same as "Keep waiting"

---

# SECTION 4: DAILY CHECK-IN FLOW

## Screen 4.1: Daily Check-In (From Notification)
**Purpose:** Confirm whether user stayed delivery-free today  
**What it shows:**
- Header: "DAILY CHECK-IN"
- Current time: "9:00 PM"
- Question: "Did you order delivery today?"
- Current streak displayed prominently: "Current streak: 5 days"
- Today's money saved: "Money saved today: $15"
- Two large buttons:
  - "No ✓" (green, primary)
  - "Yes, I failed" (red, secondary)
- Subtext: "Be honest with yourself"

**User actions:**
- Tap "No ✓" → proceeds to check-in success screen
- Tap "Yes, I failed" → proceeds to check-in failure screen
- Back button returns to dashboard without logging check-in (can come back later)
- Can also be accessed from dashboard directly

---

## Screen 4.2: Check-In Success
**Purpose:** Celebrate completing another day  
**What it shows:**
- Confetti animation
- Header: "🎉 Day 5 Complete!"
- Stats summary:
  - "Tomorrow: Day 6"
  - "Money saved today: $15"
  - "Total saved: $90"
- Encouraging message: "You're building something here. See you tomorrow."
- Single button: "Done"
- Tomorrow's check-in time reminder: "We'll remind you tomorrow at 9:00 PM"

**User actions:**
- Tap "Done" → returns to dashboard (streak increments at midnight)
- Tap outside modal → same as "Done"
- No back button

---

## Screen 4.3: Check-In Failure
**Purpose:** Handle failed day and reset streak  
**What it shows:**
- Gentle header: "It happens. No shame."
- Message: "Life gets in the way sometimes. Let's learn from it."
- Question: "What made you order?"
- Six buttons:
  - [Convenience - too tired to cook]
  - [Social - friends/family ordered]
  - [Nothing at home to eat]
  - [Celebrating something]
  - [Bad day/stress]
  - [Other]
- Optional money input: "How much did you spend?" with $ field
- Encouraging message: "Your streak resets, but you learned something. Tomorrow is Day 1 again."
- Single button: "Reset & Start Over"

**User actions:**
- Select reason (optional)
- Enter amount spent (optional)
- Tap "Reset & Start Over" → returns to dashboard with streak at Day 0
- No back button

---

# SECTION 5: WIDGET SCREENS

## Screen 5.1: Home Screen Widget (iOS/Android)
**Purpose:** Show streak at a glance without opening app  
**What it shows:**
- Small widget (compact):
  - App name: "NoDelivery"
  - Flame emoji with streak: "🔥 Day 5"
  - Money saved: "$75 saved"
  
- Medium widget (more detail):
  - Same as small plus:
  - "Best: 7 days"
  - Small trend arrow (up/down)
  
- Large widget (full stats):
  - All of the above plus:
  - "This week: 5 days clean"
  - Motivational quote
  - Mini calendar grid showing last 7 days

**User actions:**
- Tap widget anywhere → opens app to dashboard
- Widget auto-updates when streak increments at midnight
- Widget shows "Day 0" and encouragement if streak broken

---

# SECTION 6: STATS DETAIL SCREENS

## Screen 6.1: Expanded Streak Details Modal
**Purpose:** Show detailed streak history and stats  
**What it shows:**
- Modal overlay (slides up from bottom)
- Header: "Your Streak History"
- Current streak: "🔥 Day 5" (large)
- Stats breakdown:
  - Best streak: "7 days" (with date range)
  - Total delivery-free days: "23 days"
  - Success rate: "82%" (days clean / total days)
  - Total resets: "3 times"
- Historical streaks list:
  - "7 days - Jan 1-7, 2025"
  - "5 days - Dec 20-24, 2024"
  - "11 days - Nov 15-25, 2024"
- Close X button top right

**User actions:**
- Scroll to see all historical streaks
- Tap X to close → returns to previous screen
- Tap outside modal → closes modal
- Swipe down → closes modal

---

## Screen 6.2: Day Detail Modal
**Purpose:** Show details for a specific day from calendar  
**What it shows:**
- Modal overlay
- Header: "January 15, 2025"
- Status: ✓ "Delivery-free" (green) or ✗ "Ordered delivery" (red)
- Money saved/spent that day: "$15 saved" or "$18 spent"
- Cravings that day:
  - "2 cravings resisted"
  - List with times: "11:47 AM - Stressed" and "8:23 PM - Bored"
- If failed:
  - Reason logged: "Convenience - too tired to cook"
  - Amount spent: "$18"
- Notes section (if user added any - future feature placeholder)
- Close X button

**User actions:**
- Scroll if content is long
- Tap X to close
- Tap outside modal to close
- Swipe down to close

---

## Screen 6.3: Trigger Analysis (PRO Only)
**Purpose:** Show patterns in user's craving triggers  
**What it shows:**
- Header: "Your Trigger Patterns"
- Subheader: "Based on 47 logged cravings"
- Pie chart showing trigger breakdown:
  - Stressed: 47%
  - Bored: 23%
  - Hungry: 15%
  - Tired: 10%
  - Lazy: 5%
- Time of day heatmap:
  - Grid showing hours of day (6am-11pm)
  - Days of week (Mon-Sun)
  - Darker squares = more cravings at that time
  - Example: "Most cravings: Sunday 8pm"
- Day of week bar chart:
  - Shows which days have most cravings
  - Example: "Sunday (12), Thursday (8), Wednesday (7)..."
- Success rate by trigger:
  - "When stressed: 65% success rate"
  - "When bored: 92% success rate"
  - "When hungry: 43% success rate"
- Insight box: "💡 You're most likely to cave when hungry. Keep snacks ready."
- Back arrow to return to Stats tab

**User actions:**
- Scroll to see all analysis
- Tap different chart sections (no interaction, just visual)
- Tap back to return to Stats tab

---

## Screen 6.4: Trigger Analysis - Locked (Free Plan)
**Purpose:** Show what trigger analysis looks like, prompt upgrade  
**What it shows:**
- Same layout as 6.3 but blurred/obscured
- Lock icon overlaid in center
- "PRO" badge
- Message: "See when and why you crave delivery most"
- Feature list:
  - "✓ Time of day patterns"
  - "✓ Emotional trigger breakdown"
  - "✓ Success rate by trigger"
  - "✓ Personalized insights"
- Large CTA button: "Upgrade to Pro - $5.99/mo"
- Small link: "Maybe later"

**User actions:**
- Tap "Upgrade to Pro" → opens paywall modal
- Tap "Maybe later" → returns to Stats tab
- Tap back arrow → returns to Stats tab

---

# SECTION 7: PAYWALL & UPGRADE SCREENS

## Screen 7.1: Paywall Modal - Trial Ending (Day 7)
**Purpose:** Convert trial users to paid subscribers  
**What it shows:**
- Full-screen modal (can't dismiss easily)
- Header: "Your Pro Trial Ends Tomorrow"
- Summary of trial usage:
  - "This week with Pro:"
  - "✓ 12 cravings defeated"
  - "✓ $105 saved"
  - "✓ Full trigger analysis"
  - "✓ Unlimited support"
- What they'll lose on free:
  - "Free plan limits:"
  - "• Only 3 cravings/day"
  - "• No trigger patterns"
  - "• No shareable cards"
  - "• Ads enabled"
- ROI calculation:
  - "You saved $105 this week."
  - "Pro costs $1.38/week."
  - "That's 1.3% of your savings."
- Pricing options:
  - Toggle: Monthly / Annual
  - Monthly: "$5.99/month" (default)
  - Annual: "$39.99/year (save 44%)" with "BEST VALUE" badge
- Large CTA button: "Continue Pro"
- Small link: "Switch to Free"

**User actions:**
- Toggle between monthly/annual pricing
- Tap "Continue Pro" → opens App Store subscription sheet
- Tap "Switch to Free" → shows downgrade confirmation
- X button disabled (must make choice)

---

## Screen 7.2: Paywall Modal - Craving Limit Reached
**Purpose:** Convert free users when they hit daily craving limit  
**What it shows:**
- Full-screen modal
- Header: "Daily Limit Reached 🔒"
- Empathetic message: "You've used 3/3 free craving delays today."
- Urgency message: "Right now you REALLY want to order delivery."
- Pain point: "This is when you need support most."
- Value proposition:
  - "Pro users get unlimited support exactly when they need it."
  - "✓ Unlimited craving delays"
  - "✓ See why you're tempted (trigger patterns)"
  - "✓ Never hit a limit again"
  - "✓ 2.3x higher success rate"
- ROI: "$5.99/month - less than one delivery order"
- Large CTA: "Unlock Pro Now"
- Small link: "Close - resist without help"

**User actions:**
- Tap "Unlock Pro Now" → opens App Store subscription
- Tap "Close" → returns to dashboard (craving not logged)
- Can't access craving button again today on free plan

---

## Screen 7.3: Paywall Modal - Sharing Milestone
**Purpose:** Convert users who want to share achievement  
**What it shows:**
- Header: "🎉 Share Your Achievement"
- Preview of shareable card (locked/blurred):
  - Beautiful gradient background
  - "Day 30 Delivery-Free"
  - "$450 Saved"
  - "NoDelivery" logo
- Message: "Turn your wins into shareable content"
- Feature list:
  - "✓ Beautiful progress cards"
  - "✓ Optimized for TikTok & Instagram"
  - "✓ Custom designs unlock at milestones"
  - "✓ Show your friends what's possible"
- Social proof: "Pro users are 3x more likely to share their progress"
- Pricing: "$5.99/month"
- Large CTA: "Unlock Sharing"
- Small link: "Not now"

**User actions:**
- Tap "Unlock Sharing" → opens subscription flow
- Tap "Not now" → closes modal, returns to previous screen

---

## Screen 7.4: Subscription Success
**Purpose:** Confirm successful Pro subscription  
**What it shows:**
- Celebration animation (confetti or checkmark)
- Header: "Welcome to Pro! 🎉"
- Message: "You now have unlimited access to everything"
- What they unlocked:
  - "✓ Unlimited craving support"
  - "✓ Trigger pattern analysis"
  - "✓ Advanced stats"
  - "✓ Shareable progress cards"
  - "✓ No ads"
- Next steps: "All features are now available in the app"
- Single button: "Start Using Pro"

**User actions:**
- Tap "Start Using Pro" → returns to previous screen with Pro features enabled
- Auto-closes after 3 seconds if no interaction

---

## Screen 7.5: Downgrade Confirmation (Leaving Pro)
**Purpose:** Retention attempt when user tries to downgrade  
**What it shows:**
- Modal overlay
- Header: "Before You Go..."
- Stats since joining Pro:
  - "Since you joined Pro:"
  - "• 47 cravings defeated"
  - "• $705 saved"
  - "• 47-day streak built"
- Warning:
  - "Free users have 2.1x higher failure rates."
  - "What if you slip up without unlimited support?"
  - "That's $705 at risk."
- Retention offer:
  - "Keep your streak protected"
  - "$5.99/month = less than $2/week"
- Two buttons:
  - "Keep Pro - $5.99/mo" (green)
  - "Downgrade anyway" (gray)

**User actions:**
- Tap "Keep Pro" → closes modal, keeps subscription
- Tap "Downgrade anyway" → shows final discount offer screen

---

## Screen 7.6: Final Discount Offer (Last Retention Attempt)
**Purpose:** Last chance to keep subscriber with discount  
**What it shows:**
- Header: "Final Offer"
- Message: "We get it. Money is tight."
- Discount offer:
  - "How about 50% off for 3 months?"
  - Large pricing: "~~$5.99~~ $2.99/month"
  - "That's $1 per week to protect your 47-day streak"
- Urgency: "This offer expires when you leave this page"
- What they keep:
  - "✓ All Pro features"
  - "✓ Unlimited craving support"
  - "✓ Trigger insights"
- Two buttons:
  - "Accept Discount" (green)
  - "No thanks, cancel" (gray)

**User actions:**
- Tap "Accept Discount" → applies discount, closes modal
- Tap "No thanks, cancel" → redirects to App Store subscription management
- User completes cancellation in App Store (outside app)

---

# SECTION 8: WEEKLY & MILESTONE SCREENS

## Screen 8.1: Weekly Report
**Purpose:** Show weekly progress summary  
**What it shows:**
- Header: "Week 2 Complete 📊"
- Celebration graphic
- Key stats in cards:
  - "🔥 7 days delivery-free"
  - "💰 You saved: $105"
  - "📉 You would've spent: $105"
  - "🎯 Success rate: 100%"
- Engagement stats:
  - "⚡ Cravings resisted: 8"
  - "🧠 Top trigger: Stressed (50%)" (with lock icon if free user)
- Streak momentum:
  - "Current streak: 14 days"
  - "On track for best month ever!"
- Encouragement: "Keep going. Week 3 starts now."
- Two buttons:
  - "Share Progress" (if Pro) or "Share Progress 🔒" (if Free)
  - "Close"

**User actions:**
- Tap "Share Progress" → opens share sheet (Pro) or paywall (Free)
- Tap "Close" → returns to dashboard
- Swipe down to close

---

## Screen 8.2: Milestone Celebration (Day 7, 30, 60, 100)
**Purpose:** Celebrate major milestones  
**What it shows:**
- Full-screen celebration animation
- Milestone-specific graphics:
  - Day 7: "🎊 First Week!"
  - Day 30: "🎉 One Month!"
  - Day 60: "🏆 Two Months!"
  - Day 100: "💯 100 Days!"
- Personalized stats:
  - "You've saved: $450"
  - "Orders avoided: 30"
  - "Cravings defeated: 47"
- Achievement context:
  - "You're in the top 5% of users"
  - "Only 12% reach 30 days"
- Share CTA:
  - Preview of beautiful progress card
  - "Share your win with friends"
  - "Share to TikTok" button (if Pro)
  - "Share to Instagram" button (if Pro)
  - Both buttons locked for Free users
- Single close button: "Continue"

**User actions:**
- Tap share buttons → opens platform share sheet (Pro only)
- Tap locked share buttons → opens paywall
- Tap "Continue" → returns to dashboard
- Screenshot allowed (users often screenshot to share manually)

---

## Screen 8.3: Shareable Progress Card Preview (PRO)
**Purpose:** Generate beautiful cards for social sharing  
**What it shows:**
- Full-screen preview of shareable graphic
- Card design:
  - Gradient background (color varies by milestone)
  - Large stat: "Day 30"
  - Subtext: "Delivery-Free"
  - Money saved: "$450 Saved"
  - User's streak start date
  - Small NoDelivery logo/attribution at bottom
- Customization options (simple):
  - "Choose style:" 3 design templates
  - "Background:" 4 color options
- Share buttons at bottom:
  - "Save to Photos"
  - "Share to Instagram"
  - "Share to TikTok"
  - "Share to Twitter/X"
- Back arrow to return

**User actions:**
- Tap design templates to switch styles
- Tap color options to change background
- Tap "Save to Photos" → saves image to camera roll
- Tap platform share buttons → opens platform share sheet
- Tap back → returns to previous screen

---

# SECTION 9: SETTINGS DETAIL SCREENS

## Screen 9.1: Edit Check-In Time
**Purpose:** Customize daily check-in notification time  
**What it shows:**
- Header: "Daily Check-In Time"
- Current setting: "9:00 PM"
- Time picker wheel (iOS style) or time selector (Android)
- Explanation: "We'll ask if you ordered delivery at this time every day"
- Recommendation: "Most users prefer evening (8-10pm) when day is over"
- Two buttons:
  - "Save" (primary)
  - "Cancel" (secondary)

**User actions:**
- Scroll time picker to select new time
- Tap "Save" → updates setting, returns to Settings tab
- Tap "Cancel" → discards changes, returns to Settings tab
- Tap back arrow → same as Cancel

---

## Screen 9.2: Edit Order Cost/Frequency
**Purpose:** Update savings calculation parameters  
**What it shows:**
- Header: "Update Your Spending"
- Two sections:
  
**Average Order Cost:**
- Current: "$15"
- Slider from $8-$30
- Quick buttons: $10, $15, $20, $25

**Order Frequency:**
- Current: "5 times per week"
- Dropdown or radio buttons:
  - Multiple times per day
  - Once per day
  - 4-6 times per week
  - 2-3 times per week
  - Once per week or less

- Live calculation preview: "New yearly spending: $3,900"
- Explanation: "This helps calculate accurate savings"
- Two buttons:
  - "Save Changes"
  - "Cancel"

**User actions:**
- Adjust slider or quick buttons
- Select frequency option
- See real-time calculation update
- Tap "Save Changes" → updates, returns to Settings
- Tap "Cancel" → discards, returns to Settings

---

## Screen 9.3: Reset Streak Confirmation
**Purpose:** Confirm user wants to reset their streak  
**What it shows:**
- Modal overlay (warning style)
- Header: "⚠️ Reset Your Streak?"
- Current streak: "You're on Day 47"
- Warning: "This will:"
  - "• Reset your streak to Day 0"
  - "• Keep your history (stats remain)"
  - "• Start fresh from today"
- Explanation: "Only do this if you want to restart completely"
- Question: "Are you sure?"
- Two buttons:
  - "Cancel" (green, primary)
  - "Yes, Reset Streak" (red, secondary)

**User actions:**
- Tap "Cancel" → closes modal, returns to Settings
- Tap "Yes, Reset Streak" → resets streak, shows confirmation toast, returns to Settings
- Tap outside modal → same as Cancel

---

## Screen 9.4: Export Data (PRO Feature)
**Purpose:** Allow Pro users to export their data  
**What it shows:**
- Header: "Export Your Data"
- Data included:
  - "Your export includes:"
  - "✓ Full streak history"
  - "✓ All craving logs with timestamps"
  - "✓ Trigger patterns"
  - "✓ Money saved calculations"
  - "✓ Daily check-in records"
- Format options:
  - Radio button: "CSV (spreadsheet)"
  - Radio button: "JSON (raw data)"
- Date range selector:
  - "Export from:" [date picker]
  - "Export to:" [date picker]
  - Quick option: "All time" checkbox
- Two buttons:
  - "Generate Export"
  - "Cancel"

**User actions:**
- Select format (CSV or JSON)
- Choose date range or select all time
- Tap "Generate Export" → creates file, opens share sheet
- Tap "Cancel" → returns to Settings

---

## Screen 9.5: Contact Support
**Purpose:** Allow users to reach support  
**What it shows:**
- Header: "Contact Support"
- Pre-filled email template:
  - To: support@nodeliveryapp.com
  - Subject: "NoDelivery Support Request"
  - Body template:
    - "Describe your issue:"
    - [User types here]
    - Auto-appended info:
    - "---"
    - "App Version: 1.0.0"
    - "Device: iPhone 14 Pro, iOS 17.2"
    - "User ID: abc123xyz"
    - "Current Streak: 47 days"
- Opens in system email app
- Alternative: In-app form if email not configured:
  - Text area for message
  - "Send" button
  - "Cancel" button

**User actions:**
- Type message in email client
- Send email through their mail app
- Or complete in-app form and tap Send

---

# SECTION 10: NOTIFICATION SCREENS

## Screen 10.1: Push Notification Templates (System Level)
**Purpose:** Define all notification types (not a screen, but content shown in notifications)

**Daily Check-In (9pm):**
- Title: "Day 5 check-in 🔥"
- Body: "Did you order delivery today?"
- Action buttons (iOS): "No" / "Yes"
- Tap notification: Opens to daily check-in screen

**Trial Ending (Day 7 at 6pm):**
- Title: "Your Pro trial ends tomorrow 🎁"
- Body: "You've used the craving button 12 times this week. Free only allows 3 per day."
- Tap: Opens to paywall modal

**Weekly Report (Sunday 9pm):**
- Title: "📊 Your Week 2 report is ready"
- Body: "You saved $105 this week. See your full breakdown."
- Tap: Opens to weekly report screen

**Meal Prep Reminder (Sunday 4pm):**
- Title: "📅 Meal prep time!"
- Body: "You're Day 12 in. Don't run out of food and risk your streak."
- Tap: Opens to meal prep reminder screen

**Milestone Achievement (immediate):**
- Title: "🎉 DAY 30! You've saved $450!"
- Body: "You're in the top 5% of users. Tap to celebrate."
- Tap: Opens to milestone celebration screen

**Re-engagement (7 days inactive):**
- Title: "We miss you! 🔥"
- Body: "Your streak: Day 23 | Money saved: $345. Everything okay?"
- Tap: Opens to dashboard

**Post-Reset Encouragement (3 days after failure):**
- Title: "Day 1 is the hardest."
- Body: "You ordered delivery 3 days ago. Want to try again?"
- Tap: Opens to fresh start encouragement screen

---

## Screen 10.2: Meal Prep Reminder Detail
**Purpose:** Expand on Sunday meal prep notification  
**What it shows:**
- Header: "Meal Prep Reminder 🥗"
- Current streak reminder: "You're 12 days delivery-free"
- Main message: "#1 reason people break their streak? No food at home."
- Prep suggestions:
  - "Quick 30-minute prep ideas:"
  - "• Cook 3-4 chicken breasts for the week"
  - "• Chop veggies for salads"
  - "• Make a big batch of rice or pasta"
  - "• Grab sandwich supplies at the store"
  - "• Prep overnight oats"
- Motivation: "30 minutes now = $100+ saved this week"
- Checkbox: "I'm prepped and ready"
- Two buttons:
  - "Done" (if checkbox checked)
  - "Remind me in 1 hour" (if not checked)

**User actions:**
- Check "I'm prepped" checkbox
- Tap "Done" → closes, returns to previous screen
- Tap "Remind me in 1 hour" → schedules follow-up notification, closes screen

---

## Screen 10.3: Re-engagement After Inactivity
**Purpose:** Bring back lapsed users  
**What it shows:**
- Header: "Welcome back!"
- Personalized stats:
  - "Your streak: Day 23"
  - "Money saved: $345"
  - "Last check-in: 7 days ago"
- Empathetic message: "We noticed you haven't checked in lately. Everything okay?"
- Quick status update:
  - "Have you stayed delivery-free?"
  - Two buttons:
    - "Yes, still going strong ✓" (green)
    - "No, I ordered" (red)
- Alternative option:
  - Link: "I want to start over completely"

**User actions:**
- Tap "Yes, still going strong" → updates last check-in, shows success message
- Tap "No, I ordered" → asks for details, resets if needed
- Tap "Start over" → full streak reset flow
- Close without action → returns to dashboard

---

## Screen 10.4: Post-Reset Encouragement
**Purpose:** Motivate user to try again after breaking streak  
**What it shows:**
- Header: "Ready for a Fresh Start?"
- Context reminder: "Last streak: 15 days | Money saved: $225"
- Encouraging message: "You did it before. You can do it again."
- Insight (if available): "Last time, you struggled most on Sundays. Let's plan for that."
- Suggested preparation:
  - "Before you restart:"
  - "• Stock your fridge this weekend"
  - "• Set Sunday meal prep reminder"
  - "• Remember your goal: Saving money"
- Two buttons:
  - "Start Day 1 Now" (green, primary)
  - "Not ready yet" (gray, secondary)

**User actions:**
- Tap "Start Day 1 Now" → resets streak to Day 1, returns to dashboard with fresh start
- Tap "Not ready yet" → closes screen, can return later
- User can also just ignore and come back when ready

---

# SECTION 11: ERROR & EMPTY STATES

## Screen 11.1: No Internet Connection
**Purpose:** Handle offline state gracefully  
**What it shows:**
- Icon: Wifi symbol with X
- Header: "No Internet Connection"
- Message: "Some features require internet, but your streak is safe."
- What still works:
  - "You can still:"
  - "✓ View your current streak"
  - "✓ Use the craving delay timer"
  - "✓ Log your check-ins (will sync later)"
- What won't work:
  - "Temporarily unavailable:"
  - "• Trigger analysis"
  - "• Weekly reports"
  - "• Subscription changes"
- Single button: "Try Again"

**User actions:**
- Tap "Try Again" → checks connection, refreshes if successful
- Data syncs automatically when connection restored
- Offline actions are queued and applied on reconnection

---

## Screen 11.2: Empty Stats (First Day)
**Purpose:** Show stats tab when user has no history yet  
**What it shows:**
- Gentle message: "Your journey starts today"
- Explanation: "Stats will appear as you build your streak"
- Preview of what they'll see:
  - Grayed-out calendar
  - Empty chart placeholder
  - Zero values for cravings, money saved
- Encouragement:
  - "Check back tomorrow to see:"
  - "• Your growing streak"
  - "• Money you're saving"
  - "• Patterns in your cravings"
- Call to action: "Complete your first day to start building data"
- Button: "Go to Dashboard"

**User actions:**
- Tap "Go to Dashboard" → switches to Home tab
- Can still navigate normally via bottom tabs

---

## Screen 11.3: Subscription Failed (Payment Issue)
**Purpose:** Handle failed subscription payment  
**What it shows:**
- Warning icon
- Header: "Payment Issue"
- Message: "We couldn't process your subscription payment"
- Details: "Your Pro access expires in 3 days"
- What happens:
  - "If not resolved:"
  - "• You'll be downgraded to Free"
  - "• Limited to 3 cravings/day"
  - "• Your data is safe"
- Two buttons:
  - "Update Payment Method" (primary) → opens App Store
  - "Contact Support" (secondary)

**User actions:**
- Tap "Update Payment Method" → redirects to App Store subscription management
- Tap "Contact Support" → opens support email
- Can dismiss and deal with later

---

## Screen 11.4: App Store Connection Error
**Purpose:** Handle when App Store services are unavailable  
**What it shows:**
- Icon: App Store logo with warning
- Header: "Can't Connect to App Store"
- Message: "Subscription features are temporarily unavailable"
- Explanation: "This is usually temporary. Your Pro access is safe."
- What to do:
  - "Try again in a few minutes"
  - "If issue persists, contact Apple Support"
- Current status displayed: "Current plan: Pro (active until Feb 15)"
- Two buttons:
  - "Try Again"
  - "Close"

**User actions:**
- Tap "Try Again" → attempts App Store connection
- Tap "Close" → returns to Settings
- Pro features continue working if subscription is active

---

# SECTION 12: ADDITIONAL MODALS & OVERLAYS

## Screen 12.1: First Milestone Hint (Day 6)
**Purpose:** Build anticipation for first week milestone  
**What it shows:**
- Small banner at top of dashboard (not full screen)
- Message: "🎊 One more day until your first week milestone!"
- Preview: "Complete tomorrow to unlock Week 1 celebration"
- Dismissible X button

**User actions:**
- Tap X to dismiss
- Banner auto-dismisses after viewing once
- Creates anticipation for Day 7

---

## Screen 12.2: Streak Saved (Just Barely Made It)
**Purpose:** Celebrate when user checks in at last minute  
**What it shows:**
- Modal overlay (appears after 11pm check-in)
- Header: "Streak Saved! ⏰"
- Message: "You checked in just in time!"
- Stats: "11:47 PM - with 13 minutes to spare"
- Encouragement: "Try to check in earlier tomorrow to build consistency"
- Single button: "Got it"

**User actions:**
- Tap "Got it" → closes modal
- Auto-closes after 3 seconds

---

## Screen 12.3: Feature Announcement (Future Updates)
**Purpose:** Introduce new features after updates  
**What it shows:**
- Modal overlay (appears on first open after update)
- Header: "What's New in NoDelivery"
- Version number: "Version 1.1.0"
- Feature highlights (3-4 bullet points):
  - "✨ New: Meal prep templates"
  - "🎨 Updated: Shareable card designs"
  - "🐛 Fixed: Notification timing issues"
- Single button: "Got it, thanks!"
- Small link: "Don't show update notes again"

**User actions:**
- Tap "Got it" → closes modal, can access app
- Tap "Don't show again" → disables future update notes
- Can't dismiss without action (ensures user sees update)

---

## Screen 12.4: Rate This App Prompt
**Purpose:** Request App Store rating from happy users  
**What it shows:**
- Modal overlay (appears after Day 14 or 30)
- Trigger: Only shows for users with >80% success rate
- Header: "Loving NoDelivery? 💚"
- Message: "You've saved $210 in 14 days. That's incredible!"
- Request: "If you're enjoying the app, would you mind rating it?"
- Explanation: "It helps other people discover NoDelivery"
- Three buttons:
  - "Rate 5 Stars ⭐" (opens App Store rating)
  - "Send Feedback" (opens support email)
  - "Maybe Later" (dismisses)

**User actions:**
- Tap "Rate 5 Stars" → opens App Store in-app rating prompt
- Tap "Send Feedback" → opens email to support
- Tap "Maybe Later" → dismisses, may show again later
- Only shows once if user rates

---

## Screen 12.5: Refer a Friend (Future Feature)
**Purpose:** Encourage referrals  
**What it shows:**
- Header: "Share NoDelivery"
- Message: "Know someone spending too much on delivery?"
- Incentive (if added): "Give 1 month Pro, Get 1 month Pro free"
- Shareable link or code display
- Pre-written message:
  - "I've been using NoDelivery to quit delivery apps. I've saved $X in Y days! Try it: [link]"
- Share buttons:
  - "Share Link"
  - "Copy Link"
  - "Text a Friend"
- Close button

**User actions:**
- Tap "Share Link" → opens system share sheet
- Tap "Copy Link" → copies referral link to clipboard
- Tap "Text a Friend" → opens Messages with pre-filled text
- Tap close → returns to previous screen

---

# SECTION 13: PRO EXCLUSIVE SCREENS

## Screen 13.1: Advanced Money Stats (PRO)
**Purpose:** Detailed financial breakdown  
**What it shows:**
- Header: "Money Breakdown"
- Total saved (large): "$705"
- Time-based breakdown:
  - "This week: $105"
  - "This month: $450"
  - "All time: $705"
- Projections:
  - "If you continue:"
  - "• Monthly savings: $450"
  - "• Yearly savings: $5,400"
  - "• 5-year savings: $27,000"
- Chart showing savings over time (line graph)
- Savings rate: "You're saving at a rate of $15/day"
- Comparison:
  - "What you could buy:"
  - "$705 = New iPad"
  - "$5,400/year = Round-trip to Japan"
  - "$27,000 = Down payment on a car"
- Export button: "Export Money Report"

**User actions:**
- Scroll to see all stats
- Tap different time periods (week/month/all)
- Tap "Export Report" → generates PDF/CSV
- Back button returns to Stats tab

---

## Screen 13.2: Craving Calendar Heatmap (PRO)
**Purpose:** Visual representation of craving patterns  
**What it shows:**
- Header: "Craving Heatmap"
- Calendar view (similar to GitHub contribution graph):
  - Each day is a square
  - Color intensity shows number of cravings that day
  - Green = 0 cravings
  - Yellow = 1-2 cravings
  - Orange = 3-4 cravings
  - Red = 5+ cravings
- Legend explaining colors
- Insights below:
  - "Hardest day: Sunday (average 4.2 cravings)"
  - "Easiest day: Wednesday (average 0.8 cravings)"
  - "Hardest time: 8-9pm (37% of cravings)"
- Tap any day → opens day detail modal
- Date range selector: Last 30 days / Last 90 days / All time

**User actions:**
- Scroll calendar to see different time periods
- Tap individual days to see details
- Change date range to zoom in/out
- Back button returns to Stats

---

# SUMMARY CHECKLIST

## Screen Count by Category:
- **Onboarding:** 8 screens
- **Main Navigation:** 3 screens (Dashboard, Stats, Settings)
- **Craving Flow:** 7 screens
- **Daily Check-In:** 3 screens
- **Widgets:** 1 screen (with 3 sizes)
- **Stats Details:** 4 screens
- **Paywalls:** 6 screens
- **Weekly/Milestones:** 3 screens
- **Settings Details:** 5 screens
- **Notifications:** 4 screen types
- **Error States:** 4 screens
- **Modals/Overlays:** 5 screens
- **Pro Exclusive:** 2 screens

**Total: 42 unique screens/states**

## Development Priority:
### Phase 1 (MVP - Week 1):
1. Onboarding flow (screens 1.1-1.7)
2. Main dashboard (2.1)
3. Craving delay flow (3.1-3.6)
4. Daily check-in (4.1-4.3)
5. Basic stats tab (2.2)
6. Settings tab (2.3)
7. Widget (5.1)
8. Basic paywall (7.1, 7.2)

### Phase 2 (Post-Launch):
1. Detailed stat screens (6.1-6.4)
2. Additional paywalls (7.3-7.6)
3. Weekly reports (8.1)
4. Milestone celebrations (8.2)
5. Shareable cards (8.3)

### Phase 3 (Enhancement):
1. Settings detail screens (9.1-9.5)
2. Error states (11.1-11.4)
3. Additional modals (12.1-12.5)
4. Pro exclusive features (13.1-13.2)

---

**Every screen is now defined. Ready for wireframing and development.**
