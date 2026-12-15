import { useEffect, useState } from 'react';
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

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem('portfolio-theme')
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

  document.documentElement.dataset.theme = initialTheme
  return initialTheme
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="app-shell">
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <Nav />
      <Landing />
      <Overview techStack={techStack} />
    </div>
  );
};

export default App
