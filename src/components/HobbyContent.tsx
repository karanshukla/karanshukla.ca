import { Badge, Window } from '@bruceblay/materia-ui';
import SectionDivider from './SectionDivider';
import { usePageTitle } from '../hooks/CommonHooks';
import asher1 from '../assets/asher1.jpg';
import asher3 from '../assets/asher3.jpg';
import asher5 from '../assets/asher5.jpg';
import asher7 from '../assets/asher7.jpg';

const currentlyLearning = [
  { label: 'jazz guitar' },
  { label: 'calisthenics' },
  { label: 'food science' },
];

const recentlyEnjoyed = [
  {
    title: 'jujutsu kaisen',
    subtitle: 'gege akutami',
    tags: ['manga', 'dark fantasy', 'action'],
    description:
      'follows yuji itadori, a high schooler who becomes host to a powerful curse after swallowing a cursed object. a dark and intense shonen with striking art and complex characters.',
  },
  {
    title: 'kind of blue',
    subtitle: 'miles davis',
    tags: ['album', 'jazz', '1959'],
    description:
      'the best-selling jazz album of all time. modal jazz at its finest, laid back, spacious, and endlessly listenable. features bill evans, john coltrane, and cannonball adderley.',
  },
];

const catPhotos = [asher1, asher3, asher5, asher7];

const interests = [
  { title: 'sport', items: ['rugby', 'baseball', 'weightlifting', 'running'] },
  {
    title: 'environmental activism',
    items: [
      'promoting the responsible use of generative ai',
      'donating to and advocating for organizations fighting climate change',
      'supporting urbanist development of cities and towns',
    ],
  },
  {
    title: 'technology',
    items: [
      'responsible, open source social media',
      'linux/android',
      'web development',
      'mechanical keyboards',
    ],
  },
  { title: 'music', items: ['guitar', 'drums', 'music production', 'concerts and shows'] },
];

function HobbyContent() {
  usePageTitle('hobbies');
  return (
    <div className="page">
      <div className="grid grid--2">
        {interests.map((interest) => (
          <Window key={interest.title} className="panel min-height">
            <h2 className="panel-title">{interest.title}</h2>
            <ul className="orb-list">
              {interest.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Window>
        ))}
      </div>

      <Window className="panel">
        <h2 className="panel-title">currently learning</h2>
        <div className="badge-row">
          {currentlyLearning.map((item) => (
            <Badge key={item.label} variant="cyan">
              {item.label}
            </Badge>
          ))}
        </div>
      </Window>

      <SectionDivider>recently enjoyed</SectionDivider>

      <div className="grid grid--2">
        {recentlyEnjoyed.map((item) => (
          <Window key={item.title} className="panel">
            <h3 className="panel-title">{item.title}</h3>
            <p className="panel-subtitle">{item.subtitle}</p>
            <p className="panel-grow">{item.description}</p>
            <div className="badge-row">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="cyan">
                  {tag}
                </Badge>
              ))}
            </div>
          </Window>
        ))}
      </div>

      <SectionDivider>asher</SectionDivider>

      <div className="grid grid--photos">
        {catPhotos.map((src) => (
          <img key={src} className="photo" src={src} alt="asher the cat" />
        ))}
      </div>
    </div>
  );
}

export default HobbyContent;
