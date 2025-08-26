import { useNavigate, useLocation } from "react-router-dom"
import styles from '../styles/HeaderStyle.module.css'
import { useState } from "react"

const menu = [
  {
    name: '우리반',
    path: '/',
  },
  {
    name: '학생',
    path: '/',
  },
  {
    name: '채팅',
    path: '/',
  },
  {
    name: '급식',
    path: '/',
  },
]

export function Header(){
  const navigate = useNavigate()
  const [here, setHere] = useState(0)

  return (
    <div className={styles.head}>
      <ul>
        {menu.map((item, i) => (
          <li
            style={i===here ? {borderBottom: '2px solid #E8D8AE'}:{}}
            onClick={() => {navigate(item.path); setHere(i)}}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  )
}