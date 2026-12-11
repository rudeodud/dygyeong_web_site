import Header from './components/Header';
import Nav from './components/Nav';
import Landing from './components/Landing';
import Overview from './components/Overview';


const techStack = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'Java'] },
  { category: 'Operating Systems', items: ['Linux', 'macOS', 'Windows'] },
  { category: 'Data & Analysis', items: ['MySQL', 'DynamoDB', 'SQLite', 'Splunk'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'Terraform', 'Docker', 'Kubernetes'] },
  { category: 'Web', items: ['Node.js', 'Express', 'React'] },
]

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Nav />
      <Landing />
      <Overview techStack={techStack} />
    </div>
  );
};

export default App
