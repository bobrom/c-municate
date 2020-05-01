import { connect } from 'react-redux'
import { init } from '../actions/CallActions'
import { Home } from '../components/Home'
import { State } from '../store'


function mapStateToProps (state: State) {
  return {
    rooms: state.rooms.rooms,
  }
}

const mapDispatchToProps = {
  init,
}

export default connect(mapStateToProps, mapDispatchToProps)(Home)
