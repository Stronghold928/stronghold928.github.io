/**
 * Client reviews shown on the homepage, kept by hand. Supplied by Derek
 * 2026-12-15. Show name, location and review text only. Copy wording exactly;
 * never write, edit or paraphrase a review.
 */

export interface Review {
  author: string;
  location: string;
  text: string;
}

export const reviews: Review[] = [
  {
    author: 'Sarah M.',
    location: 'Flagstaff, AZ',
    text: 'We hired the team for a complete kitchen and living room renovation, and the experience exceeded our expectations. Communication was consistent, the project stayed on schedule, and every detail was handled professionally. The finished space feels like an entirely new home.',
  },
  {
    author: 'David R.',
    location: 'Flagstaff, AZ',
    text: 'After storm damage affected several areas of our property, they managed the restoration process from start to finish. Their project management made a stressful situation much easier, and the quality of work was outstanding.',
  },
  {
    author: 'Jennifer T.',
    location: 'Sedona, AZ',
    text: 'Our office tenant improvement project was completed ahead of schedule and with minimal disruption to daily operations. Their design recommendations helped us maximize space while maintaining the professional look we wanted.',
  },
  {
    author: 'Michael H.',
    location: 'Flagstaff, AZ',
    text: 'We worked with them on a whole-home renovation that included new flooring, updated bathrooms, and structural improvements. The craftsmanship and attention to detail were exceptional from beginning to end.',
  },
  {
    author: 'Lisa P.',
    location: 'Flagstaff, AZ',
    text: 'The team provided design and project management services for our commercial property remodel. They coordinated every trade efficiently and kept us informed throughout the entire process. We couldn\'t be happier with the result.',
  },
  {
    author: 'Robert S.',
    location: 'Williams, AZ',
    text: 'Our historic building required extensive restoration work, and they approached the project with great care and expertise. The finished product preserves the character of the property while providing modern functionality.',
  },
  {
    author: 'Amanda C.',
    location: 'Flagstaff, AZ',
    text: 'We recently completed a major master bathroom renovation and were impressed with the professionalism of everyone involved. The workmanship was excellent, and the project was completed within the agreed budget.',
  },
  {
    author: 'Kevin B.',
    location: 'Flagstaff, AZ',
    text: 'Their team managed our retail tenant improvement project and delivered exactly what was promised. They were responsive, organized, and proactive in solving challenges before they became issues.',
  },
  {
    author: 'Nicole W.',
    location: 'Sedona, AZ',
    text: 'From the initial design consultation through final construction, the process was seamless. Their ideas helped transform our outdated home into a modern, functional space that perfectly fits our lifestyle.',
  },
  {
    author: 'Thomas J.',
    location: 'Flagstaff, AZ',
    text: 'We selected them for a large-scale renovation of our commercial facility, including office upgrades and workflow improvements. Their project management, communication, and quality of construction were first-class. I would confidently recommend them to anyone looking for a reliable construction partner.',
  },
];
