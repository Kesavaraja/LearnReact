const topic = {
  id: 'date-fns',
  title: 'date-fns',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'date-fns is a modern JavaScript date utility library that provides a comprehensive, simple, and consistent toolset for working with dates. Unlike Moment.js (which is now in maintenance mode and bundles everything), date-fns is modular — you import only the functions you need, making it fully tree-shakeable and keeping your bundle small. Each function is pure: it takes a Date object and returns a new value without mutating the original. Think of it as "Lodash for dates."',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install date-fns`,
      explanation:
        'date-fns has zero dependencies and works with native JavaScript Date objects. No special setup or configuration needed.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Formatting Dates',
      code: `import { format, formatDistanceToNow, formatRelative } from 'date-fns';

const now = new Date();
const birthday = new Date(2000, 5, 15); // June 15, 2000

// format() — convert dates to human-readable strings
format(now, 'yyyy-MM-dd');          // "2025-07-15"
format(now, 'MMMM do, yyyy');       // "July 15th, 2025"
format(now, 'h:mm a');              // "3:30 PM"
format(now, 'EEEE');                // "Tuesday"
format(birthday, 'PP');             // "Jun 15, 2000" (locale-aware short)

// formatDistanceToNow() — relative time like "5 minutes ago"
formatDistanceToNow(new Date(2025, 6, 15, 12, 0), { addSuffix: true });
// "3 hours ago"

formatDistanceToNow(new Date(2025, 5, 1), { addSuffix: true });
// "about 1 month ago"

// formatRelative() — smart formatting based on distance
formatRelative(new Date(2025, 6, 14), now); // "yesterday at 12:00 AM"
formatRelative(new Date(2025, 6, 16), now); // "tomorrow at 12:00 AM"`,
      explanation:
        'format() uses Unicode date tokens: yyyy for year, MM for month, dd for day, HH for 24h hour, h for 12h hour, mm for minutes. Capital letters matter — MM is month, mm is minute. formatDistanceToNow is perfect for "time ago" displays. formatRelative gives human-friendly descriptions like "yesterday" or "last Monday."',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Parsing Date Strings',
      code: `import { parse, parseISO, isValid } from 'date-fns';

// parseISO() — parse ISO 8601 strings (most common)
const date1 = parseISO('2025-07-15');           // Date object
const date2 = parseISO('2025-07-15T14:30:00');  // Date with time

// parse() — parse custom format strings
const date3 = parse('15/07/2025', 'dd/MM/yyyy', new Date());
const date4 = parse('July 15, 2025', 'MMMM d, yyyy', new Date());
const date5 = parse('03:30 PM', 'hh:mm a', new Date());

// isValid() — check if a date is valid
isValid(parseISO('2025-07-15'));      // true
isValid(parseISO('not-a-date'));      // false
isValid(new Date('invalid'));          // false

// Practical example: form validation
function validateDateInput(input) {
  const parsed = parse(input, 'MM/dd/yyyy', new Date());
  if (!isValid(parsed)) {
    return 'Please enter a valid date (MM/DD/YYYY)';
  }
  return null;
}`,
      explanation:
        'parseISO handles standard ISO 8601 strings (the format APIs and JSON typically use). parse handles arbitrary formats using the same tokens as format. The third argument to parse is a reference date used for missing components (e.g., if you only parse time, it uses the reference date for the date part). Always validate with isValid after parsing user input.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Adding and Subtracting Time',
      code: `import {
  addDays, subDays,
  addWeeks, addMonths, addYears,
  addHours, addMinutes,
} from 'date-fns';

const today = new Date(2025, 6, 15); // July 15, 2025

// Add time
addDays(today, 7);       // July 22, 2025
addWeeks(today, 2);      // July 29, 2025
addMonths(today, 1);     // August 15, 2025
addYears(today, 1);      // July 15, 2026
addHours(today, 3);      // July 15, 2025 03:00
addMinutes(today, 45);   // July 15, 2025 00:45

// Subtract time
subDays(today, 5);       // July 10, 2025

// Practical: calculate a deadline
function getDeadline(startDate, businessDays) {
  let current = startDate;
  let remaining = businessDays;

  while (remaining > 0) {
    current = addDays(current, 1);
    const day = current.getDay();
    if (day !== 0 && day !== 6) { // skip weekends
      remaining--;
    }
  }
  return current;
}

// Practical: show upcoming dates
function getNextNDays(n) {
  const today = new Date();
  return Array.from({ length: n }, (_, i) => addDays(today, i + 1));
}`,
      explanation:
        'Each function is pure — it returns a new Date without modifying the original. The original date (today) remains unchanged after every call. This makes date-fns safe to use in React state where immutability matters. Functions are named clearly: addDays, subDays, addMonths, etc.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Comparing Dates',
      code: `import {
  differenceInDays, differenceInHours, differenceInYears,
  isAfter, isBefore, isEqual, isToday, isFuture, isPast,
  isWithinInterval,
} from 'date-fns';

const start = new Date(2025, 0, 1);   // Jan 1, 2025
const end = new Date(2025, 11, 31);    // Dec 31, 2025
const today = new Date();

// Differences
differenceInDays(end, start);     // 364
differenceInHours(end, start);    // 8736
differenceInYears(end, start);    // 0

// Boolean comparisons
isAfter(end, start);              // true
isBefore(start, end);             // true
isEqual(start, start);            // true
isToday(today);                   // true
isFuture(end);                    // depends on current date
isPast(start);                    // depends on current date

// Check if a date falls within a range
isWithinInterval(new Date(2025, 5, 15), {
  start: new Date(2025, 0, 1),
  end: new Date(2025, 11, 31),
}); // true

// Practical: check if a coupon is valid
function isCouponValid(coupon) {
  const now = new Date();
  return isWithinInterval(now, {
    start: parseISO(coupon.startDate),
    end: parseISO(coupon.endDate),
  });
}

// Practical: days until event
function daysUntil(eventDate) {
  const days = differenceInDays(eventDate, new Date());
  if (days < 0) return 'Event has passed';
  if (days === 0) return 'Event is today!';
  return \`\${days} days until the event\`;
}`,
      explanation:
        'Difference functions always subtract the second argument from the first (end minus start). The result is negative if the first date is before the second. Boolean helpers like isAfter, isBefore, isToday, and isWithinInterval make conditional logic clean and readable.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Real-World React Example — Event Countdown',
      code: `import { useState, useEffect } from 'react';
import {
  differenceInDays, differenceInHours, differenceInMinutes,
  format, isPast, formatDistanceToNow,
} from 'date-fns';

function EventCountdown({ eventName, eventDate }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (isPast(eventDate)) {
    return <p>{eventName} has already happened.</p>;
  }

  const days = differenceInDays(eventDate, now);
  const hours = differenceInHours(eventDate, now) % 24;
  const minutes = differenceInMinutes(eventDate, now) % 60;

  return (
    <div className="countdown">
      <h2>{eventName}</h2>
      <p>{format(eventDate, 'EEEE, MMMM do, yyyy')}</p>
      <div className="timer">
        <span>{days}d</span>
        <span>{hours}h</span>
        <span>{minutes}m</span>
      </div>
      <p className="relative">{formatDistanceToNow(eventDate, { addSuffix: true })}</p>
    </div>
  );
}

// Usage
// <EventCountdown
//   eventName="Product Launch"
//   eventDate={new Date(2025, 8, 1)}
// />`,
      explanation:
        'This component updates every minute to show a live countdown. date-fns functions compute the remaining days, hours, and minutes. The modulo (% 24, % 60) extracts just the hours and minutes portions. formatDistanceToNow provides a friendly "in 2 months" summary.',
    },
    {
      type: 'text',
      body: 'date-fns vs Moment.js: Moment.js is in maintenance mode and the team recommends alternatives. Key differences: date-fns is tree-shakeable (import only what you use), Moment bundles everything (~300KB minified). date-fns functions are pure and work with native Date objects, while Moment wraps dates in mutable Moment objects. date-fns uses standard function imports, while Moment chains methods on its wrapper. For new projects, date-fns is the clear choice.',
    },
    {
      type: 'tip',
      body: 'date-fns is fully tree-shakeable. If you use only format and addDays, only those functions end up in your bundle. A typical date-fns usage adds just 5-15KB to your bundle, compared to Moment.js which adds around 70KB+ (even if you only use one function).',
    },
  ],
  quiz: [
    {
      id: 'date-fns-q1',
      difficulty: 'basic',
      question: 'What does the addDays function return?',
      options: [
        'It modifies the original date in place and returns undefined',
        'A new Date object with the days added (original is unchanged)',
        'A formatted date string',
        'The number of milliseconds to add',
      ],
      correctIndex: 1,
      explanation:
        'All date-fns functions are pure — they return new Date objects without mutating the input. This immutability makes them safe to use with React state.',
    },
    {
      id: 'date-fns-q2',
      difficulty: 'intermediate',
      question: 'Which function would you use to display "3 hours ago" or "in 2 days"?',
      options: [
        'format()',
        'formatRelative()',
        'formatDistanceToNow() with addSuffix: true',
        'differenceInHours()',
      ],
      correctIndex: 2,
      explanation:
        'formatDistanceToNow computes the distance between a date and now, returning a human-readable string like "3 hours". Adding the addSuffix: true option adds "ago" or "in" to make it "3 hours ago" or "in 3 hours."',
    },
    {
      id: 'date-fns-q3',
      difficulty: 'intermediate',
      question: 'Why is date-fns recommended over Moment.js for new projects?',
      options: [
        'date-fns has more formatting options',
        'date-fns is tree-shakeable, uses pure functions, and works with native Date objects',
        'date-fns supports more time zones',
        'date-fns is faster at parsing ISO strings',
      ],
      correctIndex: 1,
      explanation:
        'date-fns is tree-shakeable (only imports what you use), all functions are pure (no mutation), and it works with native Date objects (no wrapper). Moment.js bundles everything, uses mutable wrappers, and is now in maintenance mode.',
    },
  ],
};

export default topic;
