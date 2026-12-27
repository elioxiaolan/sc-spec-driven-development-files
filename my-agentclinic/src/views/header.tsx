const links = [
  { path: '/', label: 'Home' },
  { path: '/agents', label: 'Agents' },
  { path: '/ailments', label: 'Ailments' },
  { path: '/therapies', label: 'Therapies' },
  { path: '/appointments', label: 'Appointments' },
  { path: '/dashboard', label: 'Dashboard' },
]

type HeaderProps = {
  currentPath?: string
}

export function Header({ currentPath }: HeaderProps) {
  return (
    <header>
      <p class="site-name">AgentClinic</p>
      <nav aria-label="Main">
        <ul>
          {links.map(({ path, label }) => (
            <li>
              <a href={path} aria-current={path === currentPath ? 'page' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
