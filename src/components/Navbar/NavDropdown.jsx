import { Link } from 'react-router-dom'
import './NavDropdown.css'
import PropTypes from 'prop-types'

export default function NavDropdown(props) {

  return (
    <div className='drop-down'>
      <button>
        {props.title}</button>
        {<ul>
        {props.options.map((e) => {
          return<li key={e.label}><Link to={e.path}>{e.label}</Link></li>
        })}
      </ul>}
    </div>
  )
}

NavDropdown.propTypes = {
  title: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string,
    path: PropTypes.string
  }))
}