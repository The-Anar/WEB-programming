
export const lessons = [
  {
    id: '01',
    path: '/demo-01',
    title: 'Setup Routes',
    category: 'ROUTING BASICS',
    description: 'Use BrowserRouter, Routes and Route to render pages from the URL.'
  },
  {
    id: '02',
    path: '/demo-02',
    title: 'Link vs NavLink',
    category: 'NAVIGATION',
    description: 'Navigate without reloads and highlight the active page.'
  },
  {
    id: '03',
    path: '/demo-03/projects',
    title: 'URL Parameters',
    category: 'DYNAMIC ROUTES',
    description: 'Read a changing URL segment with useParams().'
  },
  {
    id: '04',
    path: '/demo-04/home',
    title: 'Programmatic Navigation',
    category: 'NAVIGATION',
    description: 'Navigate from event handlers with useNavigate().'
  },
  {
    id: '05',
    path: '/demo-05/dashboard',
    title: 'Nested Routes and Outlet',
    category: 'NESTED ROUTES',
    description: 'Render child pages inside a shared parent layout.'
  },
  {
    id: '06',
    path: '/demo-06',
    title: 'Search Parameters',
    category: 'URL STATE',
    description: 'Read and update query-string values with useSearchParams().'
  },
  {
    id: '07',
    path: '/demo-07/login',
    title: 'Protected Routes',
    category: 'AUTHENTICATION',
    description: 'Redirect visitors who are not signed in.'
  },
  {
    id: '08',
    path: '/demo-08',
    title: 'Complete Portfolio',
    category: 'FINAL CHALLENGE',
    description: 'Combine layouts, dynamic project pages and a controlled form.'
  },
]

export const projects = [
  {
    id: '1',
    title: 'Personal Portfolio',
    category: 'Web Development',
    description: 'A personal portfolio website showcasing coursework, projects, technical skills and academic progress.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    liveUrl: 'https://the-anar.github.io/WEB-programming/',
    githubUrl: 'https://github.com/The-Anar/WEB-programming'
  },
  {
    id: '2',
    title: 'Book Search Application',
    category: 'React Application',
    description: 'A book search application that uses the Open Library API to search and display book information.',
    technologies: ['React', 'JavaScript', 'Open Library API'],
    liveUrl: 'https://the-anar.github.io/webpro-book-search/',
    githubUrl: 'https://github.com/The-Anar/webpro-book-search'
  },
  {
    id: '3',
    title: 'FINORA',
    category: 'Finance Application',
    description: 'A finance application project developed as part of a university team project.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://the-anar.github.io/WEB-programming/FINORA-PROJECT/app/index.html',
    githubUrl: 'https://github.com/The-Anar/WEB-programming'
  },
]
