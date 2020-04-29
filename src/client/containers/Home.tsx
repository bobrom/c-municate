import { connect } from 'react-redux'
import { init } from '../actions/CallActions'
import { Home } from '../components/Home'

const mapDispatchToProps = {
  init,
}

export default connect(null, mapDispatchToProps)(Home)
